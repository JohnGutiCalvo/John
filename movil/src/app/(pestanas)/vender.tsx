import { openBrowserAsync } from 'expo-web-browser';
import { ScrollView, StyleSheet, View } from 'react-native';

import { Boton, Insignia, Tarjeta, Texto } from '@/componentes/ui';
import { SITIO } from '@/lib/config';
import { porcentaje, precioUsd } from '@/lib/formato';
import { TARIFAS } from '@/lib/tarifas';
import { color, espacio } from '@/lib/tema';

const CAPAS = [
  {
    titulo: 'Particulares',
    precio: 'Gratis',
    texto: `Vendés sin comisión. El comprador paga el pago protegido: ${porcentaje(TARIFAS.pagoProtegido)} + ${precioUsd(TARIFAS.pagoProtegidoFijoUsd)}. Cobrás a las 72 h de la entrega.`,
    destacada: true,
  },
  {
    titulo: 'Tiendas',
    precio: `${porcentaje(TARIFAS.comisionTienda)} + IVA`,
    texto: `Sin cargo fijo ni cuota mensual. Los primeros ${TARIFAS.diasGratisTienda} días, 0 %. Cobro anticipado al ${porcentaje(TARIFAS.cobroAnticipado)}.`,
  },
  {
    titulo: 'Mayoristas',
    precio: `${porcentaje(TARIFAS.comisionMayorista)} + IVA`,
    texto: 'Ventas entre empresas, con pago contra entrega o por hitos y un ejecutivo de cuenta.',
  },
];

export default function Vender() {
  // Publicar todavía se hace en la web: la abrimos dentro de la app.
  const abrir = (ruta: string) => openBrowserAsync(`${SITIO}${ruta}`, { toolbarColor: color.fondo, controlsColor: color.marca });

  return (
    <ScrollView contentContainerStyle={{ padding: espacio.l, gap: espacio.l, paddingBottom: espacio.xxl }}>
      <Texto variante="titulo">Publicar es gratis. Pagás solo cuando vendés.</Texto>
      <Texto variante="suave">Tres formas de vender, una sola moneda: el dólar.</Texto>

      {CAPAS.map((c) => (
        <Tarjeta key={c.titulo} style={c.destacada ? { borderColor: color.marca, borderWidth: 2 } : undefined}>
          <View style={estilos.fila}>
            <Texto variante="subtitulo">{c.titulo}</Texto>
            {c.destacada && <Insignia>Más elegido</Insignia>}
          </View>
          <Texto style={estilos.precio}>{c.precio}</Texto>
          <Texto variante="suave">{c.texto}</Texto>
        </Tarjeta>
      ))}

      <Boton onPress={() => abrir('/publicar')}>Publicar un anuncio</Boton>
      <Boton tipo="secundario" onPress={() => abrir('/tiendas')}>
        Soy una tienda
      </Boton>
      <Texto variante="chico" style={{ textAlign: 'center' }}>
        Por ahora la publicación se completa en dolarshop.com.ar, sin salir de la app.
      </Texto>
    </ScrollView>
  );
}

const estilos = StyleSheet.create({
  fila: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  precio: { fontSize: 30, fontWeight: '800', color: color.marca, marginVertical: espacio.s },
});
