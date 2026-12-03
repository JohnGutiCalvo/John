import { Image } from 'expo-image';
import { Tabs } from 'expo-router/tabs';
import type { ColorValue } from 'react-native';

import { color } from '@/lib/tema';

import ayuda from '@/assets/images/pestanas/ayuda.png';
import explorar from '@/assets/images/pestanas/explorar.png';
import inicio from '@/assets/images/pestanas/inicio.png';
import vender from '@/assets/images/pestanas/vender.png';

const ICONOS = { index: inicio, explorar, vender, ayuda };

function icono(nombre: keyof typeof ICONOS) {
  const Icono = ({ color: tinta }: { color: ColorValue }) => (
    <Image alt="" source={ICONOS[nombre]} style={{ width: 24, height: 24 }} tintColor={tinta as string} />
  );
  return Icono;
}

/** Las cuatro pestañas de abajo. */
export default function Pestanas() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: color.marca,
        tabBarInactiveTintColor: color.textoSuave,
        tabBarStyle: { backgroundColor: color.superficie, borderTopColor: color.borde },
        tabBarLabelStyle: { fontSize: 11, fontWeight: '600' },
        headerStyle: { backgroundColor: color.fondo },
        headerTitleStyle: { color: color.texto, fontWeight: '800' },
        headerShadowVisible: false,
        sceneStyle: { backgroundColor: color.fondo },
      }}>
      <Tabs.Screen name="index" options={{ title: 'Inicio', headerShown: false, tabBarIcon: icono('index') }} />
      <Tabs.Screen name="explorar" options={{ title: 'Explorar', tabBarIcon: icono('explorar') }} />
      <Tabs.Screen name="vender" options={{ title: 'Vender', tabBarIcon: icono('vender') }} />
      <Tabs.Screen name="ayuda" options={{ title: 'Pago protegido', tabBarLabel: 'Ayuda', tabBarIcon: icono('ayuda') }} />
    </Tabs>
  );
}
