# Curso práctico: aprender a programar con tu propia web

Vas a aprender usando la web real de la Dra. Manuela A. Caro. Cada lección tiene
un **ejercicio** que podés hacer y ver publicado en tu dominio.

---

## Lección 0 · Cómo funciona todo (el mapa)

```
  Vos editás el código  ──►  GitHub guarda el código  ──►  Netlify construye  ──►  dramanuelacaro.com.ar
  (en github.com)            (con historial de cambios)     la web y la publica      (lo que ve el paciente)
```

- **Código**: archivos de texto con instrucciones. La web está escrita en
  **TypeScript + React** (con el framework **Next.js**) y los estilos con **Tailwind**.
- **GitHub**: el "Google Drive" del código. Guarda cada versión y quién cambió qué.
- **Commit**: guardar un cambio en GitHub, con una frase que lo explica.
- **Rama (branch)**: una línea de versiones. La web está en la rama
  **`claude/amazing-clarke-k8gtz7`**. ⚠️ Editá SIEMPRE en esa rama.
- **Build (construir)**: Netlify convierte el código en páginas web listas.
- **Deploy (publicar)**: subir esas páginas a internet.

### Paso único obligatorio: conectar Netlify con GitHub
Ahora mismo Claude publica a mano. Para que **tus** cambios en GitHub se publiquen
solos:

1. app.netlify.com → proyecto **dramanuelacaro** → **Project configuration** →
   **Build & deploy** → **Continuous deployment** → **Link repository**.
2. **GitHub** → repositorio **John**.
3. **Branch to deploy**: `claude/amazing-clarke-k8gtz7`. El resto lo lee del
   archivo `netlify.toml`. Guardar.

Desde ahí, cada commit en esa rama se publica en ~2 minutos (cada publicación
gasta 15 créditos de Netlify: juntá varios cambios antes de guardar cuando puedas).

---

## Lección 1 · Tu primer cambio (10 minutos)

**Objetivo:** cambiar una frase de la portada y verla publicada.

1. Entrá en **github.com/JohnGutiCalvo/John**.
2. Arriba a la izquierda, en el botón de la rama, elegí **`claude/amazing-clarke-k8gtz7`**.
3. Navegá a `manuela-caro` → `src` → `app` → **`page.tsx`**.
4. Pulsá el **lápiz ✏️** (arriba a la derecha del archivo).
5. Pulsá **Ctrl+F** (Cmd+F en Mac) y buscá `en buenas manos`.
6. Cambialo, por ejemplo, por `en las mejores manos`. Solo el texto: no toques
   los símbolos `<` `>` `{` `}` que lo rodean.
7. Botón verde **Commit changes…** → escribí una frase ("Cambio el título de la
   portada") → **Commit changes**.
8. Entrá en Netlify → **Deploys**: vas a ver tu cambio "Building" y luego
   "Published". Abrí la web y recargá.

**Para deshacer:** repetí los pasos y volvé a poner el texto original. En GitHub,
la pestaña **History** del archivo muestra todas las versiones anteriores.

---

## Lección 2 · Cómo está organizado el proyecto

```
manuela-caro/
├── public/              ← imágenes y archivos (fotos, logo)
├── src/
│   ├── app/             ← LAS PÁGINAS (una carpeta = una dirección web)
│   │   ├── page.tsx               → dramanuelacaro.com.ar/
│   │   ├── servicios/page.tsx     → /servicios
│   │   ├── servicios/[slug]/      → /servicios/bruxismo, /servicios/carillas… (plantilla)
│   │   ├── quienes-somos/page.tsx → /quienes-somos
│   │   ├── contacto/page.tsx      → /contacto
│   │   ├── layout.tsx             → el "marco" común: cabecera, pie, botón WhatsApp
│   │   └── globals.css            → colores y tipografías
│   ├── components/      ← PIEZAS reutilizables (cabecera, pie, botones, logo…)
│   └── lib/             ← DATOS (textos, servicios, teléfono…)
├── netlify.toml         ← instrucciones para Netlify
└── package.json         ← lista de librerías que usa el proyecto
```

**Regla de oro:** para cambiar **contenido**, casi siempre vas a `src/lib/`.
Para cambiar **diseño o estructura**, vas a `src/app/` o `src/components/`.

---

## Lección 3 · Lo mínimo de TypeScript para editar datos

Abrí `src/lib/clinica.ts`. Vas a ver algo así:

```ts
export const clinica = {
  nombre: "Manuela A. Caro",        // texto (string): siempre entre comillas
  telefono: "+54 9 11 3872-7806",
  horarioConfirmado: false,         // interruptor (boolean): true o false, sin comillas
  horario: [                        // lista (array): entre corchetes [ ]
    { dias: "Lunes a jueves", horas: "9:00 – 13:00" },   // objeto: entre llaves { }
    { dias: "Viernes", horas: "9:00 – 15:00" },
  ],
};
```

| Concepto | Cómo se ve | Para qué |
|---|---|---|
| **Texto** (string) | `"hola"` | nombres, frases, teléfonos |
| **Número** | `15` | cantidades |
| **Interruptor** (boolean) | `true` / `false` | mostrar u ocultar algo |
| **Lista** (array) | `[ a, b, c ]` | varios elementos (servicios, horarios…) |
| **Objeto** | `{ clave: valor, … }` | una ficha con varios datos |
| **Comentario** | `// esto no hace nada` | notas para personas |

**Las 4 reglas que evitan el 90 % de los errores:**
1. Cada texto abre y cierra comillas `"…"`.
2. Cada dato termina en **coma** `,`.
3. Cada `{` tiene su `}` y cada `[` su `]`.
4. Si el texto lleva comillas dentro, usá `«»` en lugar de `""`.

### Ejercicio 3A · Mostrar el horario
En `clinica.ts`: corregí los horarios reales y cambiá `horarioConfirmado: false`
por `horarioConfirmado: true`. Commit. El horario aparece en Contacto.

### Ejercicio 3B · Añadir una pregunta frecuente
En `src/lib/contenidoServicios.ts`, buscá `"ortodoncia-brackets"` y dentro su
lista `faqs: [ … ]`. Copiá una línea entera como esta y pegala debajo, cambiando
el texto:

```ts
      { p: "¿Puedo hacer deporte con brackets?", r: "Sí. Para deportes de contacto recomendamos usar un protector bucal." },
```

---

## Lección 4 · Interruptores y parámetros que ya existen

Estos ajustes encienden o apagan partes de la web sin programar:

| Qué hace | Archivo | Cambio |
|---|---|---|
| Mostrar horario en Contacto | `src/lib/clinica.ts` | `horarioConfirmado: true` |
| Mostrar email | `src/lib/clinica.ts` | `email: "turnos@…"` (vacío = oculto) |
| Instagram | `src/lib/clinica.ts` | `instagram: "manuela.caro.od"` |
| Número de WhatsApp | `src/lib/clinica.ts` | `whatsapp: "549…"` (solo dígitos) |
| Mensaje que se escribe en WhatsApp | `src/lib/whatsapp.ts` | el texto entre comillas |
| Que un servicio salga en la portada | `src/lib/servicios.ts` | `destacado: true` |
| Orden de los servicios | `src/lib/servicios.ts` | mover el bloque `{ … },` entero |
| Mostrar fotos del consultorio | `src/app/quienes-somos/page.tsx` | `MOSTRAR_FOTOS_CONSULTORIO = true` |
| Imagen de "Un consultorio con nombre propio" | `src/app/page.tsx` | `VARIANTE_IMAGEN_CLINICA = "doctora"` (o `"logo"`) |
| Publicar opiniones | `src/lib/opiniones.ts` | añadir objetos a la lista `opiniones` |
| Publicar casos de éxito | `src/lib/casos.ts` | añadir objetos a la lista `casos` |

### Ejercicio 4 · Añadir un servicio nuevo
En `src/lib/servicios.ts`, copiá un bloque completo (desde `{` hasta `},`) y
pegalo debajo. Cambiá `slug` (la dirección, sin espacios ni tildes), `nombre`,
`categoria` y `resumen`. Luego, en `contenidoServicios.ts`, copiá también un
bloque completo con el mismo `slug` para su página de detalle.

---

## Lección 5 · Páginas: HTML dentro de React (JSX)

Abrí `src/app/page.tsx`. Verás cosas como:

```tsx
<h1 className="mt-6 text-[3.4rem] font-light text-texto">
  Tu sonrisa,
</h1>
```

- `<h1>…</h1>` es una **etiqueta HTML**: título principal. Otras: `<p>` párrafo,
  `<h2>` subtítulo, `<a>` enlace, `<img>` imagen, `<div>` caja, `<section>` sección.
- `className="…"` son **clases de Tailwind**: el estilo. Ejemplos:
  - `text-4xl` tamaño de letra · `font-light` grosor · `italic` cursiva
  - `text-primario` color rosa · `bg-primario-oscuro` fondo granate
  - `mt-6` margen arriba · `p-8` relleno · `rounded-full` círculo
  - `md:…` solo en pantallas medianas o más grandes (móvil primero)
- `{clinica.telefono}` entre llaves = **mostrar un dato** de `src/lib`.
- `<Boton href="…">Pedir turno</Boton>` = un **componente**: una pieza propia
  definida en `src/components/`.

### Ejercicio 5 · Cambiar un estilo
En `page.tsx`, en el `<h1>` de la portada, cambiá `font-light` por `font-normal`
y mirá la diferencia. Después volvé a dejarlo como estaba.

---

## Lección 6 · Colores y tipografía

En `src/app/globals.css` está la paleta:

```css
  --primario: #b76871;        /* rosa del logo */
  --primario-oscuro: #5c3a43; /* granate de los botones */
  --acento: #b8976a;          /* dorado */
  --fondo: #fcf8f6;           /* marfil */
```

Los colores son códigos **hex** (`#` + 6 caracteres). Cambiar uno cambia toda la
web. Probá colores en Google buscando "color picker".

---

## Lección 7 · Subir una foto

1. GitHub → `manuela-caro/public/` → **Add file** → **Upload files**.
2. Nombre sin espacios, tildes ni mayúsculas: `invisalign-1.jpg`.
3. Commit. Se usa en el código como `"/invisalign-1.jpg"`.
4. Ejemplo: en `servicios.ts`, dentro del servicio de Invisalign, añadí
   `imagen: "/invisalign-1.jpg",` y la página del tratamiento mostrará la foto.

Fotos de pacientes: **solo con consentimiento escrito** y sin la cara.

---

## Lección 8 · Cuando algo sale mal

- Netlify → **Deploys** → el deploy en **rojo** → abrí el **log** y bajá hasta
  la primera línea con `Error`. Dice el **archivo** y la **línea**.
- La web publicada **no se rompe**: sigue la versión anterior hasta que arregles.
- Errores típicos: falta una coma, unas comillas sin cerrar, una `}` de más.
- Si no lo ves, copiá el error y pegáselo a Claude.

---

## Lección 9 · Siguiente nivel: ver los cambios ANTES de publicar

Editar en github.com publica directamente. Para trabajar como un programador,
con vista previa:

**Opción fácil: GitHub Codespaces** (un ordenador en el navegador, sin instalar nada)
1. En el repositorio, botón verde **Code** → pestaña **Codespaces** →
   **Create codespace on claude/amazing-clarke-k8gtz7**.
2. Se abre un editor (VS Code). Abajo, en la **terminal**, escribí:
   ```
   cd manuela-caro
   npm install
   npm run dev
   ```
3. Aparece un aviso **Open in Browser**: es tu web en vivo. Cada vez que guardás
   un archivo, la vista previa se actualiza al instante.
4. Para publicar: panel **Source Control** (icono de ramas) → escribí el mensaje
   → **Commit** → **Sync changes**.

**Opción en tu ordenador:** instalar **VS Code** + **Node.js** + **Git**, clonar
el repositorio y los mismos comandos `npm install` y `npm run dev`.

---

## Ruta de aprendizaje recomendada

1. **HTML y CSS** (2–3 semanas): freeCodeCamp → *Responsive Web Design* (gratis, en español).
2. **JavaScript** (3–4 semanas): freeCodeCamp → *JavaScript Algorithms and Data Structures*.
3. **React + Next.js** (3–4 semanas): curso oficial gratuito **nextjs.org/learn**.
4. **Tailwind**: documentación tailwindcss.com (buscá cada clase cuando la veas).
5. **Practicá sobre esta web**: cada semana, un cambio real.

**Usá a Claude como profesor:** pedile "explicame línea por línea este archivo",
"¿qué hace esta clase de Tailwind?" o "hacé este cambio y explicame qué tocaste".

---

## Y la app (próximo proyecto)

Con lo que aprendas acá, el salto natural a una app es **React Native con Expo**:
usa el mismo lenguaje (TypeScript + React) y sirve para iPhone y Android. Lo
planteamos cuando empecemos ese proyecto.
