import { createHash, randomBytes, randomInt, randomUUID, timingSafeEqual } from "node:crypto";
import { abrirAlmacen } from "./almacen";
import {
  ALIAS_VALIDO,
  ErrorBilletera,
  LIMITES,
  type BilleteraPrivada,
  type BilleteraPublica,
  type CobroPublico,
  type Movimiento,
} from "./billetera-tipos";

/**
 * Billetera en dólar digital (demostración).
 *
 * Registros:
 *   billeteras/<id>   la billetera con su saldo y últimos movimientos
 *   alias/<alias>     índice alias → id
 *   cobros/<id>       un pedido de pago con monto fijo (lo que va en el QR)
 *
 * No hay transacciones entre registros, así que cada cambio de saldo es una
 * escritura condicional (etag) con reintentos, y el orden de los pasos está
 * pensado para que un fallo a mitad de camino nunca cree dinero:
 * primero se debita al que paga, después se acredita al que cobra, y si el
 * crédito no puede completarse se devuelve el débito.
 */

interface BilleteraGuardada extends BilleteraPrivada {
  tokenHash: string;
}

interface CobroGuardado extends CobroPublico {
  billeteraId: string;
  pagadoPorId?: string;
}

const almacen = () => abrirAlmacen("billetera");

const hash = (token: string) => createHash("sha256").update(token).digest("hex");

function tokenValido(billetera: BilleteraGuardada, token: string): boolean {
  const a = Buffer.from(billetera.tokenHash, "hex");
  const b = Buffer.from(hash(token), "hex");
  return a.length === b.length && timingSafeEqual(a, b);
}

function privada(b: BilleteraGuardada): BilleteraPrivada {
  const { tokenHash: _omitido, ...resto } = b;
  void _omitido;
  return resto;
}

function publico(c: CobroGuardado): CobroPublico {
  const { billeteraId: _a, pagadoPorId: _b, ...resto } = c;
  void _a;
  void _b;
  // Un cobro pendiente cuyo plazo pasó se muestra como vencido.
  if (resto.estado === "pendiente" && Date.parse(resto.venceEn) < Date.now()) {
    return { ...resto, estado: "vencido" };
  }
  return resto;
}

const PALABRAS_A = ["sol", "rio", "mate", "pampa", "luna", "cerro", "puma", "ceibo", "monte", "lago", "nube", "trigo"];
const PALABRAS_B = ["verde", "dorado", "azul", "firme", "claro", "veloz", "sereno", "bravo", "noble", "fresco"];

function aliasAlAzar(): string {
  const a = PALABRAS_A[randomInt(PALABRAS_A.length)];
  const b = PALABRAS_B[randomInt(PALABRAS_B.length)];
  return `${a}.${b}.${randomInt(10, 1000)}`;
}

function limpiarTexto(texto: unknown, max: number): string {
  return String(texto ?? "")
    .replace(/[\u0000-\u001f\u007f]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);
}

function validarMonto(centavos: unknown, max: number = LIMITES.maxCentavos): number {
  if (typeof centavos !== "number" || !Number.isSafeInteger(centavos)) {
    throw new ErrorBilletera("invalido", "El monto no es válido.");
  }
  if (centavos < LIMITES.minCentavos) throw new ErrorBilletera("invalido", "El monto tiene que ser mayor a cero.");
  if (centavos > max) throw new ErrorBilletera("invalido", "El monto supera el máximo permitido.");
  return centavos;
}

// ─── Billeteras ───────────────────────────────────────────────────────────

export async function crearBilletera(nombreCrudo: unknown): Promise<{ billetera: BilleteraPrivada; token: string }> {
  const nombre = limpiarTexto(nombreCrudo, LIMITES.nombreMax);
  if (nombre.length < 2) throw new ErrorBilletera("invalido", "Escribí tu nombre (al menos 2 letras).");

  const id = randomUUID();
  const token = randomBytes(32).toString("base64url");

  // Reserva un alias libre: la escritura condicional evita que dos billeteras compartan alias.
  let alias = "";
  for (let intento = 0; intento < 8 && !alias; intento++) {
    const candidato = aliasAlAzar();
    if (await almacen().escribirJSON(`alias/${candidato}`, { id }, { soloSiNuevo: true })) alias = candidato;
  }
  if (!alias) throw new ErrorBilletera("conflicto", "No pudimos asignarte un alias. Probá de nuevo.");

  const billetera: BilleteraGuardada = {
    id,
    alias,
    nombre,
    saldoCentavos: 0,
    creadaEn: new Date().toISOString(),
    movimientos: [],
    tokenHash: hash(token),
  };
  await almacen().escribirJSON(`billeteras/${id}`, billetera, { soloSiNuevo: true });
  return { billetera: privada(billetera), token };
}

async function leerBilletera(id: string) {
  if (!/^[0-9a-f-]{36}$/.test(id)) return null;
  return almacen().leerJSON<BilleteraGuardada>(`billeteras/${id}`);
}

async function idDeAlias(alias: string): Promise<string | null> {
  const limpio = alias.trim().toLowerCase().replace(/^@/, "");
  if (!ALIAS_VALIDO.test(limpio)) return null;
  const entrada = await almacen().leerJSON<{ id: string }>(`alias/${limpio}`);
  return entrada?.datos.id ?? null;
}

/** Comprueba id + token y devuelve la billetera, o lanza `no-autorizado`. */
async function autenticar(id: string, token: string): Promise<BilleteraGuardada> {
  const entrada = await leerBilletera(id);
  if (!entrada || !token || !tokenValido(entrada.datos, token)) {
    throw new ErrorBilletera("no-autorizado", "No pudimos verificar tu billetera.");
  }
  return entrada.datos;
}

export async function obtenerBilletera(id: string, token: string): Promise<BilleteraPrivada> {
  return privada(await autenticar(id, token));
}

export async function billeteraPorAlias(alias: string): Promise<BilleteraPublica | null> {
  const id = await idDeAlias(alias);
  if (!id) return null;
  const entrada = await leerBilletera(id);
  return entrada ? { alias: entrada.datos.alias, nombre: entrada.datos.nombre } : null;
}

/**
 * Aplica un cambio de saldo con escritura condicional y reintentos.
 * `cambio` recibe la billetera actual y devuelve el movimiento a registrar
 * y la variación de saldo; puede lanzar para abortar (p. ej. sin saldo).
 */
async function modificarSaldo(
  id: string,
  cambio: (b: BilleteraGuardada) => { delta: number; movimiento: Movimiento },
): Promise<BilleteraGuardada> {
  for (let intento = 0; intento < 6; intento++) {
    const entrada = await leerBilletera(id);
    if (!entrada) throw new ErrorBilletera("no-encontrado", "La billetera no existe.");
    const actual = entrada.datos;
    const { delta, movimiento } = cambio(actual);
    const saldo = actual.saldoCentavos + delta;
    if (saldo < 0) throw new ErrorBilletera("saldo-insuficiente", "No tenés saldo suficiente.");
    const nueva: BilleteraGuardada = {
      ...actual,
      saldoCentavos: saldo,
      movimientos: [movimiento, ...actual.movimientos].slice(0, LIMITES.historial),
    };
    if (await almacen().escribirJSON(`billeteras/${id}`, nueva, { soloSiCoincide: entrada.etag })) return nueva;
    await new Promise((r) => setTimeout(r, 20 + Math.random() * 80));
  }
  throw new ErrorBilletera("conflicto", "Hay mucho movimiento en la billetera. Probá de nuevo.");
}

/** Carga de saldo de demostración: simula un ingreso en pesos convertido a dólar digital. */
export async function cargarSaldo(id: string, token: string, centavos: unknown): Promise<BilleteraPrivada> {
  await autenticar(id, token);
  const monto = validarMonto(centavos, LIMITES.cargaMaxCentavos);
  const resultado = await modificarSaldo(id, (b) => {
    if (b.saldoCentavos + monto > LIMITES.saldoMaxCentavos) {
      throw new ErrorBilletera("invalido", "Con esa carga superarías el saldo máximo de la demostración.");
    }
    return {
      delta: monto,
      movimiento: { id: randomUUID(), tipo: "carga", centavos: monto, concepto: "Carga de saldo (demo)", fecha: new Date().toISOString() },
    };
  });
  return privada(resultado);
}

interface Transferencia {
  origenId: string;
  destinoId: string;
  centavos: number;
  concepto: string;
  cobroId?: string;
}

/** Mueve saldo entre dos billeteras: debita, acredita y, si el crédito falla, revierte. */
async function transferir(t: Transferencia): Promise<BilleteraGuardada> {
  if (t.origenId === t.destinoId) throw new ErrorBilletera("invalido", "No podés pagarte a vos mismo.");
  const destino = await leerBilletera(t.destinoId);
  if (!destino) throw new ErrorBilletera("no-encontrado", "La billetera de destino no existe.");
  const fecha = new Date().toISOString();

  let nombreOrigen = "";
  let aliasOrigen = "";
  const origen = await modificarSaldo(t.origenId, (b) => {
    nombreOrigen = b.nombre;
    aliasOrigen = b.alias;
    return {
      delta: -t.centavos,
      movimiento: {
        id: randomUUID(),
        tipo: "envio",
        centavos: t.centavos,
        concepto: t.concepto,
        contraparteAlias: destino.datos.alias,
        contraparteNombre: destino.datos.nombre,
        cobroId: t.cobroId,
        fecha,
      },
    };
  });

  try {
    await modificarSaldo(t.destinoId, (b) => {
      if (b.saldoCentavos + t.centavos > LIMITES.saldoMaxCentavos) {
        throw new ErrorBilletera("invalido", "La billetera de destino no puede recibir ese monto.");
      }
      return {
        delta: t.centavos,
        movimiento: {
          id: randomUUID(),
          tipo: "recibo",
          centavos: t.centavos,
          concepto: t.concepto,
          contraparteAlias: aliasOrigen,
          contraparteNombre: nombreOrigen,
          cobroId: t.cobroId,
          fecha,
        },
      };
    });
  } catch (error) {
    // El dinero ya salió del origen: lo devolvemos antes de informar el error.
    await modificarSaldo(t.origenId, () => ({
      delta: t.centavos,
      movimiento: {
        id: randomUUID(),
        tipo: "recibo",
        centavos: t.centavos,
        concepto: `Devolución: ${t.concepto}`.slice(0, LIMITES.conceptoMax + 12),
        contraparteAlias: destino.datos.alias,
        contraparteNombre: destino.datos.nombre,
        fecha: new Date().toISOString(),
      },
    }));
    throw error;
  }
  return origen;
}

/** Pago a un QR estático (el alias del comercio): el que paga elige el monto. */
export async function enviarAAlias(
  id: string,
  token: string,
  datos: { alias?: unknown; centavos?: unknown; concepto?: unknown },
): Promise<BilleteraPrivada> {
  await autenticar(id, token);
  const destinoId = await idDeAlias(String(datos.alias ?? ""));
  if (!destinoId) throw new ErrorBilletera("no-encontrado", "No encontramos ese alias.");
  const centavos = validarMonto(datos.centavos);
  const concepto = limpiarTexto(datos.concepto, LIMITES.conceptoMax) || "Pago con QR";
  return privada(await transferir({ origenId: id, destinoId, centavos, concepto }));
}

// ─── Cobros con QR ────────────────────────────────────────────────────────

export async function crearCobro(
  id: string,
  token: string,
  datos: { centavos?: unknown; concepto?: unknown },
): Promise<CobroPublico> {
  const billetera = await autenticar(id, token);
  const centavos = validarMonto(datos.centavos);
  const ahora = Date.now();
  const cobro: CobroGuardado = {
    // Corto y sin caracteres ambiguos: entra en un QR chico y se puede dictar.
    id: randomBytes(9).toString("base64url"),
    billeteraId: billetera.id,
    alias: billetera.alias,
    nombre: billetera.nombre,
    centavos,
    concepto: limpiarTexto(datos.concepto, LIMITES.conceptoMax) || "Cobro con QR",
    estado: "pendiente",
    creadoEn: new Date(ahora).toISOString(),
    venceEn: new Date(ahora + LIMITES.vigenciaCobroMin * 60_000).toISOString(),
  };
  await almacen().escribirJSON(`cobros/${cobro.id}`, cobro, { soloSiNuevo: true });
  return publico(cobro);
}

async function leerCobro(cobroId: string) {
  if (!/^[A-Za-z0-9_-]{8,24}$/.test(cobroId)) return null;
  return almacen().leerJSON<CobroGuardado>(`cobros/${cobroId}`);
}

export async function obtenerCobro(cobroId: string): Promise<CobroPublico | null> {
  const entrada = await leerCobro(cobroId);
  return entrada ? publico(entrada.datos) : null;
}

/**
 * Paga un cobro. El cobro se marca como pagado *antes* de mover el dinero,
 * con escritura condicional: si dos personas escanean el mismo QR, solo una
 * lo paga. Si después la transferencia falla, el cobro vuelve a pendiente.
 */
export async function pagarCobro(cobroId: string, id: string, token: string): Promise<{ billetera: BilleteraPrivada; cobro: CobroPublico }> {
  const pagador = await autenticar(id, token);
  const entrada = await leerCobro(cobroId);
  if (!entrada) throw new ErrorBilletera("no-encontrado", "Ese cobro no existe.");
  const cobro = entrada.datos;
  const vista = publico(cobro);
  if (vista.estado === "pagado") throw new ErrorBilletera("ya-pagado", "Este cobro ya fue pagado.");
  if (vista.estado === "vencido") throw new ErrorBilletera("vencido", "Este cobro venció. Pedí un QR nuevo.");
  if (cobro.billeteraId === pagador.id) throw new ErrorBilletera("invalido", "No podés pagar tu propio cobro.");
  if (pagador.saldoCentavos < cobro.centavos) throw new ErrorBilletera("saldo-insuficiente", "No tenés saldo suficiente.");

  const pagado: CobroGuardado = {
    ...cobro,
    estado: "pagado",
    pagadoEn: new Date().toISOString(),
    pagadoPorId: pagador.id,
    pagadoPorNombre: pagador.nombre,
  };
  const reservado = await almacen().escribirJSON(`cobros/${cobroId}`, pagado, { soloSiCoincide: entrada.etag });
  if (!reservado) throw new ErrorBilletera("ya-pagado", "Este cobro ya está siendo pagado.");

  try {
    const billetera = await transferir({
      origenId: pagador.id,
      destinoId: cobro.billeteraId,
      centavos: cobro.centavos,
      concepto: cobro.concepto,
      cobroId,
    });
    return { billetera: privada(billetera), cobro: publico(pagado) };
  } catch (error) {
    await almacen().escribirJSON(`cobros/${cobroId}`, cobro);
    throw error;
  }
}
