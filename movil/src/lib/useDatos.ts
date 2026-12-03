import { useEffect, useState } from 'react';

/**
 * Carga datos de la API para una pantalla.
 * `clave` identifica qué se está pidiendo: cuando cambia, se vuelve a cargar.
 * Devuelve los datos, el error (si hubo), si está cargando y una función para reintentar.
 */
export function useDatos<T>(cargar: () => Promise<T>, clave: string) {
  const [intento, setIntento] = useState(0);
  const llave = `${clave}#${intento}`;
  const [estado, setEstado] = useState<{ clave: string; llave: string; datos: T | null; error: string | null }>({
    clave: '',
    llave: '',
    datos: null,
    error: null,
  });

  useEffect(() => {
    let vigente = true;
    cargar().then(
      (datos) => vigente && setEstado({ clave, llave, datos, error: null }),
      (e: unknown) =>
        vigente &&
        setEstado((previo) => ({
          clave,
          llave,
          datos: previo.clave === clave ? previo.datos : null,
          error: e instanceof Error ? e.message : 'Algo salió mal.',
        })),
    );
    return () => {
      vigente = false;
    };
    // Solo se vuelve a pedir cuando cambia lo que se pide o se reintenta.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [llave]);

  const mismaClave = estado.clave === clave;
  return {
    datos: mismaClave ? estado.datos : null,
    error: mismaClave && estado.llave === llave ? estado.error : null,
    cargando: estado.llave !== llave,
    recargar: () => setIntento((n) => n + 1),
  };
}
