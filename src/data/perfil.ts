// Textos personales, ES y EN. Fuente: CV de noviembre 2026 (sin teléfono) y el Sobre mí del sitio anterior.
// Lo marcado "revisar" es una adaptación mínima del CV, no texto nuevo.
import type { Lang } from '../i18n';

export const links = {
  email:    'mamiller862@gmail.com',
  linkedin: 'https://www.linkedin.com/in/manuel-miller/',
  github:   'https://github.com/miller862',
};

// CV, habilidades técnicas
export const tecnologias = [
  'Python', 'R', 'SQL', 'PostgreSQL', 'SciPy', 'statsmodels', 'GeoPandas', 'sf',
  'BeautifulSoup', 'Selenium', 'ggplot2', 'Power BI', 'Looker Studio', 'Git',
];

type Texto = Record<Lang, string>;
type Item = { titulo: Texto; texto: Texto };

export const hero = {
  eyebrow: { es: 'Politólogo · Data Scientist', en: 'Political Scientist · Data Scientist' },
  // revisar: CV, perfil, pasado a primera persona. [antes, rojo, después]
  titular: {
    es: ['Transformo ', 'datos en decisiones', ' para marcas y políticas públicas'],
    en: ['I turn ', 'data into decisions', ' for brands and public policy'],
  },
  bajada: {
    es: 'Trabajo con Python, R y SQL aplicados a investigación cuantitativa, modelado estadístico y geoanálisis.',
    en: 'I work with Python, R and SQL applied to quantitative research, statistical modeling and geospatial analysis.',
  },
  retrato: { src: '/img/manuel-640.jpg', srcset: '/img/manuel-640.jpg 640w, /img/manuel-1000.jpg 1000w', alt: { es: 'Foto de Manuel Miller', en: 'Photo of Manuel Miller' } },
};

// Sobre mí del sitio anterior, textual (con tildes corregidas)
export const manifiesto = {
  titular: {
    es: ['Creo en el aprovechamiento de los datos para el diseño de ', 'políticas públicas', ' que beneficien a la ciudadanía.'],
    en: ['I believe in putting data to work for the design of ', 'public policy', ' that benefits citizens.'],
  },
  parrafos: {
    es: [
      'Soy un científico de datos en la práctica, con título de politólogo en lo formal.',
      'Me desempeño en el sector privado como analista en estrategia para marcas y enseño un poco de programación y estadística en la carrera de Ciencia Política de la Facultad de Ciencias Sociales (UBA).',
    ],
    en: [
      'I am a data scientist in practice and a political scientist by training.',
      'I work in the private sector as a strategy analyst for brands, and I teach a bit of programming and statistics in the Political Science program at the School of Social Sciences (UBA).',
    ],
  },
};

export const sobreMi: Record<Lang, string[]> = {
  es: [
    'Argentino y entrerriano en ese orden.',
    'Soy un científico de datos en la práctica, con título de politólogo en lo formal. Creo en el aprovechamiento de los datos para el diseño de políticas públicas que beneficien a la ciudadanía.',
    'Me desempeño en el sector privado como analista en estrategia para marcas y enseño un poco de programación y estadística en la carrera de Ciencia Política de la Facultad de Ciencias Sociales (UBA).',
    'Diseñé este sitio para compartir las ideas que reflexiono a diario y me gustaría compartir con todos ustedes.',
  ],
  en: [
    'Argentine and Entrerriano, in that order.',
    'I am a data scientist in practice and a political scientist by training. I believe in putting data to work for the design of public policy that benefits citizens.',
    'I work in the private sector as a strategy analyst for brands, and I teach a bit of programming and statistics in the Political Science program at the School of Social Sciences (UBA).',
    'I built this site to share the ideas I turn over each day, and that I would like to share with all of you.',
  ],
};

// revisar: títulos cortos míos; cada texto es una viñeta del CV
export const analisis: Item[] = [
  {
    titulo: { es: 'Opinión pública e investigación de mercado', en: 'Public opinion & market research' },
    texto:  { es: 'Diseño cuestionarios cuantitativos y cualitativos de opinión pública e investigación de mercado.',
              en: 'Design quantitative and qualitative questionnaires for public opinion and market research.' },
  },
  {
    titulo: { es: 'Análisis de encuestas', en: 'Survey analysis' },
    texto:  { es: 'Combino análisis cuantitativo y cualitativo de datos de encuestas para comprender a los clientes, anticipar tendencias de mercado y entregar recomendaciones accionables.',
              en: 'Combine quantitative and qualitative analysis of survey data to understand customers, anticipate market trends and deliver actionable recommendations.' },
  },
  {
    titulo: { es: 'Geoanálisis', en: 'Geospatial analysis' },
    texto:  { es: 'Aplico técnicas de geolocalización para identificar clientes potenciales y optimizar la segmentación de mercado.',
              en: 'Leverage geolocation techniques to identify potential customers and optimize market segmentation.' },
  },
  {
    titulo: { es: 'Social listening', en: 'Social listening' },
    texto:  { es: 'Construí la recolección automatizada de contenido de redes sociales y clasifiqué perfiles y contenidos para identificar narrativas y tendencias.',
              en: 'Built the automated pipeline for collecting social media content and classified profiles and content to identify narratives and trends.' },
  },
  {
    titulo: { es: 'NLP sobre texto', en: 'NLP on text' },
    texto:  { es: 'Apliqué procesamiento de lenguaje natural (NLP) en Python para procesar y analizar grandes volúmenes de cobertura mediática.',
              en: 'Applied natural language processing (NLP) in Python to process and analyze large volumes of media coverage.' },
  },
  {
    titulo: { es: 'Review listening', en: 'Review listening' },
    texto:  { es: 'Creé una herramienta que extrae reseñas de comercios de retail y analiza su correlación con datos de negocio.',
              en: 'Built a tool that extracts reviews from retail stores and analyzes their correlation with business data.' },
  },
];

// revisar: categorías del CV. Cantidad par, o se rompe la alternancia sólido/contorno del marquee.
export const marquee: Record<Lang, string[]> = {
  es: ['Opinión pública', 'Encuestas', 'Geoanálisis', 'Social listening', 'NLP', 'Web scraping', 'Modelado estadístico', 'Visualización'],
  en: ['Public opinion', 'Surveys', 'Geospatial', 'Social listening', 'NLP', 'Web scraping', 'Statistical modeling', 'Visualization'],
};

export const parallax = { src: '/img/retratos/retrato-maquiavelo-800.jpg', alt: { es: 'Retrato en tinta de Nicolás Maquiavelo', en: 'Ink portrait of Niccolò Machiavelli' } };

type Etapa = { rol: Texto; lugar: Texto; fechas: Texto; puntos: Record<Lang, string[]> };

export const experiencia: Etapa[] = [
  {
    rol: { es: 'Sr. Social Data Scientist y Consultor en Estrategia', en: 'Sr. Social Data Scientist & Strategy Consultant' },
    lugar: { es: 'Moiguer Compañía de Negocios', en: 'Moiguer Compañía de Negocios' },
    fechas: { es: 'Mar 2024 – Presente', en: 'Mar 2024 – Present' },
    puntos: {
      es: [
        'Trabajo de forma transversal en Estrategia, Investigación y Comercial dentro del proceso completo de consultoría estratégica para marcas argentinas e internacionales de primer nivel.',
        'Diseño cuestionarios cuantitativos y cualitativos de opinión pública e investigación de mercado.',
        'Combino análisis cuantitativo y cualitativo de datos de encuestas para comprender a los clientes, anticipar tendencias de mercado y entregar recomendaciones accionables.',
        'Aplico técnicas de geolocalización para identificar clientes potenciales y optimizar la segmentación de mercado.',
        'Creé una herramienta de review listening que extrae reseñas de comercios de retail y analiza su correlación con datos de negocio.',
      ],
      en: [
        'Work transversally across Strategy, Research and Commercial areas within the full strategy-consulting process for top-tier Argentine and international brands.',
        'Design quantitative and qualitative questionnaires for public opinion and market research.',
        'Combine quantitative and qualitative analysis of survey data to understand customers, anticipate market trends and deliver actionable recommendations.',
        'Leverage geolocation techniques to identify potential customers and optimize market segmentation.',
        'Built a review listening tool that extracts reviews from retail stores and analyzes their correlation with business data.',
      ],
    },
  },
  {
    rol: { es: 'Coordinador del Equipo Cuantitativo – Proyecto Hub de Narrativas', en: 'Quantitative Team Lead – Narratives Hub Project' },
    lugar: { es: 'Latam Lab (freelance)', en: 'Latam Lab (freelance)' },
    fechas: { es: 'Mar 2026 – Presente', en: 'Mar 2026 – Present' },
    puntos: {
      es: [
        'Coordiné un equipo cuantitativo para el desarrollo de una herramienta de social listening en redes sociales.',
        'Construí la recolección automatizada de contenido de redes sociales.',
        'Clasifiqué perfiles y contenidos y analicé su performance para identificar narrativas y tendencias.',
      ],
      en: [
        'Coordinated a quantitative team building a social listening tool for social media.',
        'Built the automated pipeline for collecting social media content.',
        'Classified profiles and content and analyzed their performance to identify narratives and trends.',
      ],
    },
  },
  {
    rol: { es: 'Líder de Proyecto – Research Cuantitativo', en: 'Project Lead – Quantitative Research' },
    lugar: { es: 'Latam Lab (freelance)', en: 'Latam Lab (freelance)' },
    fechas: { es: 'Mar 2025 – Ago 2025', en: 'Mar 2025 – Aug 2025' },
    puntos: {
      es: [
        'Lideré un proyecto de research cuantitativo orientado a monitorear la presencia y el tono comunicacional de las noticias sobre energía y cambio climático en América Latina, materializado en una plataforma pública de consulta.',
        'Apliqué procesamiento de lenguaje natural (NLP) en Python para procesar y analizar grandes volúmenes de cobertura mediática.',
      ],
      en: [
        'Led a quantitative research project to monitor the presence and communicational tone of energy and climate-change news across Latin America, delivered as a publicly accessible platform.',
        'Applied natural language processing (NLP) in Python to process and analyze large volumes of media coverage.',
      ],
    },
  },
  {
    rol: { es: 'Investigador', en: 'Researcher' },
    lugar: { es: 'Eco House (part-time)', en: 'Eco House (part-time)' },
    fechas: { es: 'Jun 2023 – Dic 2023', en: 'Jun 2023 – Dec 2023' },
    puntos: {
      es: [
        'Hice seguimiento de la actividad legislativa, declaraciones e historial.',
        'Realicé scraping de títulos de proyectos de ley para identificar tendencias.',
        'Aporté el análisis de datos a la iniciativa “Yo Voto Ambiente”, coordinada por Eco House, Alianza por el Clima y ¿Ahora qué?, con apoyo de Amnistía Internacional y Change.org.',
      ],
      en: [
        'Monitored legislative activity, statements and history.',
        'Scraped legislative bill titles to identify trends.',
        'Contributed the data analysis to the “Yo Voto Ambiente” initiative, coordinated by Eco House, Alianza por el Clima and ¿Ahora qué?, with support from Amnesty International and Change.org.',
      ],
    },
  },
  {
    rol: { es: 'Analista de Datos', en: 'Data Analyst' },
    lugar: { es: 'Experiencia Sabia (e-commerce)', en: 'Experiencia Sabia (e-commerce)' },
    fechas: { es: 'Jun 2022 – Dic 2023', en: 'Jun 2022 – Dec 2023' },
    puntos: {
      es: [
        'Extraje, limpié y analicé datos de ventas web, y comuniqué los insights con visualizaciones para entregar requerimientos de producción de forma ágil.',
        'Diagnostiqué la estructura económica de la empresa y entregué recomendaciones, identificando puntos débiles y oportunidades.',
        'Diseñé y puse en marcha un sitio de e-commerce con WordPress/WooCommerce, con posterior migración a Tiendanube.',
      ],
      en: [
        'Extracted, cleaned and analyzed web sales data, and communicated insights through visualizations for timely delivery of production requirements.',
        'Assessed the company’s economic structure and delivered recommendations, identifying weaknesses and opportunities.',
        'Designed and launched an e-commerce site with WordPress/WooCommerce, later migrated to Tiendanube.',
      ],
    },
  },
  {
    rol: { es: 'Inspector Migratorio', en: 'Immigration Inspector' },
    lugar: { es: 'Dirección Nacional de Migraciones', en: 'Dirección Nacional de Migraciones' },
    fechas: { es: 'Mar 2022 – Abr 2023', en: 'Mar 2022 – Apr 2023' },
    puntos: {
      es: [
        'Verifiqué la aptitud migratoria y la documentación de personas que ingresaban y egresaban del territorio nacional, conforme a la Ley 25.871.',
        'Utilicé inglés y portugués a diario con pasajeros, funcionarios y diplomáticos para resolver conflictos en el momento.',
      ],
      en: [
        'Verified immigration eligibility and documentation for travelers entering and leaving Argentina under national immigration law (Law 25.871).',
        'Used English and Portuguese daily with travelers, government officials and diplomats to resolve issues on the spot.',
      ],
    },
  },
  {
    rol: { es: 'Analista de Seguimiento de Proyectos', en: 'Project Monitoring Analyst' },
    lugar: { es: 'Secretaría de Turismo – Federación (Entre Ríos)', en: 'Secretaría de Turismo – Federación, Entre Ríos' },
    fechas: { es: 'Feb 2020 – Dic 2021', en: 'Feb 2020 – Dec 2021' },
    puntos: {
      es: [
        'Hice seguimiento y ejecución de proyectos y controlé cuentas y gastos en eventos de magnitud como la “Fiesta Nacional del Lago”.',
        'Organicé reuniones y diagramé la agenda política.',
        'Diseñé políticas públicas con participación ciudadana.',
      ],
      en: [
        'Monitored and executed projects; managed accounts and expenses for large-scale events such as the “Fiesta Nacional del Lago” (National Lake Festival).',
        'Organized meetings and scheduled political agendas.',
        'Designed public policies with citizen participation.',
      ],
    },
  },
];

export const docencia: Etapa[] = [
  {
    rol: { es: 'Docente – Ciencia de Datos para Politólogos', en: 'Lecturer – Data Science for Political Scientists' },
    lugar: { es: 'Universidad de Buenos Aires, Facultad de Ciencias Sociales', en: 'University of Buenos Aires, Faculty of Social Sciences' },
    fechas: { es: 'Jul 2025 – Presente', en: 'Jul 2025 – Present' },
    puntos: {
      es: [
        'Dicto la materia Ciencia de Datos para Politólogos, donde los estudiantes llevan al siguiente nivel los conocimientos de estadística y programación adquiridos en Metodología para el Análisis de la Opinión Pública.',
        'La cursada se centra en la publicación web de proyectos de ciencia de datos interactivos y escalables.',
      ],
      en: [
        'Teach the Data Science for Political Scientists course, where students take the statistics and programming they acquired in Methodology for Public Opinion Analysis to the next level.',
        'The course centers on publishing interactive, scalable data science projects on the web.',
      ],
    },
  },
  {
    rol: { es: 'Docente – Metodología para el Análisis de la Opinión Pública (Cátedra Olego)', en: 'Lecturer – Methodology for Public Opinion Analysis (Olego Chair)' },
    lugar: { es: 'Universidad de Buenos Aires, Facultad de Ciencias Sociales', en: 'University of Buenos Aires, Faculty of Social Sciences' },
    fechas: { es: 'Ene 2024 – Presente', en: 'Jan 2024 – Present' },
    puntos: {
      es: ['Enseño fundamentos de programación en Python y estadística aplicada al análisis político y de opinión pública, para formar politólogos que trabajen sobre evidencia.'],
      en: ['Teach Python programming fundamentals and applied statistics for political and public-opinion analysis, training political scientists to work from evidence.'],
    },
  },
];

type Estudio = { titulo: Texto; lugar: Texto; fechas: Texto };

export const formacion: Estudio[] = [
  { titulo: { es: 'Máster en Generación y Análisis de Información Estadística (tesis en curso, finalización estimada 2027)', en: 'MSc in Statistical Information Generation & Analysis (thesis in progress, expected 2027)' },
    lugar: { es: 'Universidad Nacional de Tres de Febrero (UNTREF)', en: 'National University of Tres de Febrero (UNTREF)' },
    fechas: { es: 'Mar 2024 – Presente', en: 'Mar 2024 – Present' } },
  { titulo: { es: 'Licenciado en Ciencia Política – Diploma de Honor', en: 'BA in Political Science (Licenciatura, 5-year program) – Honors Diploma' },
    lugar: { es: 'Universidad de Buenos Aires (UBA), Facultad de Ciencias Sociales', en: 'University of Buenos Aires (UBA), Faculty of Social Sciences' },
    fechas: { es: 'Mar 2019 – Dic 2023', en: 'Mar 2019 – Dec 2023' } },
  { titulo: { es: 'Diplomatura en Vinculación a la Ciencia de Datos', en: 'Diploma in Applied Data Science' },
    lugar: { es: 'Universidad Nacional Arturo Jauretche (UNAJ)', en: 'National University Arturo Jauretche (UNAJ)' },
    fechas: { es: 'Ago 2023 – Nov 2023', en: 'Aug 2023 – Nov 2023' } },
  { titulo: { es: 'Big Data y Análisis de Datos (Codo a Codo)', en: 'Big Data and Data Analysis (Codo a Codo)' },
    lugar: { es: 'Gobierno de la Ciudad de Buenos Aires (GCBA)', en: 'City of Buenos Aires Government (GCBA)' },
    fechas: { es: 'Mar 2023 – Jul 2023', en: 'Mar 2023 – Jul 2023' } },
  { titulo: { es: 'Diplomatura en Bases de Datos', en: 'Diploma in Database Management' },
    lugar: { es: 'Universidad Tecnológica Nacional (UTN)', en: 'National Technological University (UTN)' },
    fechas: { es: 'Ago 2022 – Jun 2023', en: 'Aug 2022 – Jun 2023' } },
  { titulo: { es: 'Campañas Electorales: Estrategias para su Diseño y Análisis', en: 'Electoral Campaigns: Design and Analysis Strategies' },
    lugar: { es: 'Universidad de Buenos Aires (UBA)', en: 'University of Buenos Aires (UBA)' },
    fechas: { es: 'Sep 2020 – Nov 2020', en: 'Sep 2020 – Nov 2020' } },
];

export const idiomas: Record<Lang, string[]> = {
  es: ['Español: nativo', 'Inglés: C1 – Advanced (FCE Cambridge, Grade A)', 'Portugués: comunicación oral básica para resolución de problemas'],
  en: ['Spanish: native', 'English: C1 – Advanced (Cambridge FCE, Grade A)', 'Portuguese: basic oral communication for problem solving'],
};

export const proyectosTitular: Texto = { es: '{{titular de la sección de proyectos}}', en: '{{works section headline}}' };

// Repo del sitio en GitHub (si se renombra, GitHub redirige los links viejos)
export const repoSitio = { usuario: 'miller862', nombre: 'LA-MAQUINA-DE-SER-FELIZ', rama: 'main' };
