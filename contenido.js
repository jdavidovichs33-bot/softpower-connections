/* ============================================================
   LO QUE CAMBIA CON EL TIEMPO: banners, fotos, speakers, correo.
   - Cambia solo lo que está entre comillas.
   - Para agregar algo, copia un bloque { ... }, y pégalo debajo.
   - Las imágenes van en la carpeta img/ (o speakers/).
   ============================================================ */
const CONTENIDO = {

  /* Dirección del servicio que convierte el formulario en un correo.
     PENDIENTE: vacío = el formulario se ve, pero no envía nada. */
  destinoFormulario: '',

  /* Con un banner, la portada queda fija. Con dos o más, avanza sola. */
  segundosPorBanner: 8,
  banners: [
    {
      imagen: 'img/portada-escenario.jpg',
      descripcion: 'Mois Navon y Jennyfer Salvo conversan en un escenario sobre ética e inteligencia artificial',
      titulo: 'Conexiones que transforman',
      texto: 'Un puente entre ética, innovación y negocios globales. Traemos el mundo a América Latina y conectamos dentro de la región.',
      boton: 'Conoce Voces Globales',
      enlace: '#voces-globales',
    },
  ],

  /* Fotos de Consultoría Estratégica. "encuadre" es la parte de la foto que
     no se debe cortar en el celular: '50% 50%' es el centro. */
  fotos: {
    scouting: [
      { imagen: 'img/consultoria/scouting-2.jpg', ancho: 1800, alto: 1013, encuadre: '92% 50%', pie: 'Visita a COSCO Shipping Ports Chancay, en Perú',
        descripcion: 'Grupo sentado en una mesa larga escucha una presentación en la sala de COSCO Shipping Ports Chancay' },
      { imagen: 'img/consultoria/scouting-1.jpg', ancho: 1800, alto: 1013, encuadre: '78% 50%', pie: 'Presentación al equipo visitante',
        descripcion: 'Un expositor de pie habla ante el grupo, con Jennyfer Salvo sentada al fondo' },
      { imagen: 'img/consultoria/scouting-3.jpg', ancho: 1800, alto: 1200, encuadre: '75% 50%', pie: 'Jennyfer Salvo durante la visita',
        descripcion: 'Jennyfer Salvo y otros participantes escuchan alrededor de la mesa' },
    ],
    softLanding: [
      { imagen: 'img/consultoria/soft-landing-1.jpg', ancho: 1800, alto: 1200, encuadre: '62% 50%', pie: 'Jennyfer Salvo con un producto de betterair',
        descripcion: 'Retrato en blanco y negro de Jennyfer Salvo, sonriente, junto a un purificador betterair' },
      { imagen: 'img/consultoria/soft-landing-2.jpg', ancho: 975, alto: 1300, encuadre: '50% 60%', pie: 'Reuniones entre empresas de Turquía y Chile',
        descripcion: 'Cuatro personas revisan catálogos y toman notas en una mesa de reuniones' },
      { imagen: 'img/consultoria/soft-landing-3.jpg', ancho: 975, alto: 1300, encuadre: '50% 50%', pie: 'Encuentro comercial Turquía y Chile',
        descripcion: 'Jennyfer Salvo y tres participantes posan ante un panel con las banderas de Turquía y Chile' },
    ],
  },

  temas: ['Ciencia y salud', 'Tecnología e IA', 'Liderazgo y sociedad'],

  /* Biografías resumidas del portafolio Voces Globales, noviembre 2026. */
  speakers: [
    { id: 'noam-shomron', nombre: 'Prof. Noam Shomron', tema: 'Ciencia y salud',
      lema: 'Ciencia que transforma la salud',
      bio: 'Dirige el Equipo de Genómica Funcional y el Laboratorio de Innovación en Medicina Digital de la Universidad de Tel Aviv. Formado en el MIT y doctor en genética, suma más de 200 publicaciones científicas y ha cofundado empresas como Variantyx e IdentifAI.',
      charlas: ['Medicina personalizada con IA', 'Genómica avanzada y prevención de enfermedades', 'Innovaciones en salud digital y biotecnología'] },
    { id: 'jennyfer-salvo', nombre: 'Jennyfer Salvo', tema: 'Liderazgo y sociedad',
      lema: 'Periodismo, liderazgo global e inteligencia intercultural',
      bio: 'Periodista, fundadora y CEO de SoftPower Connections. Su experiencia en diplomacia pública, marketing internacional y comunicación estratégica la ha consolidado como una voz referente en liderazgo, innovación y relaciones interculturales.',
      charlas: ['Liderazgo en la era de la IA', 'Confianza como motor del desarrollo', 'Imagen país y soft power', 'Narrativa pública: comunicación para liderar'] },
    { id: 'ori-shachar', nombre: 'Ori Shachar', tema: 'Tecnología e IA',
      lema: 'IA aplicada, de la idea al impacto',
      bio: 'Más de 20 años de experiencia. Inició en Mobileye, fundó la división de IA de Seetree y fue CEO de OMEC. Hoy dirige Autom8Labs, estudio de IA generativa para múltiples industrias.',
      charlas: ['IA aplicada a los negocios', 'Desafíos de implementar IA en retail, seguros y finanzas', 'Impacto de la IA en equipos de desarrollo de software'] },
    { id: 'itay-talgam', nombre: 'Itay Talgam', tema: 'Liderazgo y sociedad',
      lema: 'Liderar como una orquesta',
      bio: 'Director de orquesta y discípulo de Leonard Bernstein. Usa la dirección orquestal como metáfora para mostrar que liderar es crear un entorno donde cada persona aporta lo mejor de sí.',
      charlas: ['Inspirar equipos desde el liderazgo no autoritario', 'Colaboración y autonomía en alto rendimiento', 'Comunicación no verbal como herramienta de gestión'] },
    { id: 'jacob-mendel', nombre: 'Dr. Jacob Mendel', tema: 'Tecnología e IA',
      lema: 'El arquitecto de la seguridad digital',
      bio: 'Co-CTO de Parfin. Fue jefe de Investigación Aplicada en JPMorgan y gerente general del Centro de Excelencia en Ciberseguridad de Intel. Cuenta con 23 patentes en ciberseguridad, blockchain y machine learning.',
      charlas: ['Ciberseguridad y amenazas emergentes', 'Criptografía poscuántica y privacidad', 'IA, blockchain y seguridad digital', 'Resiliencia y continuidad operacional'] },
    { id: 'rajeli-gabel', nombre: 'Dra. Rajeli Gabel Shemueli', tema: 'Liderazgo y sociedad',
      lema: 'Liderazgo con ciencia y propósito',
      bio: 'Experta en neuroliderazgo, inteligencia emocional y gestión de personas, con más de 25 años de experiencia. Es Ph.D. por ESADE y máster en Comportamiento Organizacional por la Universidad de Tel Aviv.',
      charlas: ['El líder emocionalmente inteligente', 'Neuroliderazgo y toma de decisiones', 'Engagement, seguridad psicológica y bienestar', 'Feedback y feedforward'] },
    { id: 'roe-ozeri', nombre: 'Prof. Roe Ozeri', tema: 'Tecnología e IA',
      lema: 'La frontera cuántica que potencia la IA',
      bio: 'Físico experimental y cofundador científico de Quantum Art. Profesor titular y ex vicepresidente del Instituto Weizmann de Ciencias, dirige el Instituto Cuántico Moross.',
      charlas: ['El futuro del cómputo y la IA', 'Aplicaciones industriales de la computación cuántica', 'De la ciencia al ecosistema'] },
    { id: 'ismael-palacios', nombre: 'Dr. Ismael Palacios', tema: 'Ciencia y salud',
      lema: 'Ciencia de la microbiota para la vida',
      bio: 'Doctor en Neurociencias por la Pontificia Universidad Católica de Chile y pionero en el estudio del eje intestino-cerebro. Fundador de Eternal Company y autor del libro “Tu microbiota importa”.',
      charlas: ['Microbiota y salud mental, metabólica y gastrointestinal', 'Conexión intestino-cerebro', 'Medicina personalizada basada en microbioma'] },
    { id: 'beatriz-rave', nombre: 'Beatriz Rave', tema: 'Liderazgo y sociedad',
      lema: 'Ciudades con alma, ciudadanos con futuro',
      bio: 'Arquitecta y decana de la Escuela de Arquitectura y Diseño de la UPB. Desde la Empresa de Vivienda de Antioquia lideró proyectos que permitieron construir casi 45.000 soluciones de vivienda y 80 parques educativos.',
      charlas: ['Arquitectura y diseño con propósito social', 'Políticas públicas de vivienda e infraestructura', 'Ciudades del futuro y bienestar comunitario'] },
    { id: 'diego-macadar', nombre: 'Diego Macadar', tema: 'Tecnología e IA',
      lema: 'Infraestructura masiva para la era del big data y la IA',
      bio: 'Head de Splunk en Polonia y director senior de Ingeniería en EE. UU. Antes dirigió bases de datos de alta escala en Meta y lideró la creación de nuevos servicios en AWS.',
      charlas: ['Infraestructura para IA', 'Procesamiento de big data', 'Equipos de ingeniería', 'De la innovación al producto'] },
    { id: 'asaph-aharoni', nombre: 'Prof. Asaph Aharoni', tema: 'Ciencia y salud',
      lema: 'Pionero global en metabolómica vegetal y bioingeniería',
      bio: 'Director del Departamento de Ciencias de las Plantas y del Medio Ambiente del Instituto Weizmann. Su investigación ha sido pionera en convertir biomasa y residuos orgánicos en compuestos y biomateriales avanzados.',
      charlas: ['Biología sintética y bioeconomía', 'Química verde y sostenibilidad', 'Transferencia tecnológica', 'Innovación agrícola y metabolómica'] },
    { id: 'claudio-kohn', nombre: 'Claudio Kohn', tema: 'Liderazgo y sociedad',
      lema: 'El estratega del agua en la infraestructura del futuro',
      bio: 'Especialista global en gestión integral del agua. Nacido en Chile, formado en Israel y radicado en Australia, combina ingeniería, gemelos digitales y modelos predictivos para reutilizar aguas complejas.',
      charlas: ['Agua en minería e industria', 'Transformación digital y machine learning', 'Gestión regulatoria y escasez'] },
    { id: 'roey-tzezana', nombre: 'Dr. Roey Tzezana', tema: 'Tecnología e IA',
      lema: 'El guía del futuro',
      bio: 'Científico, futurista y autor de “La guía para el futuro”. Doctor en Nanotecnología del Technion, traduce las tecnologías emergentes en oportunidades para hoy.',
      charlas: ['Tecnologías emergentes y disruptivas', 'El futuro de la sociedad, el trabajo y la economía', 'Análisis de impacto y estrategia tecnológica'] },
    { id: 'noha-khatib', nombre: 'Noha Khatib', tema: 'Liderazgo y sociedad',
      lema: 'Puentes que transforman comunidades',
      bio: 'Educadora y líder en diálogo intercultural. Fundó y dirigió escuelas bilingües en Israel y hoy lidera el Centro de Educación Humanista del Museo de los Combatientes del Gueto.',
      charlas: ['Educación bilingüe y ciudadanía compartida', 'Liderazgo juvenil y femenino', 'Diálogo intercultural en contextos de conflicto'] },
    { id: 'eric-martinez', nombre: 'Eric Martinez Gurrea', tema: 'Tecnología e IA',
      lema: 'El arquitecto del cómputo sostenible',
      bio: 'Fundador y CEO de InnoFabrics, con 14 años en ingeniería mecánica y térmica. Ha participado en el diseño térmico de 1,52 GW refrigerados por líquido para centros de datos.',
      charlas: ['Refrigeración líquida', 'Disipación en seco y ahorro de agua', 'Reutilización del calor', 'Métricas y regulación'] },
    { id: 'daniel-leipnitz', nombre: 'Daniel Leipnitz', tema: 'Liderazgo y sociedad',
      lema: 'El arquitecto de ecosistemas que transforman',
      bio: 'Emprendedor e inversor brasileño. Como presidente de ACATE la convirtió en la mayor asociación tecnológica de Brasil. Es coautor de “A Ponte para a Inovação”.',
      charlas: ['Construcción de ecosistemas de innovación', 'Estrategia y cultura para la innovación', 'Internacionalización de empresas y startups'] },
  ],
};
