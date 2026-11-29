// Datos de la clínica. Los marcados como PENDIENTE hay que sustituirlos por
// los reales antes de publicar la web.
export const clinica = {
  nombre: "Manuela A. Caro",
  titulo: "Especialista en Ortodoncia y Ortopedia de los Maxilares",
  doctora: "Dra. Manuela A. Caro",
  dominio: "dramanuelacaro.com.ar", // PENDIENTE de registrar
  telefono: "+54 9 11 3872-7806",
  whatsapp: "5491138727806",
  email: "", // PENDIENTE: poner el email correcto (vacío = no se muestra)
  // La dirección exacta NO se publica: se envía en privado al confirmar el turno.
  direccion: "Ciudad Autónoma de Buenos Aires",
  // Mapa: vacío a propósito (la dirección es privada).
  mapa: "",
  // Usuario de Instagram sin @ (p. ej. "dra.manuelacaro"). Vacío = no se muestra.
  instagram: "manuela.caro.od",
  matricula: "M.N. 40.200",
  titular: "Manuela A. Caro",
  tituloProfesional:
    "Odontóloga (UBA) · Especialista en Ortodoncia y Ortopedia de los Maxilares (UBA)",
  cuit: "27-37294004-8",
  habilitacion: "[N.º de habilitación del consultorio]", // PENDIENTE
  // Poner en true cuando el horario esté confirmado (si no, no se muestra).
  horarioConfirmado: false,
  horario: [
    { dias: "Lunes a jueves", horas: "9:00 – 13:00 · 15:00 – 20:00" },
    { dias: "Viernes", horas: "9:00 – 15:00" },
    { dias: "Sábados y domingos", horas: "Cerrado" },
  ], // PENDIENTE
};

// Canal de contacto para los textos legales (email si existe; si no, WhatsApp).
export const contactoDatos = clinica.email
  ? `el correo ${clinica.email}`
  : `WhatsApp al ${clinica.telefono}`;
