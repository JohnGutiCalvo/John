import { Image } from 'expo-image';
import { router } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { type Anuncio, urlFoto } from '@/lib/api';
import { haceCuanto, precioUsd } from '@/lib/formato';
import { color, espacio, radio } from '@/lib/tema';
import { Insignia, Texto } from './ui';

/** Tarjeta de un anuncio para listas y grillas. Al tocarla abre la ficha. */
export function TarjetaAnuncio({ anuncio, ancho }: { anuncio: Anuncio; ancho?: number }) {
  return (
    <Pressable
      accessibilityRole="link"
      onPress={() => router.push({ pathname: '/anuncio/[id]', params: { id: anuncio.id } })}
      style={({ pressed }) => [estilos.tarjeta, ancho ? { width: ancho } : { flex: 1 }, pressed && { opacity: 0.85 }]}>
        <View>
          <Image alt={anuncio.titulo} source={urlFoto(anuncio.fotos[0])} style={estilos.foto} contentFit="cover" transition={150} />
          {anuncio.destacado && (
            <View style={estilos.sobreFoto}>
              <Insignia fondo={color.moneda} tinta={color.texto}>
                ★ Destacado
              </Insignia>
            </View>
          )}
        </View>
        <View style={estilos.cuerpo}>
          <Texto numberOfLines={2} style={estilos.titulo}>
            {anuncio.titulo}
          </Texto>
          <Texto variante="precio" style={{ marginTop: 4 }}>
            {precioUsd(anuncio.precioUsd)}
          </Texto>
          <Texto variante="chico" numberOfLines={1} style={{ marginTop: 2 }}>
            {anuncio.contacto.ciudad} · {haceCuanto(anuncio.creadoEn)}
          </Texto>
        </View>
    </Pressable>
  );
}

const estilos = StyleSheet.create({
  tarjeta: {
    backgroundColor: color.superficie,
    borderRadius: radio.m,
    borderWidth: 1,
    borderColor: color.borde,
    overflow: 'hidden',
  },
  foto: { width: '100%', aspectRatio: 4 / 3, backgroundColor: color.superficie2 },
  sobreFoto: { position: 'absolute', top: espacio.s, left: espacio.s },
  cuerpo: { padding: espacio.m },
  titulo: { fontSize: 15, lineHeight: 20, fontWeight: '600', color: color.texto },
});
