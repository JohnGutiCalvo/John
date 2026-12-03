import { router, type Href } from 'expo-router';
import type { ReactNode } from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type TextProps,
  type ViewStyle,
} from 'react-native';

import { color, espacio, radio } from '@/lib/tema';

type Variante = 'titulo' | 'subtitulo' | 'cuerpo' | 'suave' | 'chico' | 'precio' | 'etiqueta';

/** Texto con los estilos de la marca. */
export function Texto({ variante = 'cuerpo', style, ...props }: TextProps & { variante?: Variante }) {
  return <Text {...props} style={[estilos[variante], style]} />;
}

type PropsBoton = {
  children: ReactNode;
  onPress?: () => void;
  href?: Href;
  tipo?: 'primario' | 'secundario' | 'moneda';
  style?: StyleProp<ViewStyle>;
  deshabilitado?: boolean;
};

/** Botón redondeado. Si recibe `href`, navega a esa pantalla. */
export function Boton({ children, onPress, href, tipo = 'primario', style, deshabilitado }: PropsBoton) {
  return (
    <Pressable
      onPress={href ? () => router.push(href) : onPress}
      disabled={deshabilitado}
      accessibilityRole="button"
      style={({ pressed }) => [
        estilos.boton,
        tipo === 'primario' && { backgroundColor: color.marca },
        tipo === 'secundario' && { backgroundColor: color.superficie, borderWidth: 1, borderColor: color.borde },
        tipo === 'moneda' && { backgroundColor: color.moneda },
        (pressed || deshabilitado) && { opacity: 0.75 },
        style,
      ]}>
      <Text style={[estilos.textoBoton, { color: tipo === 'primario' ? color.blanco : color.texto }]}>
        {children}
      </Text>
    </Pressable>
  );
}

export function Tarjeta({ children, style }: { children: ReactNode; style?: StyleProp<ViewStyle> }) {
  return <View style={[estilos.tarjeta, style]}>{children}</View>;
}

export function Insignia({ children, fondo = color.marcaClara, tinta = color.marcaOscura }: { children: ReactNode; fondo?: string; tinta?: string }) {
  return (
    <View style={[estilos.insignia, { backgroundColor: fondo }]}>
      <Text style={[estilos.textoInsignia, { color: tinta }]}>{children}</Text>
    </View>
  );
}

/** Pantalla de carga o de error, con botón para reintentar. */
export function EstadoCarga({ error, onReintentar }: { error?: string | null; onReintentar?: () => void }) {
  return (
    <View style={estilos.centro}>
      {error ? (
        <>
          <Texto variante="subtitulo" style={{ textAlign: 'center' }}>
            {error}
          </Texto>
          <Texto variante="suave" style={{ textAlign: 'center', marginTop: espacio.s }}>
            Revisá tu conexión y probá de nuevo.
          </Texto>
          {onReintentar && (
            <Boton onPress={onReintentar} style={{ marginTop: espacio.l }}>
              Reintentar
            </Boton>
          )}
        </>
      ) : (
        <ActivityIndicator size="large" color={color.marca} />
      )}
    </View>
  );
}

export const estilos = StyleSheet.create({
  titulo: { fontSize: 28, lineHeight: 33, fontWeight: '800', color: color.texto, letterSpacing: -0.5 },
  subtitulo: { fontSize: 19, lineHeight: 24, fontWeight: '700', color: color.texto },
  cuerpo: { fontSize: 16, lineHeight: 23, color: color.texto },
  suave: { fontSize: 15, lineHeight: 21, color: color.textoSuave },
  chico: { fontSize: 13, lineHeight: 18, color: color.textoSuave },
  precio: { fontSize: 20, fontWeight: '800', color: color.marca },
  etiqueta: { fontSize: 12, fontWeight: '600', color: color.textoSuave, textTransform: 'uppercase', letterSpacing: 0.6 },
  boton: {
    minHeight: 50,
    borderRadius: radio.pastilla,
    paddingHorizontal: espacio.xl,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textoBoton: { fontSize: 16, fontWeight: '700' },
  tarjeta: {
    backgroundColor: color.superficie,
    borderRadius: radio.l,
    borderWidth: 1,
    borderColor: color.borde,
    padding: espacio.l,
  },
  insignia: { alignSelf: 'flex-start', borderRadius: radio.pastilla, paddingHorizontal: 10, paddingVertical: 4 },
  textoInsignia: { fontSize: 12, fontWeight: '700' },
  centro: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: espacio.xl, backgroundColor: color.fondo },
});
