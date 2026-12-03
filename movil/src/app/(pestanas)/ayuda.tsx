import { openBrowserAsync } from 'expo-web-browser';
import { ScrollView, StyleSheet, View } from 'react-native';

import { Boton, Tarjeta, Texto } from '@/componentes/ui';
import { SITIO } from '@/lib/config';
import { color, espacio } from '@/lib/tema';

const PASOS = [
  ['Pagás en DolarShop', 'En pesos, con tu billetera o en dólares digitales. La plata queda guardada.'],
  ['El vendedor despacha', 'Con seguimiento. Si es en mano, al recibir le das un código de la app.'],
  ['Recibís y revisás', 'Tenés un plazo para reclamar si no llegó o no es lo que se describió.'],
  ['El vendedor cobra', 'Cuando confirmás o vence el plazo sin reclamo, liberamos el pago en dólares.'],
];

const PLAZOS = [
  ['Compra a un particular', '72 horas desde la entrega'],
  ['Compra a una tienda', '10 días para arrepentirte'],
  ['Compra mayorista', 'Según lo acordado'],
];

const CONSEJOS = [
  'Pagá siempre dentro de DolarShop: si pagás por fuera, la compra no queda protegida.',
  'Nunca transfieras a un CBU, alias o billetera que te pasen por chat.',
  'En entregas en mano, no des tu código hasta revisar el producto.',
  'DolarShop nunca te va a pedir claves por WhatsApp ni por correo.',
];

export default function Ayuda() {
  return (
    <ScrollView contentContainerStyle={{ padding: espacio.l, gap: espacio.l, paddingBottom: espacio.xxl }}>
      <Texto variante="suave">
        Tu plata queda guardada hasta que recibís. Si no llega o no es lo que se describió, te la devolvemos.
      </Texto>

      {PASOS.map(([titulo, texto], i) => (
        <View key={titulo} style={estilos.paso}>
          <View style={estilos.numero}>
            <Texto style={{ color: color.blanco, fontWeight: '800' }}>{i + 1}</Texto>
          </View>
          <View style={{ flex: 1 }}>
            <Texto style={{ fontWeight: '700' }}>{titulo}</Texto>
            <Texto variante="chico">{texto}</Texto>
          </View>
        </View>
      ))}

      <Tarjeta>
        <Texto variante="subtitulo">¿Cuánto tiempo tenés para reclamar?</Texto>
        {PLAZOS.map(([quien, plazo]) => (
          <View key={quien} style={estilos.plazo}>
            <Texto variante="suave" style={{ flex: 1 }}>
              {quien}
            </Texto>
            <Texto style={{ fontWeight: '700', color: color.marca }}>{plazo}</Texto>
          </View>
        ))}
      </Tarjeta>

      <Tarjeta>
        <Texto variante="subtitulo">Para comprar sin sustos</Texto>
        {CONSEJOS.map((c) => (
          <Texto key={c} variante="suave" style={{ marginTop: espacio.s }}>
            • {c}
          </Texto>
        ))}
      </Tarjeta>

      <Boton tipo="secundario" onPress={() => openBrowserAsync(`${SITIO}/seguridad`)}>
        Ver todos los detalles
      </Boton>
    </ScrollView>
  );
}

const estilos = StyleSheet.create({
  paso: { flexDirection: 'row', gap: espacio.m, alignItems: 'flex-start' },
  numero: { width: 32, height: 32, borderRadius: 16, backgroundColor: color.marca, alignItems: 'center', justifyContent: 'center' },
  plazo: { flexDirection: 'row', gap: espacio.m, marginTop: espacio.m, alignItems: 'center' },
});
