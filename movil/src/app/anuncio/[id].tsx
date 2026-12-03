import { Image } from 'expo-image';
import { Stack, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Linking, ScrollView, StyleSheet, View, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { CajaCompra } from '@/componentes/CajaCompra';
import { Boton, EstadoCarga, Insignia, Tarjeta, Texto } from '@/componentes/ui';
import { obtenerAnuncio, urlFoto } from '@/lib/api';
import { CATEGORIAS } from '@/lib/categorias';
import { enlaceWhatsapp, etiquetaCondicion, haceCuanto, precioArs, precioUsd } from '@/lib/formato';
import { desgloseCompra } from '@/lib/tarifas';
import { color, espacio } from '@/lib/tema';
import { useDatos } from '@/lib/useDatos';

export default function FichaAnuncio() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { width } = useWindowDimensions();
  const abajo = useSafeAreaInsets().bottom;
  const [foto, setFoto] = useState(0);
  const { datos: anuncio, error, recargar } = useDatos(() => obtenerAnuncio(id), id);

  if (!anuncio) return <EstadoCarga error={error} onReintentar={recargar} />;

  const tipo = anuncio.contacto.tipo ?? 'particular';
  const total = desgloseCompra(anuncio.precioUsd, tipo).total;
  const categoria = CATEGORIAS.find((c) => c.slug === anuncio.categoria);
  const disponible = anuncio.estado === 'activo';

  return (
    <View style={{ flex: 1, backgroundColor: color.fondo }}>
      <Stack.Screen options={{ title: categoria?.nombre ?? '' }} />
      <ScrollView contentContainerStyle={{ paddingBottom: 120 + abajo }}>
        <ScrollView
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onMomentumScrollEnd={(e) => setFoto(Math.round(e.nativeEvent.contentOffset.x / width))}>
          {anuncio.fotos.map((f) => (
            <Image key={f} alt={anuncio.titulo} source={urlFoto(f)} style={{ width, height: width * 0.75 }} contentFit="cover" />
          ))}
        </ScrollView>
        {anuncio.fotos.length > 1 && (
          <View style={estilos.puntos}>
            {anuncio.fotos.map((f, i) => (
              <View key={f} style={[estilos.punto, i === foto && { backgroundColor: color.marca, width: 18 }]} />
            ))}
          </View>
        )}

        <View style={{ padding: espacio.l, gap: espacio.l }}>
          <View style={{ gap: espacio.s }}>
            {anuncio.destacado && <Insignia fondo={color.moneda} tinta={color.texto}>★ Destacado</Insignia>}
            <Texto variante="titulo" style={{ fontSize: 24, lineHeight: 29 }}>
              {anuncio.titulo}
            </Texto>
            <Texto style={estilos.precio}>{precioUsd(anuncio.precioUsd)}</Texto>
            <Texto variante="chico">≈ {precioArs(anuncio.precioUsd)} · referencia US$ 1 = $ 1.200</Texto>
            {anuncio.aceptaOfertas && <Insignia>Acepta ofertas</Insignia>}
          </View>

          {disponible ? (
            <CajaCompra anuncio={anuncio} />
          ) : (
            <Tarjeta>
              <Texto variante="subtitulo">{anuncio.estado === 'vendido' ? 'Ya se vendió' : 'Pausado por el vendedor'}</Texto>
            </Tarjeta>
          )}

          <Tarjeta style={{ gap: 4 }}>
            <Texto variante="etiqueta">Vende</Texto>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: espacio.s }}>
              <Texto style={{ fontWeight: '700', fontSize: 17 }}>{anuncio.contacto.nombre}</Texto>
              <Insignia fondo={color.superficie2} tinta={color.textoSuave}>
                {tipo === 'tienda' ? 'Tienda' : 'Particular'}
              </Insignia>
            </View>
            <Texto variante="chico">
              {anuncio.contacto.ciudad}, {anuncio.contacto.estado} · publicado {haceCuanto(anuncio.creadoEn)}
            </Texto>
          </Tarjeta>

          <Tarjeta style={{ gap: espacio.m }}>
            <Texto variante="subtitulo">Descripción</Texto>
            <Texto>{anuncio.descripcion}</Texto>
            <View style={estilos.datos}>
              <Dato titulo="Condición" valor={etiquetaCondicion(anuncio.condicion)} />
              <Dato titulo="Visitas" valor={String(anuncio.vistas)} />
              <Dato titulo="Código" valor={anuncio.id.toUpperCase()} />
            </View>
          </Tarjeta>
        </View>
      </ScrollView>

      {disponible && (
        <View style={[estilos.barra, { paddingBottom: espacio.m + abajo }]}>
          <View style={{ flex: 1, minWidth: 0 }}>
            <Texto variante="chico" numberOfLines={1}>
              Total protegido
            </Texto>
            <Texto style={{ fontSize: 20, fontWeight: '800' }}>{precioUsd(total)}</Texto>
          </View>
          <Boton
            tipo="secundario"
            style={{ paddingHorizontal: espacio.m }}
            onPress={() =>
              Linking.openURL(enlaceWhatsapp(anuncio.contacto.whatsapp, `Hola, vi tu anuncio "${anuncio.titulo}" en DolarShop.`))
            }>
            Consultar
          </Boton>
          <Boton href={{ pathname: '/comprar/[id]', params: { id: anuncio.id } }} style={{ paddingHorizontal: espacio.l }}>
            Comprar
          </Boton>
        </View>
      )}
    </View>
  );
}

function Dato({ titulo, valor }: { titulo: string; valor: string }) {
  return (
    <View style={{ minWidth: '30%' }}>
      <Texto variante="etiqueta">{titulo}</Texto>
      <Texto style={{ marginTop: 2 }}>{valor}</Texto>
    </View>
  );
}

const estilos = StyleSheet.create({
  puntos: { flexDirection: 'row', justifyContent: 'center', gap: 6, marginTop: espacio.m },
  punto: { width: 7, height: 7, borderRadius: 4, backgroundColor: color.borde },
  precio: { fontSize: 32, fontWeight: '800', color: color.marca },
  datos: { flexDirection: 'row', flexWrap: 'wrap', gap: espacio.l, borderTopWidth: 1, borderTopColor: color.borde, paddingTop: espacio.m },
  barra: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: 'row',
    alignItems: 'center',
    gap: espacio.s,
    paddingHorizontal: espacio.l,
    paddingTop: espacio.m,
    backgroundColor: color.superficie,
    borderTopWidth: 1,
    borderTopColor: color.borde,
  },
});
