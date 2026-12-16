'use strict';
/* Contenidos en español. Cada página tiene una «key» común con su versión en inglés (hreflang). */

const ui = {
  lang: 'es',
  locale: 'es_ES',
  skip: 'Saltar al contenido',
  menu: 'Menú',
  close: 'Cerrar',
  nav: [
    { key: 'hotel', label: 'Gestión hotelera' },
    { key: 'apartments', label: 'Apartamentos' },
    { key: 'consulting', label: 'Consultoría' },
    { key: 'reports', label: 'Informes' },
    { key: 'about', label: 'Nosotros' },
    { key: 'resources', label: 'Recursos' }
  ],
  ctaNav: 'Contacto',
  ctaPrimary: 'Solicitar propuesta',
  ctaSecondary: 'Ver servicios',
  readMore: 'Saber más',
  readArticle: 'Leer artículo',
  allArticles: 'Todos los recursos',
  includes: 'Qué incluye',
  forWhom: 'Para quién',
  howWeWork: 'Cómo trabajamos',
  faqTitle: 'Preguntas frecuentes',
  breadcrumbHome: 'Inicio',
  footerServices: 'Servicios',
  footerCompany: 'Empresa',
  footerContact: 'Contacto',
  footerLegal: 'Legal',
  footerText: 'Gestión hotelera, apartamentos turísticos y consultoría para empresas del sector turístico en Sevilla.',
  rights: 'Todos los derechos reservados.',
  legalLinks: [
    { key: 'legal', label: 'Aviso legal' },
    { key: 'privacy', label: 'Privacidad' },
    { key: 'cookies', label: 'Cookies' }
  ],
  langSwitch: { label: 'EN', title: 'English version' },
  cta: {
    eyebrow: 'Primera conversación sin compromiso',
    title: 'Cuéntenos qué quiere conseguir con su establecimiento',
    text: 'En una primera reunión revisamos la situación, los números clave y las oportunidades. Después le enviamos una propuesta concreta.',
    button: 'Solicitar propuesta'
  },
  published: 'Publicado',
  minutes: 'min de lectura',
  form: {
    name: 'Nombre y apellidos',
    email: 'Correo electrónico',
    phone: 'Teléfono (opcional)',
    company: 'Empresa o establecimiento (opcional)',
    type: 'Tipo de alojamiento',
    typeOptions: ['Hotel', 'Hostal', 'Hostel', 'Edificio de apartamentos turísticos', 'Aparthotel', 'Proyecto en desarrollo', 'Otro'],
    service: 'Servicio de interés',
    serviceOptions: ['Gestión integral', 'Gestión de apartamentos turísticos', 'Consultoría', 'Informe o estudio', 'Otro'],
    message: '¿En qué podemos ayudarle?',
    consent: 'He leído la <a href="/politica-privacidad">política de privacidad</a> y acepto que SPOTELIER trate mis datos para responder a mi solicitud.',
    submit: 'Enviar solicitud',
    required: 'Campos obligatorios',
    errors: {
      generic: 'No hemos podido enviar el formulario. Revise los campos marcados o escríbanos por correo.',
      rate: 'Ha enviado varias solicitudes seguidas. Inténtelo de nuevo en unos minutos o escríbanos por correo.'
    }
  },
  notFound: {
    title: 'Página no encontrada',
    text: 'La página que busca no existe o ha cambiado de dirección.',
    button: 'Volver al inicio'
  }
};

const services = [
  {
    key: 'hotel',
    title: 'Gestión hotelera',
    text: 'Explotación integral de hoteles, hostales y hostels: operaciones, revenue, distribución, equipo y calidad.'
  },
  {
    key: 'apartments',
    title: 'Edificios de apartamentos turísticos',
    text: 'Gestión de edificios y carteras de apartamentos con estándares hoteleros, de la puesta en marcha a la liquidación mensual.'
  },
  {
    key: 'consulting',
    title: 'Consultoría hotelera',
    text: 'Asesoramiento a empresas que ya operan y quieren ganar rentabilidad, reposicionarse o crecer.'
  },
  {
    key: 'reports',
    title: 'Informes y estudios',
    text: 'Viabilidad, due diligence, análisis de mercado y reputación online para decidir con datos.'
  }
];

const faqHome = [
  { q: '¿Qué tipo de establecimientos gestiona SPOTELIER?', a: 'Hoteles, hostales, hostels, aparthoteles y edificios completos de apartamentos turísticos en Sevilla capital y provincia. También asesoramos a empresas turísticas que ya operan y a inversores con proyectos nuevos.' },
  { q: '¿Puedo contratar solo la consultoría o un informe?', a: 'Sí. La gestión integral, la consultoría y los informes se contratan por separado. Muchos clientes empiezan por un diagnóstico o un informe y deciden después.' },
  { q: '¿Cómo se calculan los honorarios?', a: 'Depende del servicio. En gestión solemos combinar una parte fija con una variable ligada a resultados, de forma que ganamos cuando el establecimiento gana. Los informes y proyectos de consultoría tienen un presupuesto cerrado.' },
  { q: '¿Trabajan fuera de Sevilla?', a: 'Nuestro foco es Sevilla capital y su provincia. Estudiamos proyectos en el resto de Andalucía cuando el encaje es claro.' }
];

const pages = [
  /* ───────────────────────── INICIO ───────────────────────── */
  {
    key: 'home',
    path: '/',
    title: 'SPOTELIER | Gestión hotelera y consultoría turística en Sevilla',
    description: 'Gestión de hoteles, hostales, hostels y edificios de apartamentos turísticos en Sevilla. Consultoría e informes para empresas hoteleras.',
    hero: 'home',
    eyebrow: 'Hospitality Management & Advisory | Sevilla',
    h1: 'Gestión hotelera y consultoría turística en Sevilla',
    lead: 'Gestionamos hoteles, hostales, hostels y edificios de apartamentos turísticos, y asesoramos a quienes los poseen o los explotan. Con un objetivo medible: que su establecimiento rinda más y mejor.',
    heroFoot: ['Gestión hotelera', 'Apartamentos turísticos', 'Consultoría e informes'],
    blocks: [
      {
        type: 'statement', eyebrow: 'Nuestra forma de trabajar',
        quote: 'Gestionamos cada establecimiento como si fuera nuestro. Porque sabemos lo que es tener uno.',
        text: 'Detrás de SPOTELIER hay años al frente de alojamientos propios y una sólida formación en dirección de empresas y turismo. Esa combinación se traduce en decisiones medidas, comunicación clara con la propiedad y un servicio a la altura del huésped más exigente.',
        link: 'Conocer SPOTELIER', caption: 'Casa de Pilatos, Sevilla'
      },
      { type: 'services', eyebrow: 'Servicios', title: 'Todo lo que necesita su negocio turístico, bajo un mismo criterio' },
      { type: 'types', title: 'Gestionamos', items: ['Hoteles', 'Hostales', 'Hostels', 'Aparthoteles', 'Edificios de apartamentos turísticos'] },
      {
        type: 'why', eyebrow: 'Por qué SPOTELIER', title: 'Experiencia de propietario, método de consultor',
        items: [
          { t: 'Experiencia de propietario', d: 'Llevamos años gestionando nuestros propios establecimientos turísticos. Conocemos el negocio desde dentro, con sus números y sus imprevistos.' },
          { t: 'Datos y método', d: 'Formación académica e investigación aplicada al turismo: cada decisión se apoya en indicadores, no en intuiciones.' },
          { t: 'Transparencia total', d: 'Informe mensual con cuenta de resultados, ADR, ocupación, RevPAR y reputación. Usted ve lo mismo que vemos nosotros.' },
          { t: 'Conocimiento local', d: 'Sevilla, sus barrios, su calendario de eventos, su normativa y sus proveedores. La gestión se hace aquí, no a distancia.' }
        ]
      },
      { type: 'process' },
      { type: 'zones' },
      { type: 'articles' },
      { type: 'faq', items: faqHome },
      { type: 'cta' }
    ]
  },

  /* ───────────────────────── GESTIÓN HOTELERA ───────────────────────── */
  {
    key: 'hotel',
    path: '/gestion-hotelera-sevilla',
    title: 'Gestión de hoteles, hostales y hostels en Sevilla | SPOTELIER',
    description: 'Gestión integral de hoteles, hostales y hostels en Sevilla: revenue management, distribución, operaciones, equipo y calidad. Más rentabilidad.',
    hero: 'service',
    eyebrow: 'Hoteles | Hostales | Hostels',
    h1: 'Gestión hotelera en Sevilla',
    lead: 'Asumimos la explotación de su hotel, hostal u hostel con un compromiso claro: más ingresos, costes bajo control y una reputación que se cuida cada día. Con su marca o con la nuestra.',
    service: { name: 'Gestión hotelera', type: 'Hotel management' },
    blocks: [
      {
        type: 'list', eyebrow: 'Qué incluye', title: 'Una gestión completa, medida cada mes',
        items: [
          { t: 'Revenue management', d: 'Precios dinámicos según demanda, eventos y competencia, con previsiones semanales y control de restricciones.' },
          { t: 'Distribución y venta directa', d: 'OTAs, metabuscadores, agencias y una web propia que convierta. Menos dependencia de comisiones.' },
          { t: 'Operaciones y equipo', d: 'Recepción, pisos, mantenimiento y proveedores con procedimientos claros. Selección y formación del personal.' },
          { t: 'Calidad y reputación online', d: 'Estándares de servicio, auditorías internas y respuesta profesional a cada reseña.' },
          { t: 'Cumplimiento normativo', d: 'Registro de viajeros, inscripción y clasificación turística, inspecciones, prevención y protección de datos.' },
          { t: 'Informe mensual', d: 'Cuenta de resultados, ADR, ocupación, RevPAR, GOP y reputación, con las acciones del mes siguiente.' }
        ]
      },
      {
        type: 'models', eyebrow: 'Fórmulas de colaboración', title: 'Elegimos juntos el modelo que encaja con su activo',
        items: [
          { t: 'Contrato de gestión', d: 'Usted conserva la propiedad y la explotación; nosotros la dirigimos a cambio de unos honorarios fijos y variables.' },
          { t: 'Arrendamiento', d: 'Para propietarios que prefieren una renta. Estudiamos la viabilidad del activo antes de proponerla.' },
          { t: 'Gestión parcial', d: 'Solo revenue y distribución, o solo operaciones. Para hoteles con equipo propio que necesitan reforzar un área.' }
        ]
      },
      { type: 'process' },
      {
        type: 'faq', items: [
          { q: '¿Puedo mantener la marca de mi hotel?', a: 'Sí. En la mayoría de los casos el establecimiento conserva su nombre y su identidad. Nosotros aportamos la gestión, los procesos y la tecnología.' },
          { q: '¿Gestionan hostales y hostels, o solo hoteles?', a: 'Gestionamos los tres. Cada formato tiene su propio modelo de ingresos (habitación, cama, estancias largas, grupos) y lo trabajamos de forma específica.' },
          { q: '¿Cuánto cuesta la gestión de un hotel?', a: 'Lo habitual es una parte fija mensual y una variable sobre resultados. La cifra depende del tamaño, el estado del establecimiento y el alcance, y la concretamos tras un diagnóstico inicial.' },
          { q: '¿Qué pasa con el personal actual?', a: 'Partimos del equipo existente. Analizamos la organización y proponemos cambios solo cuando mejoran el servicio o la eficiencia.' },
          { q: '¿Cuánto tarda en notarse el cambio?', a: 'Las mejoras de precio y distribución se ven en las primeras semanas. Los resultados de operaciones y reputación suelen consolidarse en tres a seis meses.' }
        ]
      },
      { type: 'cta' }
    ]
  },

  /* ───────────────────────── APARTAMENTOS ───────────────────────── */
  {
    key: 'apartments',
    path: '/gestion-apartamentos-turisticos-sevilla',
    title: 'Gestión de apartamentos turísticos en Sevilla | SPOTELIER',
    description: 'Gestión de edificios de apartamentos turísticos en Sevilla con estándares hoteleros: puesta en marcha, venta, limpieza, huéspedes y liquidación mensual.',
    hero: 'service',
    eyebrow: 'Edificios y carteras de apartamentos',
    h1: 'Gestión de edificios de apartamentos turísticos en Sevilla',
    lead: 'Gestionamos edificios completos y carteras de apartamentos turísticos como un hotel: más ocupación, mejor precio medio y un inmueble cuidado. Usted recibe cada mes un informe y su liquidación.',
    service: { name: 'Gestión de apartamentos turísticos', type: 'Serviced apartment management' },
    blocks: [
      {
        type: 'list', eyebrow: 'Qué incluye', title: 'De la puesta en marcha a la liquidación mensual',
        items: [
          { t: 'Puesta en marcha', d: 'Revisión de la viabilidad urbanística y turística, inscripción en el Registro de Turismo de Andalucía, equipamiento y reportaje fotográfico.' },
          { t: 'Comercialización multicanal', d: 'Airbnb, Booking.com, agencias y venta directa, con precios dinámicos por tipología y temporada.' },
          { t: 'Atención al huésped', d: 'Comunicación antes, durante y después de la estancia, check-in sin llaves y asistencia para incidencias.' },
          { t: 'Limpieza y mantenimiento', d: 'Limpieza con control de calidad, lencería de calidad hotelera y mantenimiento preventivo del edificio.' },
          { t: 'Cumplimiento y registro', d: 'Comunicación de viajeros, hojas de reclamaciones, seguros y la documentación que exige la normativa vigente.' },
          { t: 'Liquidación transparente', d: 'Informe mensual por unidad con reservas, ingresos, gastos y comisiones, y acceso a los datos.' }
        ]
      },
      {
        type: 'models', eyebrow: 'Para quién', title: 'Propietarios e inversores con visión de largo plazo',
        items: [
          { t: 'Propietarios de edificios', d: 'Edificios completos en el centro de Sevilla que quieren una explotación profesional sin implicarse en el día a día.' },
          { t: 'Inversores y family offices', d: 'Carteras de varias unidades que necesitan un operador con informes de nivel institucional.' },
          { t: 'Promotores y rehabilitaciones', d: 'Proyectos que se reconvierten a uso turístico y necesitan acompañamiento desde el diseño hasta la apertura.' }
        ]
      },
      { type: 'process' },
      {
        type: 'faq', items: [
          { q: '¿Qué licencia necesito para explotar apartamentos turísticos en Sevilla?', a: 'En Andalucía, los apartamentos turísticos deben inscribirse en el Registro de Turismo de Andalucía y cumplir los requisitos de su categoría. Además, la normativa urbanística municipal puede limitar nuevos usos turísticos en determinadas zonas. Lo verificamos antes de cualquier inversión.' },
          { q: '¿Gestionan apartamentos sueltos?', a: 'Nuestro foco son edificios completos y carteras de varias unidades, donde un modelo hotelero aporta más valor. Valoramos los casos individuales según su ubicación y características.' },
          { q: '¿Trabajan también con estancias de media duración?', a: 'Sí. Combinamos estancias cortas y de media duración (profesionales, estudiantes de posgrado, traslados) para estabilizar la ocupación fuera de temporada alta.' },
          { q: '¿Cómo y cuándo cobro?', a: 'Cada mes recibe una liquidación con el detalle de reservas, ingresos, gastos y nuestros honorarios, y la transferencia correspondiente.' }
        ]
      },
      { type: 'cta' }
    ]
  },

  /* ───────────────────────── CONSULTORÍA ───────────────────────── */
  {
    key: 'consulting',
    path: '/consultoria-hotelera-sevilla',
    title: 'Consultoría hotelera y turística en Sevilla | SPOTELIER',
    description: 'Consultoría para hoteles y empresas turísticas en Sevilla: rentabilidad, revenue management, reposicionamiento, procesos, digitalización e IA aplicada.',
    hero: 'service',
    eyebrow: 'Asesoramiento para empresas que ya operan',
    h1: 'Consultoría hotelera y turística en Sevilla',
    lead: 'Asesoramos a hoteles, hostales, hostels y gestores de apartamentos que quieren ganar rentabilidad, reposicionarse o crecer. Con datos, criterio y un plan que se puede ejecutar.',
    service: { name: 'Consultoría hotelera', type: 'Hospitality consulting' },
    blocks: [
      {
        type: 'list', eyebrow: 'Áreas de trabajo', title: 'Consultoría que termina en resultados, no en un documento',
        items: [
          { t: 'Diagnóstico de rentabilidad', d: 'Análisis de la cuenta de resultados, los indicadores y la estructura de costes para localizar dónde se pierde margen.' },
          { t: 'Revenue y distribución', d: 'Estrategia de precios, segmentación, mix de canales y política comercial, con objetivos y seguimiento.' },
          { t: 'Reposicionamiento', d: 'Concepto, producto, segmento y marca para competir mejor o subir de categoría.' },
          { t: 'Organización y procesos', d: 'Dimensionamiento del equipo, procedimientos operativos y elección de tecnología: PMS, channel manager y CRM.' },
          { t: 'Digitalización e IA aplicada', d: 'Automatización de tareas, atención al cliente, análisis de reseñas y cuadros de mando que ahorran horas cada semana.' },
          { t: 'Acompañamiento en la implantación', d: 'Nos quedamos para ponerlo en marcha con su equipo y medir el impacto.' }
        ]
      },
      {
        type: 'models', eyebrow: 'Formatos', title: 'Tres maneras de trabajar juntos',
        items: [
          { t: 'Diagnóstico', d: 'Dos a cuatro semanas para obtener una visión completa del negocio y un plan de acción priorizado.' },
          { t: 'Proyecto', d: 'Un objetivo concreto (reposicionamiento, revenue, apertura) con alcance, plazo y presupuesto cerrados.' },
          { t: 'Asesoramiento continuo', d: 'Reuniones periódicas con la dirección y revisión mensual de indicadores. Como un director externo a tiempo parcial.' }
        ]
      },
      { type: 'process' },
      {
        type: 'faq', items: [
          { q: '¿Para qué tamaño de empresa es la consultoría?', a: 'Trabajamos sobre todo con hoteles independientes, pequeñas cadenas, hostales, hostels y gestores de apartamentos, donde una buena decisión se nota enseguida en la cuenta de resultados.' },
          { q: '¿En qué se diferencia de una consultora generalista?', a: 'Combinamos experiencia gestionando establecimientos propios con método analítico. Proponemos lo que sabemos ejecutar y nos quedamos a implantarlo si el cliente lo desea.' },
          { q: '¿Firman acuerdo de confidencialidad?', a: 'Sí, siempre que se comparte información económica o estratégica.' },
          { q: '¿Pueden ayudar con la tecnología del hotel?', a: 'Sí: elección e implantación de PMS, channel manager, motor de reservas, automatizaciones y herramientas de análisis, sin comisiones de proveedores.' }
        ]
      },
      { type: 'cta' }
    ]
  },

  /* ───────────────────────── INFORMES ───────────────────────── */
  {
    key: 'reports',
    path: '/informes-y-estudios-hoteleros',
    title: 'Informes y estudios hoteleros en Sevilla | SPOTELIER',
    description: 'Estudios de viabilidad, due diligence, análisis de mercado y de reputación online para hoteles, hostels y apartamentos turísticos en Sevilla.',
    hero: 'service',
    eyebrow: 'Decisiones con datos',
    h1: 'Informes y estudios para el sector hotelero',
    lead: 'Elaboramos informes que ayudan a decidir: si un proyecto es viable, cuánto vale una explotación, cómo está el mercado o qué dicen los clientes. Con metodología rigurosa y conclusiones que se entienden.',
    service: { name: 'Informes y estudios hoteleros', type: 'Hospitality market research and feasibility studies' },
    blocks: [
      {
        type: 'list', eyebrow: 'Tipos de informe', title: 'El informe adecuado para cada decisión',
        items: [
          { t: 'Estudio de viabilidad', d: 'Para proyectos de hotel, hostel o apartamentos: demanda, competencia, posicionamiento, inversión, cuenta de resultados previsional y escenarios.' },
          { t: 'Due diligence operativa', d: 'Antes de comprar, arrendar o refinanciar: análisis de la explotación, sus indicadores y sus riesgos.' },
          { t: 'Análisis de mercado y competencia', d: 'Precios, ocupación estimada, oferta y nuevas aperturas en su zona de Sevilla, con un conjunto competitivo bien definido.' },
          { t: 'Reputación online', d: 'Análisis de reseñas y opiniones con técnicas de procesamiento del lenguaje: qué valoran los clientes, qué falla y cómo se compara con la competencia.' },
          { t: 'Cuadros de mando', d: 'Informes periódicos de rendimiento conectados a sus datos, con los indicadores que de verdad importan.' },
          { t: 'Planes de negocio', d: 'Documentación para socios, entidades financieras o convocatorias de ayudas, con supuestos razonados.' }
        ]
      },
      {
        type: 'models', eyebrow: 'Qué recibe', title: 'Entregables claros',
        items: [
          { t: 'Informe ejecutivo', d: 'Las conclusiones y recomendaciones en pocas páginas, para quien decide.' },
          { t: 'Anexo técnico', d: 'Metodología, fuentes y cálculos, para quien necesita verificarlos.' },
          { t: 'Presentación y datos', d: 'Una sesión para comentar el informe y los datos en formato reutilizable.' }
        ]
      },
      {
        type: 'faq', items: [
          { q: '¿Cuánto tarda un estudio de viabilidad?', a: 'Según el alcance, entre dos y seis semanas desde que disponemos de la información del proyecto.' },
          { q: '¿Qué fuentes utilizan?', a: 'Estadísticas oficiales de ocupación y demanda, datos de mercado de plataformas de distribución, información aportada por el cliente y trabajo de campo propio.' },
          { q: '¿Sirve el informe para presentarlo a un banco o a un inversor?', a: 'Sí. Lo estructuramos para que sea útil ante entidades financieras, socios o la administración.' },
          { q: '¿El informe es confidencial?', a: 'Sí. Firmamos un acuerdo de confidencialidad y el informe es propiedad del cliente.' }
        ]
      },
      { type: 'cta' }
    ]
  },

  /* ───────────────────────── NOSOTROS ───────────────────────── */
  {
    key: 'about',
    path: '/nosotros',
    title: 'Sobre SPOTELIER | Gestión y consultoría hotelera en Sevilla',
    description: 'SPOTELIER une la experiencia de gestionar negocios turísticos propios con el rigor del análisis académico. Gestión y consultoría hotelera en Sevilla.',
    hero: 'simple',
    eyebrow: 'Nosotros',
    h1: 'Experiencia de propietario, método de consultor',
    lead: 'SPOTELIER nace de una larga trayectoria en el sector hotelero y combina dos mundos: la gestión directa de negocios turísticos y la formación e investigación académica en dirección de empresas y turismo.',
    blocks: [
      {
        type: 'prose', html: `
<p>Desde 2010 trabajamos en el sector hotelero gestionando nuestros propios negocios turísticos: alojamientos, agencia de viajes y otros servicios. Sabemos lo que significa cuadrar una cuenta de resultados en temporada baja, cubrir un turno a última hora o responder a una reseña injusta.</p>
<p>A esa experiencia sumamos formación académica y docencia en dirección de operaciones, revenue management y tecnologías aplicadas al turismo. Eso nos da algo poco habitual en la gestión hotelera: método, datos y capacidad para medir lo que funciona.</p>
<p>El nombre lo resume. <em>Spot</em> es el lugar exacto; <em>hôtelier</em>, quien sabe cuidarlo. Trabajamos para que cada establecimiento que gestionamos o asesoramos ocupe el lugar que le corresponde.</p>`
      },
      {
        type: 'why', eyebrow: 'Cómo trabajamos', title: 'Nuestros principios',
        items: [
          { t: 'Rigor', d: 'Cada recomendación se apoya en datos verificables y se mide después.' },
          { t: 'Discreción', d: 'Tratamos la información de nuestros clientes con la máxima confidencialidad.' },
          { t: 'Compromiso con resultados', d: 'Preferimos honorarios ligados al rendimiento: ganamos cuando usted gana.' },
          { t: 'Visión local', d: 'Sevilla es nuestro mercado. Conocemos su demanda, su normativa y su gente.' }
        ]
      },
      { type: 'cta' }
    ]
  },

  /* ───────────────────────── CONTACTO ───────────────────────── */
  {
    key: 'contact',
    path: '/contacto',
    title: 'Contacto | SPOTELIER Gestión hotelera y consultoría en Sevilla',
    description: 'Solicite una propuesta de gestión hotelera, gestión de apartamentos turísticos, consultoría o un informe en Sevilla. Le respondemos en un día laborable.',
    hero: 'simple',
    eyebrow: 'Contacto',
    h1: 'Hablemos de su establecimiento',
    lead: 'Cuéntenos qué tiene y qué quiere conseguir. Le respondemos en un día laborable y, si encaja, le proponemos una primera reunión sin compromiso.',
    blocks: [{ type: 'contact' }]
  },
  {
    key: 'thanks',
    path: '/contacto/gracias',
    noindex: true,
    title: 'Gracias | SPOTELIER',
    description: 'Hemos recibido su solicitud.',
    hero: 'simple',
    eyebrow: 'Solicitud recibida',
    h1: 'Gracias. Hemos recibido su mensaje',
    lead: 'Le responderemos en un día laborable. Si es urgente, puede escribirnos directamente por correo.',
    blocks: [{ type: 'backhome' }]
  },

  /* ───────────────────────── RECURSOS ───────────────────────── */
  {
    key: 'resources',
    path: '/recursos',
    title: 'Recursos sobre gestión hotelera | SPOTELIER',
    description: 'Artículos y guías sobre gestión hotelera, indicadores, revenue management y apartamentos turísticos en Sevilla, escritos por el equipo de SPOTELIER.',
    hero: 'simple',
    eyebrow: 'Recursos',
    h1: 'Guías para propietarios y gestores',
    lead: 'Lo que aprendemos gestionando y asesorando, explicado con claridad.',
    blocks: [{ type: 'articleList' }, { type: 'cta' }]
  },

  /* ───────────────────────── LEGALES ───────────────────────── */
  { key: 'legal', path: '/aviso-legal', title: 'Aviso legal | SPOTELIER', description: 'Aviso legal del sitio web spotelier.es.', hero: 'simple', eyebrow: 'Legal', h1: 'Aviso legal', blocks: [{ type: 'legal', doc: 'legal' }] },
  { key: 'privacy', path: '/politica-privacidad', title: 'Política de privacidad | SPOTELIER', description: 'Cómo trata SPOTELIER los datos personales de quienes contactan a través de spotelier.es.', hero: 'simple', eyebrow: 'Legal', h1: 'Política de privacidad', blocks: [{ type: 'legal', doc: 'privacy' }] },
  { key: 'cookies', path: '/politica-cookies', title: 'Política de cookies | SPOTELIER', description: 'Información sobre el uso de cookies en spotelier.es.', hero: 'simple', eyebrow: 'Legal', h1: 'Política de cookies', blocks: [{ type: 'legal', doc: 'cookies' }] }
];

/* Bloques compartidos */
const shared = {
  process: {
    eyebrow: 'Cómo trabajamos', title: 'Cuatro pasos, sin sorpresas',
    steps: [
      { t: 'Diagnóstico', d: 'Visitamos el establecimiento, revisamos números, contratos y reputación, y detectamos las oportunidades.' },
      { t: 'Propuesta', d: 'Le presentamos un plan con objetivos, alcance, plazos y honorarios. Por escrito y sin letra pequeña.' },
      { t: 'Implantación', d: 'Ponemos en marcha precios, canales, procesos y equipo, con un calendario claro.' },
      { t: 'Seguimiento', d: 'Informe mensual, reunión de resultados y ajustes continuos.' }
    ]
  },
  zones: {
    eyebrow: 'Sevilla', title: 'Gestión local, con presencia en el destino',
    text: 'Trabajamos en toda Sevilla capital y su provincia, con especial experiencia en el casco histórico, donde se concentra la mayor parte de la demanda turística de la ciudad.',
    items: ['Casco Antiguo', 'Santa Cruz', 'El Arenal', 'Alfalfa', 'Alameda de Hércules', 'San Bernardo', 'Triana', 'Los Remedios', 'Nervión', 'Macarena', 'Provincia de Sevilla']
  }
};

module.exports = { ui, services, pages, shared };
