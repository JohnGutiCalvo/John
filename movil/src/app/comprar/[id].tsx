import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Switch, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Boton, EstadoCarga, Insignia, Tarjeta, Texto } from '@/componentes/ui';
import { obtenerAnuncio } from '@/lib/api';
import { porcentaje, precioArs, precioUsd } from '@/lib/formato';
import { desgloseCompra, TARIFAS } from '@/lib/tarifas';
import { color, espacio, radio } from '@/lib/tema';
import { useDatos } from '@/lib/useDatos';

type Medio = 'transferencia' | 'billetera' | 'tarjeta' | 'cripto';
type Entrega = 'envio' | 'mano';

const MEDIOS: { valor: Medio; titulo: string; texto: string }[] = [
  { valor: 'transferencia', titulo: 'Transferencia o QR en pesos', texto: 'Lo convertimos a dólar digital al momento.' },
  { valor: 'billetera', titulo: 'Billetera socia', texto: 'Con el saldo de tu billetera virtual.' },
  { valor: 'tarjeta', titulo: 'Tarjeta de débito o crédito', texto: 'En pesos. Cuotas si la tienda las ofrece.' },
  { valor: 'cripto', titulo: 'Dólar digital (USDC o USDT)', texto: 'Directo en dólares, sin cambio de moneda.' },
];

/** Compra de demostración: muestra el flujo del pago protegido sin cobrar nada. */
export default function Comprar() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const abajo = useSafeAreaInsets().bottom;
  const { datos: anuncio, error, recargar } = useDatos(() => obtenerAnuncio(id), id);
  const [medio, setMedio] = useState<Medio>('transferencia');
  const [entrega, setEntrega] = useState<Entrega>('envio');
  const [exterior, setExterior] = useState(false);
  const [pagado, setPagado] = useState(false);

  if (!anuncio) return <EstadoCarga error={error} onReintentar={recargar} />;

  const tipo = anuncio.contacto.tipo ?? 'particular';
  const d = desgloseCompra(anuncio.precioUsd, tipo);
  const cargoExterior = exterior ? Math.round(anuncio.precioUsd * TARIFAS.ventaInternacional * 100) / 100 : 0;
  const total = Math.round((d.total + cargoExterior) * 100) / 100;
  const enPesos = !exterior && medio !== 'cripto';

  if (pagado) {
    const pasos = [
      ['Pagada', `Tu pago de ${precioUsd(total)} queda guardado. El vendedor todavía no lo recibe.`],
      ['Enviada', entrega === 'envio' ? 'El vendedor despacha y carga el seguimiento.' : 'Acordás la entrega en mano.'],
      ['Entregada', entrega === 'envio' ? 'El correo confirma la entrega.' : 'Al recibir, le das al vendedor tu código.'],
      [
        'Plazo para reclamar',
        tipo === 'tienda'
          ? 'La tienda cobra a los 12 días si es nueva (cubre tus 10 días para arrepentirte), o antes si es verificada.'
          : 'El vendedor cobra cuando confirmás, o a las 72 horas de la entrega sin reclamo.',
      ],
      [
        'Liberada',
        tipo === 'tienda'
          ? `La tienda recibe ${precioUsd(d.netoVendedor)} (descontada su comisión del ${porcentaje(TARIFAS.comisionTienda)}).`
          : `El vendedor recibe ${precioUsd(d.netoVendedor)}, sin comisión, en dólares digitales.`,
      ],
    ];
    return (
      <ScrollView contentContainerStyle={{ padding: espacio.l, gap: espacio.l, paddingBottom: espacio.xxl + abajo }}>
        <Insignia fondo={color.moneda} tinta={color.texto}>
          Demostración
        </Insignia>
        <Texto variante="titulo">Así seguiría tu compra</Texto>
        <Texto variante="suave">Todavía no se procesan pagos: esto muestra cómo va a funcionar.</Texto>
        {pasos.map(([t, x], i) => (
          <View key={t} style={{ flexDirection: 'row', gap: espacio.m }}>
            <View style={[estilos.numero, i > 0 && { backgroundColor: color.superficie2 }]}>
              <Texto style={{ fontWeight: '800', color: i === 0 ? color.blanco : color.textoSuave }}>{i + 1}</Texto>
            </View>
            <View style={{ flex: 1 }}>
              <Texto style={{ fontWeight: '700' }}>{t}</Texto>
              <Texto variante="chico">{x}</Texto>
            </View>
          </View>
        ))}
        <Tarjeta style={{ backgroundColor: color.superficie2 }}>
          <Texto variante="suave">
            <Texto style={{ fontWeight: '700' }}>Si algo sale mal: </Texto>
            abrís un reclamo desde la orden, la liberación se congela y, si no llega o no es lo que se describió, te
            devolvemos la plata.
          </Texto>
        </Tarjeta>
        <Boton onPress={() => router.back()}>Listo</Boton>
      </ScrollView>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: color.fondo }}>
      <ScrollView contentContainerStyle={{ padding: espacio.l, gap: espacio.l, paddingBottom: 140 + abajo }}>
        <Texto variante="suave" numberOfLines={2}>
          {anuncio.titulo}
        </Texto>

        <Texto variante="subtitulo">1. ¿Cómo querés pagar?</Texto>
        {MEDIOS.map((m) => (
          <Opcion key={m.valor} activa={medio === m.valor} titulo={m.titulo} texto={m.texto} onPress={() => setMedio(m.valor)} />
        ))}
        <View style={estilos.exterior}>
          <View style={{ flex: 1 }}>
            <Texto style={{ fontWeight: '700' }}>Compro desde fuera de Argentina</Texto>
            <Texto variante="chico">
              Pagás en dólares digitales, con un cargo del {porcentaje(TARIFAS.ventaInternacional)}. Envío por courier.
            </Texto>
          </View>
          <Switch value={exterior} onValueChange={setExterior} trackColor={{ true: color.marca }} />
        </View>

        <Texto variante="subtitulo">2. ¿Cómo lo recibís?</Texto>
        <Opcion activa={entrega === 'envio'} titulo="Envío con seguimiento" texto="Sin seguimiento no hay protección." onPress={() => setEntrega('envio')} />
        <Opcion activa={entrega === 'mano'} titulo="Entrega en mano" texto="Al recibir, le das al vendedor el código de la app." onPress={() => setEntrega('mano')} />

        <Tarjeta style={{ gap: 6 }}>
          <Texto variante="subtitulo">Resumen</Texto>
          <Fila a="Precio" b={precioUsd(d.precio)} />
          <Fila a="Pago protegido" b={d.cargoComprador ? precioUsd(d.cargoComprador) : 'Sin cargo'} />
          {exterior && <Fila a="Venta internacional" b={precioUsd(cargoExterior)} />}
        </Tarjeta>
        <Texto variante="chico">
          Versión de demostración: no se cobra nada. En producción el pago lo procesa un PSP registrado ante el BCRA y la
          conversión a dólar digital, un PSAV registrado ante la CNV.
        </Texto>
      </ScrollView>

      <View style={[estilos.barra, { paddingBottom: espacio.m + abajo }]}>
        <View style={{ flex: 1 }}>
          <Texto style={{ fontSize: 20, fontWeight: '800' }}>{precioUsd(total)}</Texto>
          {enPesos && <Texto variante="chico">≈ {precioArs(total)} en pesos</Texto>}
        </View>
        <Boton onPress={() => setPagado(true)}>Pagar</Boton>
      </View>
    </View>
  );
}

function Opcion({ titulo, texto, activa, onPress }: { titulo: string; texto: string; activa: boolean; onPress: () => void }) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="radio"
      accessibilityState={{ selected: activa }}
      style={[estilos.opcion, activa && { borderColor: color.marca, backgroundColor: color.marcaClara }]}>
      <View style={[estilos.radio, activa && { borderColor: color.marca }]}>{activa && <View style={estilos.radioPunto} />}</View>
      <View style={{ flex: 1 }}>
        <Texto style={{ fontWeight: '700' }}>{titulo}</Texto>
        <Texto variante="chico">{texto}</Texto>
      </View>
    </Pressable>
  );
}

function Fila({ a, b }: { a: string; b: string }) {
  return (
    <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
      <Texto variante="suave">{a}</Texto>
      <Texto>{b}</Texto>
    </View>
  );
}

const estilos = StyleSheet.create({
  opcion: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: espacio.m,
    padding: espacio.l,
    borderRadius: radio.m,
    borderWidth: 1.5,
    borderColor: color.borde,
    backgroundColor: color.superficie,
  },
  radio: { width: 22, height: 22, borderRadius: 11, borderWidth: 2, borderColor: color.borde, alignItems: 'center', justifyContent: 'center' },
  radioPunto: { width: 10, height: 10, borderRadius: 5, backgroundColor: color.marca },
  exterior: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: espacio.m,
    padding: espacio.l,
    borderRadius: radio.m,
    borderWidth: 1,
    borderColor: color.borde,
    backgroundColor: color.superficie,
  },
  numero: { width: 32, height: 32, borderRadius: 16, backgroundColor: color.marca, alignItems: 'center', justifyContent: 'center' },
  barra: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: 'row',
    alignItems: 'center',
    gap: espacio.m,
    paddingHorizontal: espacio.l,
    paddingTop: espacio.m,
    backgroundColor: color.superficie,
    borderTopWidth: 1,
    borderTopColor: color.borde,
  },
});
