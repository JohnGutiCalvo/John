# DolarShop para celular (Expo)

La app nativa de DolarShop para iPhone y Android. Está hecha con **Expo**, que permite escribir una sola app en TypeScript y React y publicarla en las dos tiendas.

La app no tiene base de datos propia: lee los anuncios de la misma API que usa la web (`https://dolarshop.com.ar/api/anuncios`). Si publicás un anuncio en la web, aparece en la app.

## Cómo verla en tu celular

1. Instalá **Expo Go** en el celular (App Store o Google Play).
2. En tu computadora, instalá **Node.js 22** desde nodejs.org.
3. Bajá el repositorio y entrá a esta carpeta:

   ```bash
   git clone https://github.com/JohnGutiCalvo/John.git
   ```

   ```bash
   cd John/movil
   ```

   ```bash
   git checkout claude/dolartienda-app-creation-nedvfj
   ```

4. Instalá las dependencias (solo la primera vez):

   ```bash
   npm install
   ```

5. Arrancá el servidor de desarrollo:

   ```bash
   npx expo start
   ```

6. Aparece un código QR en la terminal. En iPhone, escanealo con la cámara; en Android, con Expo Go. La app se abre en el celular.

Mientras el servidor está prendido, cada vez que guardás un archivo la app se actualiza sola en el celular.

## Cómo está organizada

```
movil/
├── app.json              Nombre, ícono, colores y datos para las tiendas
├── assets/images/        Ícono de la app, pantalla de carga e íconos de pestañas
└── src/
    ├── app/              Cada archivo es una pantalla (Expo Router)
    │   ├── _layout.tsx           Navegación principal (pila de pantallas)
    │   ├── (pestanas)/           Las 4 pestañas de abajo
    │   │   ├── _layout.tsx       Define las pestañas y sus íconos
    │   │   ├── index.tsx         Inicio
    │   │   ├── explorar.tsx      Buscador y filtros
    │   │   ├── vender.tsx        Precios para vender
    │   │   └── ayuda.tsx         Cómo funciona el pago protegido
    │   ├── anuncio/[id].tsx      Ficha de un anuncio
    │   └── comprar/[id].tsx      Compra con pago protegido (demostración)
    ├── componentes/      Piezas reutilizables: botones, tarjetas, caja de compra
    └── lib/              Lógica sin pantalla
        ├── api.ts                Pide los anuncios al servidor
        ├── tarifas.ts            Comisiones del plan de negocio (copia de la web)
        ├── categorias.ts         Categorías (copia de la web)
        ├── formato.ts            Precios en US$ y en pesos, fechas, WhatsApp
        ├── tema.ts               Colores y medidas de la marca
        └── useDatos.ts           Carga datos y maneja "cargando" y errores
```

**La regla más importante:** cada archivo dentro de `src/app/` es una pantalla, y su ruta es la dirección. `src/app/anuncio/[id].tsx` responde a `/anuncio/ar-003`; los corchetes indican que esa parte cambia.

## Ejercicios para aprender

Hacelos en orden, con el servidor prendido y la app abierta en el celular.

1. **Cambiar un texto.** En `src/app/(pestanas)/index.tsx`, cambiá «Recién publicados» por «Lo último». Guardá y mirá el celular.
2. **Cambiar un color.** En `src/lib/tema.ts`, cambiá `moneda` por otro color y mirá el banner de Inicio.
3. **Cambiar una tarifa.** En `src/lib/tarifas.ts`, poné `pagoProtegido: 0.04`. Abrí un anuncio: el total cambia solo. Volvé a dejarlo en `0.05`. (Si una tarifa cambia de verdad, hay que cambiarla también en la web.)
4. **Agregar un consejo.** En `src/app/(pestanas)/ayuda.tsx`, sumá una línea a la lista `CONSEJOS`.
5. **Pantalla nueva.** Creá `src/app/contacto.tsx` con un texto y abrila desde un `<Boton href="/contacto">` en Ayuda.

## Comandos útiles

| Comando | Para qué sirve |
| --- | --- |
| `npx expo start` | Arranca la app para verla en el celular |
| `npx tsc --noEmit` | Revisa que no haya errores de tipos |
| `npx expo lint` | Revisa el estilo del código |
| `npx expo install <paquete>` | Agrega una librería compatible con esta versión de Expo |

## Qué falta para publicarla en las tiendas

1. Cuentas de desarrollador: Apple (US$ 99 por año) y Google Play (US$ 25, un solo pago).
2. Cuenta gratuita en expo.dev.
3. Compilar en la nube con EAS: `npx eas-cli@latest build`.
4. Enviar a las tiendas: `npx eas-cli@latest submit`.

Antes de publicar conviene sumar el inicio de sesión, la publicación de anuncios dentro de la app y el pago real con el PSP.
