# Cómo publicar la web en tu dominio

## 1. Registrar el dominio
- Elige un nombre que sí exista como dominio. «manuela.odontologia» no es válido
  (no existe la terminación .odontologia). Ideas: `manuelacaro.es`,
  `dramanuelacaro.es`, `manuelacaroodontologia.es`, `dramanuelacaro.com`.
- Cómpralo en un registrador: DonDominio, Arsys, IONOS, Cloudflare, Namecheap…
  Un .es o un .com cuesta unos 10–15 € al año.

## 2. Alojar la web (hosting) — recomendado: Netlify
La web es un proyecto Next.js que está en GitHub (repositorio `JohnGutiCalvo/John`,
carpeta `manuela-caro`). Netlify la publica gratis y se actualiza sola con cada cambio.

1. Crea una cuenta en netlify.com e inicia sesión con GitHub.
2. «Add new site» → «Import an existing project» → GitHub → repositorio `John`.
3. Configuración:
   - Branch to deploy: la rama donde esté la web (`main` cuando la fusionemos).
   - Base directory: `manuela-caro`
   - Build command: `npm run build`
   - (Netlify detecta Next.js automáticamente.)
4. «Deploy». En 2–3 minutos tendrás una dirección provisional tipo
   `manuela-caro.netlify.app` para revisarla.

Alternativa: Vercel (los creadores de Next.js). Ojo: su plan gratuito es solo
para uso personal/no comercial; para una clínica corresponde el plan Pro (~20 $/mes).

## 3. Conectar el dominio
1. En Netlify: «Domain management» → «Add a domain» → escribe tu dominio.
2. Netlify te muestra qué registros DNS poner. En el panel de tu registrador:
   - Un registro **A** para el dominio raíz (`@`) apuntando a la IP que indique Netlify.
   - Un registro **CNAME** para `www` apuntando a `tu-sitio.netlify.app`.
   (O bien cambia los «nameservers» del dominio a los de Netlify, lo que indique.)
3. Espera la propagación (de minutos a unas horas). Netlify activa el **HTTPS**
   (candado) automáticamente y gratis.

## 4. Correo con el dominio (opcional)
Para tener `info@tudominio.es`: Google Workspace, Zoho Mail o el correo del propio
registrador. Se configura con registros MX en el mismo panel DNS.

## 5. Antes de publicar (checklist)
- [ ] Datos reales en `src/lib/clinica.ts` (teléfono, WhatsApp, email, dirección, horario, nº colegiada).
- [ ] Completar y revisar aviso legal, privacidad y cookies (datos entre corchetes).
- [ ] Nº de registro sanitario del centro (obligatorio en publicidad sanitaria en España).
- [ ] Revisión de los textos de los tratamientos por la doctora.
- [ ] Opiniones reales (o quitar las de ejemplo).
- [ ] Fotos de la clínica y mapa de Google.
- [ ] Elegir paleta definitiva y quitar el botón «Probar colores» y la página /propuestas.

## 6. Después de publicar
- Crear/actualizar la ficha de **Google Business Profile** con el enlace a la web.
- Dar de alta la web en **Google Search Console** para que Google la indexe.
