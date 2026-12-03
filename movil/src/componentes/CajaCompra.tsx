import { StyleSheet, View } from 'react-native';

import type { Anuncio } from '@/lib/api';
import { precioArs, precioUsd, porcentaje } from '@/lib/formato';
import { desgloseCompra, TARIFAS } from '@/lib/tarifas';
import { color, espacio, radio } from '@/lib/tema';
import { Texto } from './ui';

/** Desglose de la compra con pago protegido, igual que en la web. */
export function CajaCompra({ anuncio }: { anuncio: Anuncio }) {
  const tipo = anuncio.contacto.tipo ?? 'particular';
  const d = desgloseCompra(anuncio.precioUsd, tipo);

  return (
    <View style={estilos.caja}>
      <Texto style={estilos.titulo}>🛡️ Compra con pago protegido</Texto>
      <Fila izquierda="Precio" derecha={precioUsd(d.precio)} />
      <Fila
        izquierda={
          tipo === 'tienda'
            ? 'Pago protegido'
            : `Pago protegido (${porcentaje(TARIFAS.pagoProtegido)} + ${precioUsd(TARIFAS.pagoProtegidoFijoUsd)})`
        }
        derecha={tipo === 'tienda' ? 'Sin cargo' : precioUsd(d.cargoComprador)}
      />
      <View style={estilos.separador} />
      <Fila izquierda="Total" derecha={precioUsd(d.total)} fuerte />
      <Texto variante="chico" style={{ textAlign: 'right' }}>
        ≈ {precioArs(d.total)} si pagás en pesos
      </Texto>
      <Texto variante="chico" style={{ marginTop: espacio.m }}>
        Tu plata queda guardada hasta que confirmás que recibiste.{' '}
        {tipo === 'tienda' ? 'La tienda paga su comisión.' : 'El vendedor no paga comisión.'}
      </Texto>
    </View>
  );
}

function Fila({ izquierda, derecha, fuerte }: { izquierda: string; derecha: string; fuerte?: boolean }) {
  return (
    <View style={estilos.fila}>
      <Texto variante={fuerte ? 'cuerpo' : 'suave'} style={[{ flex: 1 }, fuerte && { fontWeight: '700' }]}>
        {izquierda}
      </Texto>
      <Texto style={fuerte ? { fontWeight: '800', fontSize: 18 } : undefined}>{derecha}</Texto>
    </View>
  );
}

const estilos = StyleSheet.create({
  caja: {
    backgroundColor: color.marcaClara,
    borderColor: color.marcaBorde,
    borderWidth: 1,
    borderRadius: radio.m,
    padding: espacio.l,
    gap: 6,
  },
  titulo: { fontWeight: '700', color: color.marcaOscura, marginBottom: 4 },
  fila: { flexDirection: 'row', alignItems: 'center', gap: espacio.m },
  separador: { height: 1, backgroundColor: color.marcaBorde, marginVertical: 4 },
});
