import { Image } from 'expo-image';
import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, RefreshControl, ScrollView, StyleSheet, TextInput, View, useWindowDimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import icono from '@/assets/images/icon.png';
import { TarjetaAnuncio } from '@/componentes/TarjetaAnuncio';
import { Boton, EstadoCarga, Texto } from '@/componentes/ui';
import { buscarAnuncios } from '@/lib/api';
import { CATEGORIAS } from '@/lib/categorias';
import { porcentaje, precioUsd } from '@/lib/formato';
import { TARIFAS } from '@/lib/tarifas';
import { color, espacio, radio } from '@/lib/tema';
import { useDatos } from '@/lib/useDatos';

const PASOS = [
  { icono: '🔒', titulo: 'Pagás en DolarShop', texto: 'La plata queda guardada, no va al vendedor.' },
  { icono: '📦', titulo: 'Te llega lo que compraste', texto: 'Si no llega, te devolvemos la plata.' },
  { icono: '💵', titulo: 'El vendedor cobra en dólares', texto: 'Cuando confirmás que lo recibiste.' },
];

export default function Inicio() {
  const { width } = useWindowDimensions();
  const [busqueda, setBusqueda] = useState('');
  const { datos, error, cargando, recargar } = useDatos(() => buscarAnuncios({ porPagina: 8 }), 'inicio');
  const ancho = (width - espacio.l * 2 - espacio.m) / 2;

  function buscar() {
    router.push({ pathname: '/explorar', params: { q: busqueda.trim() } });
  }

  return (
    <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: color.fondo }}>
      <ScrollView
        contentContainerStyle={{ paddingBottom: espacio.xxl }}
        refreshControl={<RefreshControl refreshing={cargando && datos !== null} onRefresh={recargar} tintColor={color.marca} />}>
        <View style={estilos.encabezado}>
          <Image alt="" source={icono} style={estilos.logo} />
          <Texto style={estilos.marca}>
            <Texto style={[estilos.marca, { color: color.marca }]}>Dolar</Texto>Shop
          </Texto>
        </View>

        <View style={estilos.hero}>
          <Texto variante="titulo">
            La moneda de la tienda es <Texto variante="titulo" style={{ color: color.marca }}>el dólar</Texto>
          </Texto>
          <Texto variante="suave" style={{ marginTop: espacio.s }}>
            Comprá con la plata protegida hasta que recibís. Publicá gratis y cobrá en dólares.
          </Texto>
          <View style={estilos.buscador}>
            <TextInput
              value={busqueda}
              onChangeText={setBusqueda}
              onSubmitEditing={buscar}
              placeholder="¿Qué estás buscando?"
              placeholderTextColor={color.textoSuave}
              returnKeyType="search"
              style={estilos.input}
            />
            <Pressable onPress={buscar} style={estilos.botonBuscar} accessibilityLabel="Buscar">
              <Texto style={{ color: color.blanco, fontWeight: '700' }}>Buscar</Texto>
            </Pressable>
          </View>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={estilos.categorias}>
          {CATEGORIAS.map((c) => (
            <Pressable
              key={c.slug}
              onPress={() => router.push({ pathname: '/explorar', params: { categoria: c.slug } })}
              style={estilos.categoria}>
              <Texto style={{ fontSize: 26 }}>{c.icono}</Texto>
              <Texto variante="chico" numberOfLines={1} style={{ color: color.texto, fontWeight: '600' }}>
                {c.nombre}
              </Texto>
            </Pressable>
          ))}
        </ScrollView>

        <View style={estilos.seccion}>
          <Texto variante="subtitulo">Tu plata, protegida</Texto>
          <View style={{ gap: espacio.m, marginTop: espacio.m }}>
            {PASOS.map((p) => (
              <View key={p.titulo} style={estilos.paso}>
                <View style={estilos.iconoPaso}>
                  <Texto style={{ fontSize: 20 }}>{p.icono}</Texto>
                </View>
                <View style={{ flex: 1 }}>
                  <Texto style={{ fontWeight: '700' }}>{p.titulo}</Texto>
                  <Texto variante="chico">{p.texto}</Texto>
                </View>
              </View>
            ))}
          </View>
        </View>

        <View style={estilos.seccion}>
          <Texto variante="subtitulo">Recién publicados</Texto>
          {!datos ? (
            <View style={{ height: 200 }}>
              <EstadoCarga error={error} onReintentar={recargar} />
            </View>
          ) : (
            <View style={estilos.grilla}>
              {datos.anuncios.map((a) => (
                <TarjetaAnuncio key={a.id} anuncio={a} ancho={ancho} />
              ))}
            </View>
          )}
          <Boton href="/explorar" tipo="secundario" style={{ marginTop: espacio.l }}>
            Ver todos los anuncios
          </Boton>
        </View>

        <View style={[estilos.seccion, estilos.banner]}>
          <Texto style={{ color: color.moneda, fontWeight: '700' }}>Vender es gratis</Texto>
          <Texto variante="subtitulo" style={{ color: color.blanco, marginTop: 4 }}>
            Particulares no pagan comisión. Tiendas, {porcentaje(TARIFAS.comisionTienda)} + IVA.
          </Texto>
          <Texto style={{ color: '#ffffffd9', marginTop: espacio.s }}>
            El comprador paga el pago protegido: {porcentaje(TARIFAS.pagoProtegido)} + {precioUsd(TARIFAS.pagoProtegidoFijoUsd)}.
          </Texto>
          <Boton href="/vender" tipo="moneda" style={{ marginTop: espacio.l }}>
            Empezar a vender
          </Boton>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const estilos = StyleSheet.create({
  encabezado: { flexDirection: 'row', alignItems: 'center', gap: espacio.s, paddingHorizontal: espacio.l, paddingTop: espacio.s },
  logo: { width: 36, height: 36, borderRadius: 10 },
  marca: { fontSize: 24, fontWeight: '800', color: color.texto },
  hero: { padding: espacio.l, paddingTop: espacio.xl },
  buscador: {
    flexDirection: 'row',
    marginTop: espacio.l,
    backgroundColor: color.superficie,
    borderRadius: radio.pastilla,
    borderWidth: 1,
    borderColor: color.borde,
    padding: 4,
    alignItems: 'center',
  },
  input: { flex: 1, fontSize: 16, paddingHorizontal: espacio.l, paddingVertical: 10, color: color.texto },
  botonBuscar: { backgroundColor: color.marca, borderRadius: radio.pastilla, paddingHorizontal: espacio.l, paddingVertical: 11 },
  categorias: { paddingHorizontal: espacio.l, gap: espacio.s },
  categoria: {
    width: 92,
    alignItems: 'center',
    gap: 4,
    paddingVertical: espacio.m,
    backgroundColor: color.superficie,
    borderRadius: radio.m,
    borderWidth: 1,
    borderColor: color.borde,
  },
  seccion: { paddingHorizontal: espacio.l, marginTop: espacio.xxl },
  paso: { flexDirection: 'row', alignItems: 'center', gap: espacio.m },
  iconoPaso: { width: 44, height: 44, borderRadius: 22, backgroundColor: color.marcaClara, alignItems: 'center', justifyContent: 'center' },
  grilla: { flexDirection: 'row', flexWrap: 'wrap', gap: espacio.m, marginTop: espacio.m },
  banner: { marginHorizontal: espacio.l, backgroundColor: color.marca, borderRadius: radio.l, padding: espacio.xl },
});
