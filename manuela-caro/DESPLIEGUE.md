# Cómo publicar la web en tu dominio (Argentina)

## 1. Elegir el dominio
Recomendación: **dramanuelacaro.com.ar** como dominio principal.
- Mantiene «Manuela Caro» entero, que es la marca, y «Dra.» comunica que es doctora.
- Es corto (14 letras + .com.ar), fácil de dictar por teléfono y de recordar.

Además, registrar **manuelacaro.com.ar** (si está libre) y redirigirlo al principal:
protege el nombre y cualquiera que lo escriba sin «dra» llega igual a la web.

Descartados: odontologiamanuelacaro.com.ar (demasiado largo) y abreviaturas
tipo dramcaro.com.ar (pierden la fuerza del nombre).

## 2. Registrar el dominio en NIC Argentina (nic.ar)
Todo el trámite se hace online, en la plataforma **Trámites a Distancia (TAD)**.

Necesitás:
- CUIT/CUIL y **Clave Fiscal de ARCA (ex AFIP) nivel 2 o superior**
  (nivel 3 si lo registra una empresa). Lo ideal es que el titular sea la propia doctora.

Pasos:
1. Entrá en **nic.ar** y buscá el dominio para ver si está disponible.
2. Ingresá con CUIT/CUIL y Clave Fiscal (te lleva a TAD). La primera vez hay que
   validar los datos personales en TAD.
3. Iniciá el trámite de **registro de dominio**.
4. Cuando se apruebe, en TAD → «Mis trámites» → «Tareas pendientes» aparece el **pago**.
5. Arancel orientativo: unos **8.500 ARS por año** cada dominio (confirmalo en
   nic.ar → «Dominios y aranceles», cambia con el tiempo). Se renueva cada año:
   activá los avisos para que no venza.

## 3. Subir la web (hosting): Netlify (gratis)
La web está en GitHub (repositorio `JohnGutiCalvo/John`, carpeta `manuela-caro`).

1. Creá una cuenta en **netlify.com** entrando con GitHub.
2. «Add new site» → «Import an existing project» → GitHub → repositorio `John`.
3. Configuración:
   - Branch to deploy: la rama de la web (`main` cuando la fusionemos).
   - Base directory: `manuela-caro`
   - Build command: `npm run build`
4. «Deploy». En 2–3 minutos queda en una dirección provisional
   (tipo `manuela-caro.netlify.app`) para revisarla antes de conectar el dominio.

## 4. Conectar el dominio con la web (delegación en NIC Argentina)
NIC Argentina **no permite cargar registros DNS** (A, CNAME…): solo deja «delegar»
el dominio a unos servidores DNS. Por eso usamos los de Netlify:

1. En Netlify: «Domain management» → «Add a domain» → `dramanuelacaro.com.ar`
   → elegí **«Set up Netlify DNS»**. Netlify te da **4 servidores de nombre**
   (tipo `dns1.p0X.nsone.net`).
2. En **nic.ar** → «Mis dominios» → el dominio → **«Delegar»** → cargá esos
   4 servidores y confirmá.
3. Esperá la propagación (normalmente unas horas, como máximo 24–48 h).
4. Netlify activa el **HTTPS** (candado) solo y gratis.
5. Repetí con `manuelacaro.com.ar` y configuralo como redirección al principal.

## 5. Correo con el dominio (opcional)
Para tener `turnos@dramanuelacaro.com.ar`: Google Workspace o Zoho Mail. Los
registros MX que te den se cargan en Netlify → DNS (no en NIC, porque el dominio
ya está delegado a Netlify).

## 6. Antes de publicar (checklist)
- [ ] Datos reales en `src/lib/clinica.ts`: teléfono, WhatsApp, email, dirección,
      horario y **matrícula (M.N./M.P.)**.
- [ ] Completar aviso legal y privacidad (CUIT, habilitación del consultorio…).
- [ ] Revisión de los textos de tratamientos por la doctora.
- [ ] Opiniones reales (o quitar las de ejemplo).
- [ ] Fotos de la clínica y mapa de Google.
- [ ] Elegir paleta definitiva y quitar el botón «Probar colores» y la página /propuestas.

## 7. Después de publicar
- Ficha de **Google Business Profile** (Google Maps) con el enlace a la web.
- Alta en **Google Search Console** para que Google la indexe.
- Poner el enlace en la bio de Instagram.
