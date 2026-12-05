# DolarShop

Clasificados en dólares: publica un anuncio en minutos, sin registro, y negocia
directo por WhatsApp. El corazón de la app es el asistente de publicación
(`/publicar`): cinco pasos con validación, subida de fotos y elección de plan.

> **Nota sobre el origen.** La app se construyó a partir de `dolartienda.com/publicar`,
> pero ese dominio está bloqueado por el proxy de red del entorno, así que no fue
> posible inspeccionar el sitio original. El producto que ves aquí es una
> interpretación de esa URL: un marketplace de clasificados con precios en dólares
> cuyo flujo principal es publicar un anuncio. Categorías, planes, textos y datos
> son propios.

## Cómo correrlo

```bash
npm install
npm run dev     # http://localhost:3000
```

Para producción:

```bash
npm run build
npm start
```

La primera petición crea `data/anuncios.json` con 20 anuncios de ejemplo. Borra
ese archivo para volver al catálogo inicial.

## Qué incluye

| Ruta | Qué hace |
| --- | --- |
| `/` | Portada: buscador, categorías con conteo, destacados y recientes |
| `/anuncios` | Listado con búsqueda, filtros (categoría, precio, condición, estado), orden y paginación |
| `/anuncios/[slug]` | Detalle: galería, precio en USD y su equivalente en Bs, contacto por WhatsApp, relacionados |
| `/publicar` | Asistente de 5 pasos: categoría → detalles → fotos → contacto → plan |
| `/publicar/exito` | Confirmación con resumen del anuncio publicado |
| `/mis-anuncios` | Pausar, marcar vendido, reactivar o eliminar lo que publicaste |
| `/planes` | Comparativa de planes y preguntas frecuentes |
| `/seguridad` | Consejos para comprar y vender |
| `/billetera` | Billetera en dólar digital: saldo, alias, QR fijo, carga de prueba y movimientos |
| `/billetera/cobrar` | Genera un QR con monto fijo (vale 30 min) y avisa en vivo cuando lo pagan |
| `/billetera/escanear` | Lee un QR con la cámara (o se pega el link o alias) |
| `/pagar/[id]` | Confirmar el pago de un cobro; es el link que abre la cámara nativa del celular |
| `/pagar/a/[alias]` | Pagar a un QR fijo eligiendo el monto |

### API

| Método y ruta | Descripción |
| --- | --- |
| `GET /api/anuncios` | Busca y filtra (`q`, `categoria`, `subcategoria`, `condicion`, `estadoGeo`, `min`, `max`, `orden`, `pagina`, `porPagina`) |
| `POST /api/anuncios` | Crea un anuncio; responde `422` con los errores por campo si algo falla |
| `GET /api/anuncios/[id]` | Devuelve un anuncio por id o slug |
| `PATCH /api/anuncios/[id]` | Cambia el estado (`activo`, `pausado`, `vendido`); requiere `ownerToken` |
| `DELETE /api/anuncios/[id]` | Elimina el anuncio; requiere `ownerToken` |
| `POST /api/subir` | Sube fotos (JPG, PNG, WebP, AVIF, GIF; máx. 5 MB c/u) |
| `GET /api/fotos/[nombre]` | Sirve una foto subida |
| `POST /api/billetera` | Crea una billetera (`{ nombre }`); devuelve `id`, `alias` y el `token` una sola vez |
| `GET /api/billetera` | Saldo y movimientos (\*) |
| `POST /api/billetera/cargar` | Carga de saldo de prueba (`{ centavos }`) (\*) |
| `POST /api/billetera/enviar` | Paga a un alias (`{ alias, centavos, concepto? }`) (\*) |
| `GET /api/billetera/alias/[alias]` | Nombre público de una billetera |
| `POST /api/cobros` | Crea un cobro QR (`{ centavos, concepto? }`) (\*) |
| `GET /api/cobros/[id]` | Estado público del cobro (`pendiente`, `pagado`, `vencido`) |
| `POST /api/cobros/[id]/pagar` | Paga el cobro con la billetera propia (\*) |

(\*) Requiere los encabezados `X-Billetera-Id` y `Authorization: Bearer <token>`.

## Decisiones de diseño

**Publicar no exige cuenta.** Al crear un anuncio el servidor devuelve un
`ownerToken` que el navegador guarda en `localStorage`. Ese token es lo que
autoriza a pausar, marcar vendido o eliminar desde `/mis-anuncios`, y nunca se
expone en la API pública. El precio de esta comodidad: si el usuario limpia los
datos del sitio, pierde el control de sus anuncios.

**Las fotos no viven en `public/`.** En producción Next resuelve `public/` con un
manifiesto generado durante el build, así que un archivo escrito después de
arrancar el servidor devolvería 404. Las subidas van a `data/uploads/` y se
sirven desde `/api/fotos/[nombre]`, validando el nombre contra un patrón fijo.

**Persistencia en un archivo JSON.** `src/lib/db.ts` guarda todo en
`data/anuncios.json` y serializa las escrituras para que dos publicaciones
simultáneas no se pisen. Es suficiente para una demo con disco propio; para
producción real habría que cambiar esa capa por una base de datos y mover las
fotos a un bucket externo. Toda la app habla con el store a través de ese módulo,
así que el cambio queda contenido.

**La validación es la misma en cliente y servidor.** `src/lib/validacion.ts` se
usa para habilitar cada paso del asistente y también dentro de `POST /api/anuncios`,
de modo que el navegador nunca es la única línea de defensa.

**Los planes solo compran visibilidad.** El orden siempre sube los anuncios
destacados primero, sin importar el criterio elegido, y el plan define cuántas
fotos se publican y cuántos días dura el anuncio. No hay pasarela de pago: elegir
un plan pago publica igual, el cobro sería el siguiente paso a integrar.

**La billetera mueve centavos, nunca decimales.** Todos los montos son enteros
en centavos de dólar. Como el almacén no tiene transacciones entre registros,
cada cambio de saldo es una escritura condicional (etag) con reintentos, y una
transferencia debita primero, acredita después y, si el crédito falla, devuelve
el débito: un error a mitad de camino nunca crea dinero. Un cobro se marca como
pagado *antes* de mover el saldo, así que si dos personas escanean el mismo QR
solo una paga. El saldo es de demostración; en producción la custodia del dólar
digital (USDC/USDT) la haría un PSAV registrado ante la CNV.

**La tasa USD → Bs es una constante** (`TASA_BS` en `src/lib/format.ts`). En una
app real vendría de un servicio externo; fijarla mantiene la UI determinista.

## Estructura

```
src/
  app/            rutas (páginas y handlers de API)
  components/     UI compartida; publicar/ contiene el asistente
  lib/            tipos, categorías, planes, formato, validación y acceso a datos
data/             anuncios.json y uploads/ (se crean solos, fuera de git)
public/muestras/  imágenes de ejemplo del catálogo inicial
```

## Comprobaciones

```bash
npx tsc --noEmit   # tipos
npx eslint src     # lint
npm run build      # build de producción
```
