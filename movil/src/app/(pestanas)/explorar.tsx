import { useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { FlatList, Pressable, ScrollView, StyleSheet, TextInput, View, useWindowDimensions } from 'react-native';

import { TarjetaAnuncio } from '@/componentes/TarjetaAnuncio';
import { EstadoCarga, Texto } from '@/componentes/ui';
import { type Anuncio, buscarAnuncios, type Filtros } from '@/lib/api';
import { CATEGORIAS } from '@/lib/categorias';
import { color, espacio, radio } from '@/lib/tema';
import { useDatos } from '@/lib/useDatos';

const ORDENES: { valor: NonNullable<Filtros['orden']>; texto: string }[] = [
  { valor: 'recientes', texto: 'Recientes' },
  { valor: 'precio-asc', texto: 'Menor precio' },
  { valor: 'precio-desc', texto: 'Mayor precio' },
];

export default function Explorar() {
  const params = useLocalSearchParams<{ q?: string; categoria?: string }>();
  const ancho = (useWindowDimensions().width - espacio.l * 2 - espacio.m) / 2;
  const [texto, setTexto] = useState(params.q ?? '');
  const [q, setQ] = useState(params.q ?? '');
  const [categoria, setCategoria] = useState(params.categoria ?? '');
  const [orden, setOrden] = useState<NonNullable<Filtros['orden']>>('recientes');

  // Si se llega desde Inicio con otra búsqueda o categoría, la aplicamos.
  const [desde, setDesde] = useState({ q: params.q, categoria: params.categoria });
  if (params.q !== desde.q || params.categoria !== desde.categoria) {
    setDesde({ q: params.q, categoria: params.categoria });
    if (params.q !== undefined) {
      setTexto(params.q);
      setQ(params.q);
    }
    if (params.categoria !== undefined) setCategoria(params.categoria);
  }

  // Primera página: se vuelve a pedir cuando cambia la búsqueda, la categoría o el orden.
  const clave = `${q}|${categoria}|${orden}`;
  const primera = useDatos(() => buscarAnuncios({ q, categoria, orden, pagina: 1, porPagina: 12 }), clave);

  // Páginas siguientes, al llegar al final de la lista.
  const [mas, setMas] = useState<{ clave: string; anuncios: Anuncio[]; pagina: number }>({ clave: '', anuncios: [], pagina: 1 });
  const [cargandoMas, setCargandoMas] = useState(false);
  const extra = mas.clave === clave ? mas : { clave, anuncios: [], pagina: 1 };
  const anuncios = [...(primera.datos?.anuncios ?? []), ...extra.anuncios];
  const total = primera.datos?.total ?? 0;
  const paginas = primera.datos?.paginas ?? 1;
  const cargando = primera.cargando;
  const error = primera.error;

  async function cargarMas() {
    if (cargandoMas || primera.cargando || extra.pagina >= paginas) return;
    setCargandoMas(true);
    try {
      const r = await buscarAnuncios({ q, categoria, orden, pagina: extra.pagina + 1, porPagina: 12 });
      setMas({ clave, anuncios: [...extra.anuncios, ...r.anuncios], pagina: r.pagina });
    } catch {
      // Si falla, se reintenta al volver a llegar al final.
    } finally {
      setCargandoMas(false);
    }
  }

  function recargar() {
    setMas({ clave: '', anuncios: [], pagina: 1 });
    primera.recargar();
  }

  const encabezado = (
    <View style={{ gap: espacio.m, paddingBottom: espacio.m }}>
      <TextInput
        value={texto}
        onChangeText={setTexto}
        onSubmitEditing={() => setQ(texto.trim())}
        placeholder="Buscar en DolarShop"
        placeholderTextColor={color.textoSuave}
        returnKeyType="search"
        clearButtonMode="while-editing"
        style={estilos.input}
      />
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: espacio.s }}>
        <Chip activo={categoria === ''} onPress={() => setCategoria('')} texto="Todo" />
        {CATEGORIAS.map((c) => (
          <Chip key={c.slug} activo={categoria === c.slug} onPress={() => setCategoria(c.slug)} texto={`${c.icono} ${c.nombre}`} />
        ))}
      </ScrollView>
      <View style={{ flexDirection: 'row', gap: espacio.s, alignItems: 'center' }}>
        {ORDENES.map((o) => (
          <Chip key={o.valor} chico activo={orden === o.valor} onPress={() => setOrden(o.valor)} texto={o.texto} />
        ))}
      </View>
      {!cargando || anuncios.length > 0 ? (
        <Texto variante="chico">
          {total} {total === 1 ? 'anuncio' : 'anuncios'}
        </Texto>
      ) : null}
    </View>
  );

  return (
    <FlatList
      data={anuncios}
      keyExtractor={(a) => a.id}
      numColumns={2}
      columnWrapperStyle={{ gap: espacio.m }}
      contentContainerStyle={{ padding: espacio.l, gap: espacio.m, flexGrow: 1 }}
      ListHeaderComponent={encabezado}
      renderItem={({ item }) => <TarjetaAnuncio anuncio={item} ancho={ancho} />}
      onEndReachedThreshold={0.4}
      onEndReached={cargarMas}
      refreshing={cargando && anuncios.length > 0}
      onRefresh={recargar}
      ListEmptyComponent={
        cargando || error ? (
          <View style={{ height: 240 }}>
            <EstadoCarga error={error} onReintentar={recargar} />
          </View>
        ) : (
          <View style={{ paddingVertical: espacio.xxl }}>
            <Texto variante="subtitulo" style={{ textAlign: 'center' }}>
              No encontramos anuncios
            </Texto>
            <Texto variante="suave" style={{ textAlign: 'center', marginTop: espacio.s }}>
              Probá con otras palabras o con menos filtros.
            </Texto>
          </View>
        )
      }
    />
  );
}

function Chip({ texto, activo, onPress, chico }: { texto: string; activo: boolean; onPress: () => void; chico?: boolean }) {
  return (
    <Pressable
      onPress={onPress}
      style={[
        estilos.chip,
        chico && { paddingVertical: 6, paddingHorizontal: 12 },
        activo && { backgroundColor: color.marca, borderColor: color.marca },
      ]}>
      <Texto style={{ fontSize: chico ? 13 : 14, fontWeight: '600', color: activo ? color.blanco : color.texto }}>{texto}</Texto>
    </Pressable>
  );
}

const estilos = StyleSheet.create({
  input: {
    backgroundColor: color.superficie,
    borderRadius: radio.pastilla,
    borderWidth: 1,
    borderColor: color.borde,
    paddingHorizontal: espacio.l,
    paddingVertical: 12,
    fontSize: 16,
    color: color.texto,
  },
  chip: {
    borderRadius: radio.pastilla,
    borderWidth: 1,
    borderColor: color.borde,
    backgroundColor: color.superficie,
    paddingVertical: 8,
    paddingHorizontal: 14,
  },
});
