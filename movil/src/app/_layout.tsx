import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

import { color } from '@/lib/tema';

/**
 * Navegación raíz: las pestañas abajo, y encima se apilan la ficha de un
 * anuncio y la compra (que se abre como hoja desde abajo).
 */
export default function Raiz() {
  return (
    <>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerTintColor: color.marca,
          headerStyle: { backgroundColor: color.fondo },
          headerTitleStyle: { color: color.texto, fontWeight: '700' },
          headerShadowVisible: false,
          headerBackTitle: 'Volver',
          contentStyle: { backgroundColor: color.fondo },
        }}>
        <Stack.Screen name="(pestanas)" options={{ headerShown: false }} />
        <Stack.Screen name="anuncio/[id]" options={{ title: '' }} />
        <Stack.Screen name="comprar/[id]" options={{ title: 'Comprar', presentation: 'modal' }} />
      </Stack>
    </>
  );
}
