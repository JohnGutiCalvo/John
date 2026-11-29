# Cómo editar la web desde GitHub

La web está en GitHub: repositorio **JohnGutiCalvo/John**, rama
**claude/amazing-clarke-k8gtz7**, carpeta **manuela-caro**.

## Paso único: conectar Netlify con GitHub
Hay que hacerlo una sola vez. Después, cada cambio guardado en GitHub se
publica solo en unos 2 minutos.

1. Netlify → proyecto **dramanuelacaro** → **Project configuration** →
   **Build & deploy** → **Continuous deployment** → **Link repository**.
2. Elegí **GitHub** → repositorio **John**.
3. **Branch to deploy:** `claude/amazing-clarke-k8gtz7`
   (Base directory y Build command se leen solos del archivo `netlify.toml`.)
4. Guardá. Desde ahora cada cambio en esa rama se publica automáticamente.

## Cómo cambiar un texto (sin programar)
1. Entrá en github.com/JohnGutiCalvo/John.
2. Arriba a la izquierda, cambiá la rama a **claude/amazing-clarke-k8gtz7**.
3. Abrí el archivo que quieras (ver tabla) y pulsá el **lápiz ✏️**.
4. Cambiá solo el texto **entre comillas** "así". No borres comas, llaves `{ }`
   ni corchetes `[ ]`.
5. Pulsá **Commit changes** → **Commit changes**.
6. En 2 minutos está publicado. Si algo se rompe, Netlify **no publica** y la
   web sigue como estaba (lo ves en Netlify → Deploys, en rojo).

## Qué archivo tiene cada cosa
| Qué querés cambiar | Archivo |
|---|---|
| Teléfono, WhatsApp, email, dirección, mapa, horario, CUIT | `manuela-caro/src/lib/clinica.ts` |
| Nombre y resumen de cada tratamiento | `manuela-caro/src/lib/servicios.ts` |
| Explicación completa y preguntas frecuentes de cada tratamiento | `manuela-caro/src/lib/contenidoServicios.ts` |
| Opiniones publicadas | `manuela-caro/src/lib/opiniones.ts` |
| Casos de éxito (antes/después) | `manuela-caro/src/lib/casos.ts` |
| Textos de la portada | `manuela-caro/src/app/page.tsx` |
| Textos de Quiénes somos | `manuela-caro/src/app/quienes-somos/page.tsx` |

## Ejemplos
- **Poner el email:** en `clinica.ts`, `email: "",` → `email: "turnos@dramanuelacaro.com.ar",`
- **Poner el mapa:** en `clinica.ts`, `mapa: "",` → `mapa: "Av. Ejemplo 1234, CABA, Argentina",`
- **Mostrar el horario:** cambiá los horarios y poné `horarioConfirmado: true,`

## Subir una foto
1. En GitHub, entrá en la carpeta `manuela-caro/public/` → **Add file** →
   **Upload files** → arrastrá la foto (nombre sin espacios ni tildes, p. ej.
   `invisalign-1.jpg`) → **Commit changes**.
2. Después usá su ruta `/invisalign-1.jpg` donde corresponda (o pedímelo).

## Consejo
Para cambios de diseño o secciones nuevas, pedíselo a Claude: hace el cambio,
lo prueba y lo publica.
