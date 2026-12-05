"use client";

import jsQR from "jsqr";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { destinoDeQr } from "@/lib/billetera-cliente";

type EstadoCamara = "iniciando" | "activa" | "sin-permiso" | "no-disponible";

/**
 * Lee QR con la cámara. Usa `BarcodeDetector` donde el navegador lo trae
 * (Chrome en Android) y jsQR en el resto (Safari en iPhone, Firefox).
 */
export function Escaner() {
  const router = useRouter();
  const video = useRef<HTMLVideoElement>(null);
  const [camara, setCamara] = useState<EstadoCamara>("iniciando");
  const [aviso, setAviso] = useState<string | null>(null);
  const [manual, setManual] = useState("");

  useEffect(() => {
    let flujo: MediaStream | null = null;
    let cuadro = 0;
    let terminado = false;
    const lienzo = document.createElement("canvas");
    const ctx = lienzo.getContext("2d", { willReadFrequently: true });

    type Detector = { detect: (v: HTMLVideoElement) => Promise<{ rawValue: string }[]> };
    const Nativo = (window as unknown as { BarcodeDetector?: new (o: { formats: string[] }) => Detector }).BarcodeDetector;
    const detector = Nativo ? new Nativo({ formats: ["qr_code"] }) : null;

    let ultimoInvalido = "";
    function encontrado(texto: string): boolean {
      const destino = destinoDeQr(texto);
      if (destino) {
        terminado = true;
        navigator.vibrate?.(60);
        router.push(destino);
        return true;
      }
      if (texto !== ultimoInvalido) {
        ultimoInvalido = texto;
        setAviso("Ese QR no es de una billetera DolarShop.");
      }
      return false;
    }

    async function leer() {
      const v = video.current;
      if (terminado || !v) return;
      if (v.readyState >= 2 && v.videoWidth) {
        try {
          let texto: string | undefined;
          if (detector) {
            texto = (await detector.detect(v))[0]?.rawValue;
          } else if (ctx) {
            // Reduce el cuadro: jsQR es mucho más rápido y lee igual de bien.
            const escala = Math.min(1, 640 / v.videoWidth);
            lienzo.width = Math.round(v.videoWidth * escala);
            lienzo.height = Math.round(v.videoHeight * escala);
            ctx.drawImage(v, 0, 0, lienzo.width, lienzo.height);
            const img = ctx.getImageData(0, 0, lienzo.width, lienzo.height);
            texto = jsQR(img.data, img.width, img.height, { inversionAttempts: "dontInvert" })?.data;
          }
          if (texto && encontrado(texto)) return;
        } catch {
          /* cuadro ilegible: seguimos con el próximo */
        }
      }
      cuadro = requestAnimationFrame(leer);
    }

    async function iniciar() {
      if (!navigator.mediaDevices?.getUserMedia) {
        setCamara("no-disponible");
        return;
      }
      try {
        flujo = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: { ideal: "environment" }, width: { ideal: 1280 } },
          audio: false,
        });
        if (terminado || !video.current) {
          flujo.getTracks().forEach((t) => t.stop());
          return;
        }
        video.current.srcObject = flujo;
        await video.current.play();
        setCamara("activa");
        cuadro = requestAnimationFrame(leer);
      } catch (error) {
        setCamara((error as DOMException).name === "NotAllowedError" ? "sin-permiso" : "no-disponible");
      }
    }

    void iniciar();
    return () => {
      terminado = true;
      cancelAnimationFrame(cuadro);
      flujo?.getTracks().forEach((t) => t.stop());
    };
  }, [router]);

  function abrirManual(e: React.FormEvent) {
    e.preventDefault();
    const destino = destinoDeQr(manual);
    if (destino) router.push(destino);
    else setAviso("No reconocemos ese link o alias. Un alias se ve así: sol.verde.42");
  }

  return (
    <div className="space-y-5">
      <div className="relative mx-auto aspect-square w-full max-w-md overflow-hidden rounded-3xl bg-[#0b120e]">
        <video ref={video} playsInline muted className="h-full w-full object-cover" />
        {camara === "activa" && (
          <div aria-hidden className="pointer-events-none absolute inset-0 grid place-items-center">
            <div className="relative h-3/5 w-3/5">
              {["left-0 top-0 border-l-4 border-t-4 rounded-tl-2xl", "right-0 top-0 border-r-4 border-t-4 rounded-tr-2xl", "bottom-0 left-0 border-b-4 border-l-4 rounded-bl-2xl", "bottom-0 right-0 border-b-4 border-r-4 rounded-br-2xl"].map((c) => (
                <span key={c} className={`absolute h-10 w-10 border-moneda ${c}`} />
              ))}
              <span className="absolute inset-x-2 top-1/2 h-0.5 animate-pulse bg-moneda/80" />
            </div>
          </div>
        )}
        {camara !== "activa" && (
          <div className="absolute inset-0 grid place-items-center p-8 text-center text-sm text-white/80">
            {camara === "iniciando" && "Pidiendo acceso a la cámara…"}
            {camara === "sin-permiso" && "No diste permiso para usar la cámara. Habilitalo en los ajustes del navegador o pegá el link abajo."}
            {camara === "no-disponible" && "No encontramos una cámara disponible. Pegá el link del cobro o el alias abajo."}
          </div>
        )}
      </div>

      <p role="status" className="min-h-5 text-center text-sm font-medium text-rose-500">
        {aviso}
      </p>

      <form onSubmit={abrirManual} className="tarjeta mx-auto max-w-md p-5">
        <label htmlFor="qr-manual" className="etiqueta">
          ¿No podés escanear? Pegá el link o el alias
        </label>
        <div className="flex gap-2">
          <input
            id="qr-manual"
            className="campo"
            placeholder="https://…/pagar/… o sol.verde.42"
            value={manual}
            onChange={(e) => setManual(e.target.value)}
            autoCapitalize="none"
            autoCorrect="off"
          />
          <button type="submit" disabled={!manual.trim()} className="boton-primario shrink-0">
            Seguir
          </button>
        </div>
      </form>
    </div>
  );
}
