// Contenido detallado de cada tratamiento.
// Textos divulgativos de carácter general: conviene que la doctora los revise
// y ajuste a su forma de trabajar antes de publicar.

export type Contenido = {
  intro: string;
  consiste: string[];
  indicado: string[];
  proceso: { titulo: string; texto: string }[];
  ventajas: string[];
  duracion: string;
  faqs: { p: string; r: string }[];
};

export const contenidoServicios: Record<string, Contenido> = {
  "ortodoncia-brackets": {
    intro:
      "La ortodoncia con brackets es el tratamiento más versátil para alinear los dientes y corregir la mordida. Hoy existen opciones muy discretas, como los brackets estéticos de zafiro o cerámica, que se confunden con el color del diente.",
    consiste: [
      "Se colocan pequeñas piezas (brackets) sobre cada diente, unidas por un arco metálico. Ajustando ese arco de forma periódica, aplicamos fuerzas suaves y controladas que desplazan los dientes poco a poco hasta su posición ideal.",
      "Trabajamos con brackets metálicos de última generación, más pequeños y cómodos que los de antes, y con brackets estéticos de zafiro o cerámica para quien busca la máxima discreción.",
    ],
    indicado: [
      "Dientes apiñados, girados o separados.",
      "Problemas de mordida: mordida cruzada, abierta, profunda o adelantada.",
      "Casos complejos que necesitan un control muy preciso del movimiento dental.",
      "Adolescentes y adultos de cualquier edad con encías sanas.",
    ],
    proceso: [
      { titulo: "Estudio", texto: "Fotografías, radiografías y registros digitales para planificar el tratamiento." },
      { titulo: "Colocación", texto: "Cementamos los brackets en una sesión, sin necesidad de anestesia." },
      { titulo: "Controles", texto: "Cada 4–8 semanas ajustamos el aparato y vemos la evolución." },
      { titulo: "Retención", texto: "Al terminar, colocamos la contención para mantener el resultado." },
    ],
    ventajas: [
      "Permite tratar desde casos sencillos hasta los más complejos.",
      "No depende de que el paciente se lo quite o se lo ponga.",
      "Opciones estéticas prácticamente imperceptibles.",
      "Resultados estables y predecibles.",
    ],
    duracion: "Habitualmente entre 12 y 24 meses, según cada caso.",
    faqs: [
      { p: "¿Duele llevar brackets?", r: "La colocación no duele. Los primeros días tras cada ajuste es normal notar cierta presión o sensibilidad, que desaparece en poco tiempo." },
      { p: "¿Puedo comer de todo?", r: "Conviene evitar alimentos muy duros o pegajosos (frutos secos enteros, caramelos, chicle) para no despegar los brackets. Te daremos una guía completa." },
      { p: "¿Hay edad límite?", r: "No. Mientras los dientes y las encías estén sanos, la ortodoncia funciona a cualquier edad." },
    ],
  },

  "ortodoncia-invisible": {
    intro:
      "La ortodoncia invisible alinea tus dientes con una serie de alineadores transparentes hechos a medida. La Dra. Manuela A. Caro es proveedora certificada de Invisalign®, un sistema de alineadores transparentes reconocido internacionalmente: prácticamente imperceptibles, se retiran para comer y te permiten seguir tu vida con total normalidad.",
    consiste: [
      "A partir de un escaneado digital de tu boca, diseñamos en 3D todo el movimiento de tus dientes de principio a fin. Así podés ver una simulación del resultado antes de empezar.",
      "Con ese plan se fabrican varios juegos de alineadores. Cada uno realiza un pequeño movimiento y se cambia cada una o dos semanas, hasta llegar a la posición final.",
    ],
    indicado: [
      "Adultos y adolescentes que buscan un tratamiento discreto.",
      "Apiñamiento leve o moderado y espacios entre dientes.",
      "Muchos problemas de mordida, según la valoración de la ortodoncista.",
      "Pacientes que ya llevaron ortodoncia y han notado recidiva.",
    ],
    proceso: [
      { titulo: "Escaneado", texto: "Tomamos un escáner intraoral 3D, sin moldes ni pastas." },
      { titulo: "Planificación", texto: "Diseñamos el tratamiento y te mostramos la simulación del resultado." },
      { titulo: "Alineadores", texto: "Te entregamos los alineadores y te explicamos cómo usarlos." },
      { titulo: "Seguimiento", texto: "Controles periódicos para comprobar que todo avanza según lo previsto." },
    ],
    ventajas: [
      "Muy discretos: pasan prácticamente desapercibidos.",
      "Removibles: comés lo que quieras y te cepillás con normalidad.",
      "Más cómodos, sin roces de brackets ni alambres.",
      "Ves el resultado final antes de empezar.",
    ],
    duracion: "Entre 6 y 18 meses en la mayoría de casos.",
    faqs: [
      { p: "¿Cuántas horas al día hay que llevarlos?", r: "Entre 20 y 22 horas al día. Solo se retiran para comer, beber algo que no sea agua y cepillarse." },
      { p: "¿Se nota al hablar?", r: "Puede haber un ligero cambio los primeros días, pero la lengua se adapta enseguida." },
      { p: "¿Sirve para cualquier caso?", r: "Para la gran mayoría. En la primera consulta valoramos si es la opción adecuada para vos o si conviene otra técnica." },
    ],
  },

  "ortodoncia-infantil": {
    intro:
      "La ortodoncia infantil, o interceptiva, aprovecha el crecimiento del niño para guiar el desarrollo de los maxilares y corregir hábitos. Actuar a tiempo puede evitar tratamientos más largos en el futuro.",
    consiste: [
      "Mientras los huesos están en crecimiento podemos orientarlo con aparatos sencillos, muchos de ellos removibles. Así corregimos el problema desde su origen y no solo la posición de los dientes.",
      "También tratamos hábitos que afectan a la boca, como chuparse el dedo, el uso prolongado del chupete o respirar por la boca.",
    ],
    indicado: [
      "Mordida cruzada o maxilar superior estrecho.",
      "Mandíbula muy adelantada o atrasada.",
      "Falta de espacio para los dientes definitivos.",
      "Hábitos como chuparse el dedo o respirar por la boca.",
    ],
    proceso: [
      { titulo: "Primera revisión", texto: "Recomendamos una revisión de ortodoncia hacia los 6–7 años." },
      { titulo: "Diagnóstico", texto: "Valoramos el crecimiento y si es necesario intervenir ya o esperar." },
      { titulo: "Tratamiento", texto: "Aparatos adaptados a su edad, cómodos y fáciles de llevar." },
      { titulo: "Control", texto: "Seguimos su desarrollo hasta que salen los dientes definitivos." },
    ],
    ventajas: [
      "Corrige el problema en su origen, aprovechando el crecimiento.",
      "Puede acortar o evitar ortodoncia en la adolescencia.",
      "Mejora la función: masticación, respiración y habla.",
      "Ayuda a la autoestima del niño.",
    ],
    duracion: "Normalmente entre 6 y 12 meses por fase.",
    faqs: [
      { p: "¿A qué edad debe ir mi hijo a la ortodoncista?", r: "Recomendamos una primera revisión hacia los 6–7 años, aunque no veas ningún problema." },
      { p: "¿Tendrá que llevar brackets después?", r: "Depende del caso. A veces la fase infantil es suficiente y otras simplifica mucho el tratamiento posterior." },
      { p: "¿Los aparatos son molestos?", r: "Son aparatos pensados para niños: los primeros días requieren adaptación, pero enseguida se acostumbran." },
    ],
  },

  retenedores: {
    intro:
      "La contención es la última fase de toda ortodoncia: mantiene los dientes en la posición lograda mientras el hueso y las encías se adaptan a su nueva ubicación.",
    consiste: [
      "Los dientes tienden a volver a su posición original con el paso del tiempo. Para evitarlo se usa contención fija (un alambre fino adherido por detrás de los dientes delanteros) o removible (placas transparentes hechas a medida).",
      "El tipo de contención se elige según cada caso, y muchas veces se combinan las dos.",
    ],
    indicado: [
      "Todos los pacientes que terminan un tratamiento de ortodoncia.",
      "Pacientes que terminaron la ortodoncia hace años y notan que sus dientes se movieron.",
      "Reposición de contenciones perdidas o rotas.",
    ],
    proceso: [
      { titulo: "Registro", texto: "Escaneo digital al retirar la ortodoncia." },
      { titulo: "Colocación", texto: "Adhesión de la contención fija y/o entrega de la removible." },
      { titulo: "Indicaciones", texto: "Te explicamos cuántas horas usarla y cómo limpiarla." },
      { titulo: "Controles", texto: "Revisiones periódicas para comprobar que todo se mantiene estable." },
    ],
    ventajas: [
      "Protege el resultado de tu ortodoncia.",
      "Contenciones discretas y cómodas.",
      "Hechas a medida a partir de un escaneo digital.",
    ],
    duracion: "La contención se usa de forma prolongada; la removible, normalmente solo de noche.",
    faqs: [
      { p: "¿Cuánto tiempo hay que usar la contención?", r: "La retención es a largo plazo. Al principio se usa más horas y después, normalmente, solo por la noche." },
      { p: "¿Qué pasa si dejo de usarla?", r: "Los dientes pueden moverse de nuevo. Si la dejaste, vení a control antes de que el cambio vaya a más." },
      { p: "¿La contención fija se nota?", r: "No. Va adherida por detrás de los dientes y no se ve al sonreír." },
    ],
  },

  bruxismo: {
    intro:
      "El bruxismo es el hábito de apretar o rechinar los dientes, muchas veces de noche y sin darse cuenta. La placa miorrelajante es el tratamiento de referencia para proteger los dientes y aliviar la sobrecarga muscular y articular.",
    consiste: [
      "La placa miorrelajante (también llamada placa de descanso o férula oclusal) es un dispositivo rígido de acrílico, hecho a medida a partir de un escaneo digital o de impresiones, que cubre todos los dientes de una arcada, habitualmente la superior.",
      "Su superficie se ajusta en el consultorio para que, al cerrar, los dientes contacten de forma simultánea y pareja en ambos lados, con guías que separan los dientes posteriores en los movimientos laterales. Así se reparte la fuerza, se reduce la actividad de los músculos masticatorios (maseteros y temporales) y disminuye la carga sobre la articulación temporomandibular (ATM).",
      "La placa no elimina la causa del bruxismo, que suele estar relacionada con el estrés y el sueño, pero protege el esmalte del desgaste, previene fracturas y alivia las molestias. Cuando hace falta, se complementa con pautas de relajación, fisioterapia o derivación a otros especialistas.",
    ],
    indicado: [
      "Personas que aprietan o rechinan los dientes, de día o de noche.",
      "Dolor o cansancio en la mandíbula, la cara, las sienes o el cuello al despertar.",
      "Desgaste, fisuras o pequeñas fracturas en los dientes.",
      "Ruidos, chasquidos o molestias en la articulación de la mandíbula.",
      "Protección de tratamientos estéticos (carillas, coronas) en pacientes bruxistas.",
    ],
    proceso: [
      { titulo: "Diagnóstico", texto: "Evaluamos dientes, músculos, mordida y articulación." },
      { titulo: "Registro", texto: "Escaneo digital o impresiones para fabricar la placa a medida." },
      { titulo: "Entrega y ajuste", texto: "Ajustamos los contactos de la placa a tu mordida en el consultorio." },
      { titulo: "Controles", texto: "Revisiones para reajustarla y valorar la evolución de los síntomas." },
    ],
    ventajas: [
      "Protege el esmalte del desgaste y previene fracturas.",
      "Relaja la musculatura masticatoria.",
      "Reduce la sobrecarga de la articulación temporomandibular.",
      "Hecha a medida, cómoda para dormir.",
    ],
    duracion: "Se usa de noche mientras persista el bruxismo, con controles periódicos de ajuste.",
    faqs: [
      { p: "¿La placa cura el bruxismo?", r: "No lo elimina, porque su origen suele estar en el estrés o el sueño, pero protege los dientes y reduce mucho las molestias." },
      { p: "¿Sirven las placas blandas de farmacia?", r: "No se recomiendan para el bruxismo: no se ajustan a tu mordida y pueden incluso aumentar el apretamiento. La placa miorrelajante es rígida y hecha a medida." },
      { p: "¿Cuánto dura una placa?", r: "Varios años con buen cuidado. En los controles revisamos su desgaste y la reajustamos." },
    ],
  },
  "revision-diagnostico": {
    intro:
      "Una consulta completa es el punto de partida de cualquier tratamiento. Detectar a tiempo una caries o un problema de encías permite resolverlo de forma más sencilla, rápida y económica.",
    consiste: [
      "Exploramos dientes, encías, mordida, articulación y tejidos de la boca. Si es necesario, realizamos radiografías para ver lo que no se aprecia a simple vista.",
      "Después te explicamos con calma lo que hemos visto y, si hace falta algún tratamiento, te entregamos un plan con las opciones y su presupuesto por escrito.",
    ],
    indicado: [
      "Revisión anual de toda la familia.",
      "Pacientes que llevan tiempo sin ir al dentista.",
      "Molestias, sensibilidad o sangrado de encías.",
      "Antes de empezar cualquier tratamiento.",
    ],
    proceso: [
      { titulo: "Entrevista", texto: "Hablamos de tu salud, tus hábitos y lo que te preocupa." },
      { titulo: "Exploración", texto: "Revisión completa de la boca y, si procede, radiografías." },
      { titulo: "Diagnóstico", texto: "Te explicamos los hallazgos de forma clara." },
      { titulo: "Plan", texto: "Propuesta de tratamiento y presupuesto, sin compromiso." },
    ],
    ventajas: [
      "Prevención: lo pequeño no llega a ser grande.",
      "Tratamientos más sencillos y económicos.",
      "Información clara para decidir con tranquilidad.",
      "Un plan a medida de tus necesidades.",
    ],
    duracion: "Una visita de unos 30–45 minutos.",
    faqs: [
      { p: "¿Cada cuánto debo hacer una revisión?", r: "Lo habitual es una vez al año, aunque en algunos casos recomendamos cada seis meses." },
      { p: "¿Las radiografías son seguras?", r: "Sí. Las radiografías digitales usan dosis de radiación muy bajas y solo las hacemos cuando aportan información." },
      { p: "¿Tengo que hacerme el tratamiento ese mismo día?", r: "No. Te llevás el plan y el presupuesto para decidir con calma." },
    ],
  },

  "limpieza-dental": {
    intro:
      "La limpieza dental profesional elimina el sarro y las manchas que el cepillado diario no puede quitar. Es una forma muy eficaz de prevenir la caries y los problemas de encías.",
    consiste: [
      "Con ultrasonidos retiramos el sarro acumulado por encima y ligeramente por debajo de la encía. Después pulimos los dientes para eliminar manchas superficiales y dejar una superficie lisa donde la placa se adhiere menos.",
      "Aprovechamos la visita para revisar tu técnica de cepillado y recomendarte los productos más adecuados para vos.",
    ],
    indicado: [
      "Todas las personas, como prevención, una o dos veces al año.",
      "Encías que sangran o están inflamadas.",
      "Manchas por café, té, vino o tabaco.",
      "Pacientes con ortodoncia o prótesis.",
    ],
    proceso: [
      { titulo: "Revisión", texto: "Comprobamos el estado de dientes y encías." },
      { titulo: "Ultrasonidos", texto: "Eliminamos el sarro de forma suave." },
      { titulo: "Pulido", texto: "Retiramos manchas y dejamos los dientes lisos." },
      { titulo: "Consejos", texto: "Pautas de higiene personalizadas para casa." },
    ],
    ventajas: [
      "Previene caries, gingivitis y periodontitis.",
      "Dientes más limpios y luminosos.",
      "Mejora el aliento.",
      "Detecta problemas a tiempo.",
    ],
    duracion: "Una sesión de unos 30–45 minutos.",
    faqs: [
      { p: "¿La limpieza daña el esmalte?", r: "No. Los ultrasonidos retiran el sarro sin dañar el esmalte." },
      { p: "¿Es normal que sangren las encías?", r: "Si están inflamadas pueden sangrar un poco durante la limpieza. Con buena higiene, mejoran en pocos días." },
      { p: "¿Blanquea los dientes?", r: "Elimina manchas superficiales y recupera su color natural, pero no aclara el tono como un blanqueamiento." },
    ],
  },

  empastes: {
    intro:
      "Un arreglo u obturación repara el diente afectado por una caries. Utilizamos resinas del mismo color que tu diente, de modo que el resultado es prácticamente invisible.",
    consiste: [
      "Retiramos con cuidado la parte del diente dañada por la caries y rellenamos el espacio con composite, un material estético que se adhiere al diente y se endurece con una luz especial.",
      "Damos forma a la obturación para que encaje con tu mordida y lo pulimos para que quede liso y natural.",
    ],
    indicado: [
      "Caries detectadas en la revisión o en una radiografía.",
      "Dientes con pequeñas fracturas o desgastes.",
      "Recambio de arreglos antiguos deteriorados.",
      "Sensibilidad provocada por una cavidad.",
    ],
    proceso: [
      { titulo: "Anestesia", texto: "Anestesia local para que no notes nada." },
      { titulo: "Limpieza", texto: "Eliminamos la caries y preparamos el diente." },
      { titulo: "Obturación", texto: "Colocamos el composite por capas." },
      { titulo: "Ajuste", texto: "Comprobamos la mordida y pulimos." },
    ],
    ventajas: [
      "Detiene el avance de la caries.",
      "Material del color del diente.",
      "Conserva al máximo el diente sano.",
      "Tratamiento rápido, normalmente en una sesión.",
    ],
    duracion: "Una sesión de 30–60 minutos.",
    faqs: [
      { p: "¿Duele?", r: "No. Usamos anestesia local y el tratamiento es cómodo." },
      { p: "¿Puedo comer después?", r: "Sí, en cuanto se pase el efecto de la anestesia, para evitar morderte sin darte cuenta." },
      { p: "¿Cuánto dura un arreglo?", r: "Muchos años si mantenés una buena higiene y venís a tus controles." },
    ],
  },

  endodoncia: {
    intro:
      "La endodoncia permite salvar un diente cuando el nervio está inflamado o infectado. Elimina el dolor y conserva tu diente natural en lugar de tener que extraerlo.",
    consiste: [
      "Accedemos al interior del diente, retiramos el tejido nervioso dañado, limpiamos y desinfectamos los conductos de la raíz y los sellamos con un material biocompatible.",
      "Después reconstruimos el diente. En muchos casos se recomienda una corona para protegerlo, ya que un diente endodonciado es más frágil.",
    ],
    indicado: [
      "Dolor intenso o que aparece espontáneamente, sobre todo de noche.",
      "Sensibilidad prolongada al frío o al calor.",
      "Caries muy profundas que llegan al nervio.",
      "Infecciones o flemones.",
    ],
    proceso: [
      { titulo: "Diagnóstico", texto: "Pruebas y radiografía para confirmar el estado del nervio." },
      { titulo: "Anestesia", texto: "Trabajamos con el diente completamente dormido." },
      { titulo: "Tratamiento", texto: "Limpieza, desinfección y sellado de los conductos." },
      { titulo: "Reconstrucción", texto: "Restauramos el diente para devolverle su función." },
    ],
    ventajas: [
      "Elimina el dolor y la infección.",
      "Conserva el diente natural.",
      "Evita la extracción del diente.",
    ],
    duracion: "Una o dos sesiones, según el diente.",
    faqs: [
      { p: "¿La endodoncia duele?", r: "Con anestesia local el tratamiento es muy llevadero. Después puede haber una ligera molestia unos días, que se controla con analgésicos." },
      { p: "¿El diente queda muerto?", r: "Queda sin nervio, pero sigue sano y funcional gracias a los tejidos que lo rodean." },
      { p: "¿Necesito una corona después?", r: "En muelas suele recomendarse para evitar fracturas. Te lo indicaremos en cada caso." },
    ],
  },

  periodoncia: {
    intro:
      "La periodoncia trata las enfermedades de las encías y del hueso que sujeta los dientes. Si las encías sangran, hay que actuar: es la primera señal de alarma.",
    consiste: [
      "En la gingivitis, la encía está inflamada por la placa bacteriana; con una buena limpieza y los cuidados adecuados es reversible.",
      "Si no se trata puede evolucionar a periodontitis, que destruye el hueso y puede provocar la movilidad y pérdida de los dientes. Su tratamiento principal es el raspado y alisado radicular, una limpieza profunda bajo la encía, seguido de un mantenimiento periódico.",
    ],
    indicado: [
      "Encías que sangran al cepillarse.",
      "Encías inflamadas, enrojecidas o retraídas.",
      "Mal aliento persistente.",
      "Dientes que se mueven o se separan.",
    ],
    proceso: [
      { titulo: "Estudio periodontal", texto: "Medimos la encía alrededor de cada diente y hacemos radiografías." },
      { titulo: "Tratamiento básico", texto: "Raspado y alisado radicular con anestesia local." },
      { titulo: "Reevaluación", texto: "Comprobamos la respuesta de las encías." },
      { titulo: "Mantenimiento", texto: "Limpiezas periódicas para que no vuelva a avanzar." },
    ],
    ventajas: [
      "Detiene la enfermedad y evita la pérdida de dientes.",
      "Encías sanas que no sangran.",
      "Mejora el aliento.",
      "Beneficia también a tu salud general.",
    ],
    duracion: "Habitualmente entre 2 y 4 sesiones, más mantenimientos periódicos.",
    faqs: [
      { p: "¿Es normal que sangren las encías?", r: "No. El sangrado es un signo de inflamación y conviene revisarlo." },
      { p: "¿La periodontitis se cura?", r: "Se puede detener y controlar con tratamiento y mantenimiento regular." },
      { p: "¿Tiene relación con otras enfermedades?", r: "Sí, se ha relacionado con la diabetes y la salud cardiovascular, entre otras." },
    ],
  },

  blanqueamiento: {
    intro:
      "El blanqueamiento dental aclara el color de tus dientes de forma segura y controlada por la doctora. Un resultado luminoso y natural, sin dañar el esmalte.",
    consiste: [
      "Aplicamos un gel blanqueador que actúa sobre los pigmentos del interior del diente y los aclara. Puede hacerse en el consultorio, en casa con cubetas a medida o combinando ambas opciones para un resultado más intenso.",
      "Antes de empezar revisamos tu boca y hacemos una limpieza, ya que el blanqueamiento debe hacerse siempre sobre dientes y encías sanos.",
    ],
    indicado: [
      "Dientes amarillentos u oscurecidos con el paso del tiempo.",
      "Manchas por café, té, vino o tabaco.",
      "Antes de un evento especial.",
      "Adultos con dientes y encías sanos.",
    ],
    proceso: [
      { titulo: "Revisión y limpieza", texto: "Comprobamos que todo está sano y registramos el color inicial." },
      { titulo: "Cubetas", texto: "Si incluye fase en casa, tomamos medidas para las cubetas." },
      { titulo: "Blanqueamiento", texto: "Aplicación del gel en el consultorio y/o en casa." },
      { titulo: "Control", texto: "Comparamos el color y te damos pautas de mantenimiento." },
    ],
    ventajas: [
      "Sonrisa más luminosa en poco tiempo.",
      "Tratamiento seguro y supervisado.",
      "Resultado natural, adaptado a vos.",
      "No es invasivo.",
    ],
    duracion: "Entre una sesión en el consultorio y unas 2–3 semanas en casa.",
    faqs: [
      { p: "¿Daña el esmalte?", r: "No, si se realiza bajo control profesional con los productos adecuados." },
      { p: "¿Da sensibilidad?", r: "Puede aparecer una sensibilidad pasajera durante el tratamiento, que desaparece al terminarlo." },
      { p: "¿Blanquea arreglos y coronas?", r: "No. Solo actúa sobre el diente natural; lo valoramos antes de empezar." },
    ],
  },

  carillas: {
    intro:
      "Las carillas son láminas finas que se adhieren a la cara visible de los dientes para mejorar su forma, color y tamaño. Transforman la sonrisa de manera natural.",
    consiste: [
      "Pueden ser de composite, que se modelan directamente sobre el diente en la consulta, o de porcelana, fabricadas en laboratorio y muy resistentes y estables en color.",
      "Antes de empezar diseñamos la nueva sonrisa y, en muchos casos, podés probarla en boca para ver cómo quedará.",
    ],
    indicado: [
      "Dientes con manchas que no mejoran con blanqueamiento.",
      "Dientes desgastados, pequeños o con forma irregular.",
      "Pequeños espacios entre dientes.",
      "Fracturas leves en los dientes delanteros.",
    ],
    proceso: [
      { titulo: "Diseño", texto: "Estudiamos tu sonrisa y diseñamos el resultado." },
      { titulo: "Prueba", texto: "Prueba estética en boca para validar el diseño." },
      { titulo: "Preparación", texto: "Preparación mínima del diente, si es necesaria." },
      { titulo: "Colocación", texto: "Cementado y ajuste final." },
    ],
    ventajas: [
      "Cambio estético muy notable.",
      "Resultado natural y personalizado.",
      "Materiales resistentes y duraderos.",
      "Tratamiento conservador con el diente.",
    ],
    duracion: "Composite: una sesión. Porcelana: unas 2–3 semanas.",
    faqs: [
      { p: "¿Hay que tallar los dientes?", r: "Depende del caso. A menudo se necesita una preparación mínima o ninguna." },
      { p: "¿Cuánto duran?", r: "Las de porcelana suelen durar muchos años; las de composite requieren algo más de mantenimiento." },
      { p: "¿Se notan?", r: "No. Se diseñan para que parezcan tus propios dientes." },
    ],
  },

  protesis: {
    intro:
      "Las coronas, los puentes y las prótesis devuelven la función y la estética a la boca cuando los dientes están muy dañados o se han perdido.",
    consiste: [
      "Una corona cubre por completo un diente debilitado para protegerlo. Un puente reemplaza uno o varios dientes ausentes apoyándose en los dientes vecinos.",
      "Las prótesis removibles, parciales o completas, son una alternativa cuando faltan varios dientes. Todas se fabrican a medida con materiales estéticos como el zirconio o la cerámica.",
    ],
    indicado: [
      "Dientes muy destruidos o tras una endodoncia.",
      "Pérdida de uno o varios dientes.",
      "Prótesis antiguas desajustadas o poco estéticas.",
      "Dificultad para masticar.",
    ],
    proceso: [
      { titulo: "Estudio", texto: "Valoramos el caso y elegimos la opción más adecuada." },
      { titulo: "Preparación", texto: "Preparamos los dientes de soporte." },
      { titulo: "Registro", texto: "Escaneado o impresiones para el laboratorio." },
      { titulo: "Colocación", texto: "Prueba, ajuste y colocación definitiva." },
    ],
    ventajas: [
      "Recuperas la capacidad de masticar.",
      "Estética natural.",
      "Protege los dientes debilitados.",
      "Soluciones fijas o removibles según el caso.",
    ],
    duracion: "Habitualmente entre 2 y 4 semanas.",
    faqs: [
      { p: "¿Qué material es mejor?", r: "Depende de la zona y del caso. El zirconio y la cerámica ofrecen gran resistencia y estética." },
      { p: "¿Las prótesis removibles se mueven?", r: "Bien ajustadas, deben ser estables. Si una prótesis se mueve, conviene revisarla y reajustarla." },
      { p: "¿Cómo se limpian?", r: "Te enseñaremos a limpiarlas correctamente para mantenerlas en buen estado." },
    ],
  },

  odontopediatria: {
    intro:
      "Cuidamos la boca de los más pequeños desde sus primeros dientes, en un ambiente tranquilo y cercano para que vengan al dentista sin miedo.",
    consiste: [
      "Revisamos su desarrollo dental, aplicamos medidas preventivas como el flúor y los selladores, y tratamos las caries de los dientes de leche cuando es necesario.",
      "También enseñamos a los niños, y a sus familias, a cepillarse bien y a cuidar su alimentación para tener dientes sanos.",
    ],
    indicado: [
      "Primera consulta con el odontopediatra, hacia el primer año de vida.",
      "Controles periódicos durante la infancia.",
      "Caries en dientes de leche.",
      "Golpes o traumatismos en los dientes.",
    ],
    proceso: [
      { titulo: "Adaptación", texto: "Primeras visitas para que se sientan seguros." },
      { titulo: "Revisión", texto: "Exploración adaptada a su edad." },
      { titulo: "Prevención", texto: "Flúor, selladores y consejos de higiene." },
      { titulo: "Tratamiento", texto: "Si es necesario, siempre con calma y paciencia." },
    ],
    ventajas: [
      "Previene caries desde pequeños.",
      "Crea buenos hábitos para toda la vida.",
      "Experiencia positiva con el dentista.",
      "Detecta pronto problemas de crecimiento.",
    ],
    duracion: "Visitas cortas, adaptadas al niño.",
    faqs: [
      { p: "¿Cuándo debe ir mi hijo al dentista por primera vez?", r: "Se recomienda hacia el primer año de vida o al salir los primeros dientes." },
      { p: "¿Hay que tratar las caries de los dientes de leche?", r: "Sí. Pueden causar dolor e infecciones y afectar a los dientes definitivos." },
      { p: "¿Qué son los selladores?", r: "Una capa protectora que se aplica en las muelas para prevenir las caries en sus surcos." },
    ],
  },

  urgencias: {
    intro:
      "Un dolor intenso, un golpe o un diente roto no pueden esperar. Te atendemos lo antes posible para aliviar el dolor y resolver el problema.",
    consiste: [
      "En una urgencia lo primero es controlar el dolor y la infección. Después valoramos la causa y te proponemos el tratamiento definitivo.",
      "Si se trata de un diente fracturado o caído por un golpe, actuar rápido es clave: en algunos casos puede volver a colocarse.",
    ],
    indicado: [
      "Dolor de muelas intenso.",
      "Flemón o hinchazón de la cara.",
      "Dientes rotos o caídos por un golpe.",
      "Rotura de un aparato de ortodoncia o una prótesis.",
    ],
    proceso: [
      { titulo: "Contacto", texto: "Llamanos o escribinos por WhatsApp." },
      { titulo: "Atención", texto: "Te damos turno lo antes posible." },
      { titulo: "Alivio", texto: "Tratamos el dolor y la causa inmediata." },
      { titulo: "Plan", texto: "Te explicamos el tratamiento definitivo." },
    ],
    ventajas: [
      "Atención rápida.",
      "Alivio del dolor desde la primera consulta.",
      "Mayor probabilidad de salvar el diente.",
      "Seguimiento hasta resolver el problema.",
    ],
    duracion: "Atención en el menor tiempo posible.",
    faqs: [
      { p: "¿Qué hago si se me cae un diente por un golpe?", r: "Agarralo por la corona, sin tocar la raíz, guardalo en leche o en saliva y vení inmediatamente." },
      { p: "¿Puedo tomar algo para el dolor?", r: "Podés tomar el analgésico que uses habitualmente. Evitá aplicar calor en la zona." },
      { p: "¿Atienden urgencias fuera de horario?", r: "Consultanos por WhatsApp y te indicamos cómo te podemos atender." },
    ],
  },
};
