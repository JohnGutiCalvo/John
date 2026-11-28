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

## 3. La web YA está en GitHub (no hay que subir nada)
Todo el diseño está guardado en GitHub:
- Repositorio: **JohnGutiCalvo/John**
- Rama: **claude/amazing-clarke-k8gtz7**
- Carpeta: **manuela-caro**

Cada cambio que hacemos se guarda ahí automáticamente.

## 4. Publicarla con Netlify (gratis) — unos 10 minutos
1. Entrá en **app.netlify.com** → «Sign up» → **«Sign up with GitHub»**
   (usá la misma cuenta de GitHub donde está el repositorio).
2. Botón **«Add new project»** (o «Add new site») → **«Import an existing project»** → **GitHub**.
3. Si pide permisos, autorizá a Netlify a ver el repositorio **John**
   (en la ventana de GitHub elegí «Only select repositories» → John → «Install»).
4. Elegí el repositorio **John** y completá EXACTAMENTE así:

   | Campo | Valor |
   |---|---|
   | Branch to deploy | `claude/amazing-clarke-k8gtz7` |
   | Base directory | `manuela-caro` |
   | Build command | `npm run build` |
   | Publish directory | dejar lo que ponga Netlify (`manuela-caro/.next`) |

5. **«Deploy»**. Esperá 2–3 minutos. Te da una dirección provisional del tipo
   `algo-al-azar.netlify.app`: abrila y comprobá que se ve la web.
   (En «Project configuration» → «Change project name» podés llamarla `dramanuelacaro`.)

## 5. Vincular tu dominio de NIC Argentina
NIC Argentina no deja cargar registros DNS: solo **delegar** el dominio a
servidores de otro proveedor. Usamos los de Netlify.

**En Netlify:**
1. Dentro del proyecto → **«Domain management»** → **«Add a domain»**.
2. Escribí tu dominio (ej. `dramanuelacaro.com.ar`) → «Verify» → «Add domain».
3. Cuando ofrezca opciones, elegí **«Set up Netlify DNS»** y seguí hasta el final.
4. Al terminar te muestra **4 servidores de nombre** («Name servers»), parecidos a:
   `dns1.p01.nsone.net`, `dns2.p01.nsone.net`, `dns3.p01.nsone.net`, `dns4.p01.nsone.net`
   Copialos tal cual (los tuyos pueden tener otros números).

**En NIC Argentina:**
5. Entrá en **nic.ar** con tu CUIT/CUIL y Clave Fiscal → **«Mis dominios»**.
6. Al lado de tu dominio, botón **«Delegar»**.
7. Cargá los 4 servidores de Netlify (uno por casillero, sin «http» ni puntos al final)
   y confirmá. Si aparecían otros servidores cargados, reemplazalos.

**Esperar:**
8. Normalmente en pocas horas (máximo 24–48 h) el dominio empieza a mostrar la web.
9. Netlify activa solo el **HTTPS** (candado). Si tras unas horas no aparece, en
   «Domain management» → «HTTPS» → «Verify DNS configuration».

Si tenés un segundo dominio (ej. `manuelacaro.com.ar`), repetí los pasos 1–7 con él:
Netlify lo redirige automáticamente al principal.

## 6. Correo con el dominio (opcional)
Para tener `turnos@dramanuelacaro.com.ar`: Google Workspace o Zoho Mail. Los
registros MX que te den se cargan en Netlify → DNS (no en NIC, porque el dominio
ya está delegado a Netlify).

## 7. Antes de publicar (checklist)
- [ ] Datos reales en `src/lib/clinica.ts`: teléfono, WhatsApp, email, dirección,
      horario y **matrícula (M.N./M.P.)**.
- [ ] Completar aviso legal y privacidad (CUIT, habilitación del consultorio…).
- [ ] Revisión de los textos de tratamientos por la doctora.
- [ ] Opiniones reales (o quitar las de ejemplo).
- [ ] Fotos de la clínica y mapa de Google.
- [ ] Elegir paleta definitiva y quitar el botón «Probar colores» y la página /propuestas.

## 8. Después de publicar
- Ficha de **Google Business Profile** (Google Maps) con el enlace a la web.
- Alta en **Google Search Console** para que Google la indexe.
- Poner el enlace en la bio de Instagram.
