// Textos personales, ES y EN. Fuente: CV de noviembre 2026 (sin teléfono) y el Sobre mí del sitio anterior.
// Lo marcado "revisar" es una adaptación mínima del CV, no texto nuevo.
import type { Lang } from '../i18n';

export const links = {
  email:    'mamiller862@gmail.com',
  linkedin: 'https://www.linkedin.com/in/manuel-miller/',
  github:   'https://github.com/miller862',
};

type Texto = Record<Lang, string>;

// CV, habilidades técnicas. Logos en public/img/herramientas: los .svg de un color van como máscara;
// los stickers de R (sticker: true) se muestran tal cual. Oficiales salvo beautifulsoup (cucharón),
// sql (cilindro) y powerbi (tres barras genéricas: Microsoft no permite usar su ícono acá), dibujados a mano.
// color = el de la marca, solo en hover; sin marca, el rojo del sitio.
type Herramienta = { nombre: string; logo?: string; sticker?: true; color?: string; desc?: Texto };
export const herramientas: { grupo: Texto; items: Herramienta[] }[] = [
  { grupo: { es: 'Python', en: 'Python' }, items: [
    { nombre: 'Python', logo: 'python.svg', color: '#3776AB' },
    // el azul de pandas (#150458) no se ve en tema oscuro: va el magenta de su misma paleta
    { nombre: 'pandas', logo: 'pandas.svg', color: '#E70488', desc: { es: 'Manejo de datos', en: 'Data wrangling' } },
    { nombre: 'SciPy', logo: 'scipy.svg', color: '#8CAAE6', desc: { es: 'Cálculo científico', en: 'Scientific computing' } },
    { nombre: 'scikit-learn', logo: 'scikitlearn.svg', color: '#F7931E', desc: { es: 'Machine learning', en: 'Machine learning' } },
    { nombre: 'statsmodels', logo: 'statsmodels.svg', color: '#3F51B5', desc: { es: 'Modelos estadísticos', en: 'Statistical models' } },
    { nombre: 'GeoPandas', logo: 'geopandas.svg', color: '#139C5A', desc: { es: 'Datos geográficos', en: 'Geospatial data' } },
    { nombre: 'BeautifulSoup', logo: 'beautifulsoup.svg', color: 'var(--accent)', desc: { es: 'Scraping de HTML', en: 'HTML scraping' } },
    { nombre: 'Selenium', logo: 'selenium.svg', color: '#43B02A', desc: { es: 'Scraping de sitios dinámicos', en: 'Scraping dynamic sites' } },
  ] },
  { grupo: { es: 'R', en: 'R' }, items: [
    { nombre: 'R', logo: 'r.svg', color: '#276DC3' },
    { nombre: 'ggplot2', logo: 'ggplot2.svg', sticker: true, desc: { es: 'Gráficos', en: 'Charts' } },
    { nombre: 'sf', logo: 'sf.png', sticker: true, desc: { es: 'Datos geográficos', en: 'Geospatial data' } },
  ] },
  { grupo: { es: 'Bases de datos', en: 'Databases' }, items: [
    { nombre: 'SQL', logo: 'sql.svg', color: 'var(--accent)' },
    { nombre: 'PostgreSQL', logo: 'postgresql.svg', color: '#4169E1', desc: { es: 'Base relacional', en: 'Relational database' } },
  ] },
  { grupo: { es: 'Tableros y flujo', en: 'Dashboards and workflow' }, items: [
    { nombre: 'Power BI', logo: 'powerbi.svg', color: '#F2C811', desc: { es: 'Tableros', en: 'Dashboards' } },
    { nombre: 'Looker Studio', logo: 'looker.svg', color: '#4285F4', desc: { es: 'Tableros', en: 'Dashboards' } },
    { nombre: 'Git', logo: 'git.svg', color: '#F03C2E', desc: { es: 'Control de versiones', en: 'Version control' } },
  ] },
];
export const creditosLogos: Texto = {
  es: 'Los logos son marcas de sus dueños. Logo de Git: Jason Long, CC BY 3.0. Logo de R: The R Foundation, CC BY-SA 4.0.',
  en: 'Logos are trademarks of their owners. Git logo: Jason Long, CC BY 3.0. R logo: The R Foundation, CC BY-SA 4.0.',
};
type Item = { titulo: Texto; texto: Texto };

export const hero = {
  eyebrow: { es: 'Politólogo · Data Scientist', en: 'Political Scientist · Data Scientist' },
  // revisar: CV, perfil, pasado a primera persona. [antes, rojo, después]
  titular: {
    es: ['Transformo ', 'datos en decisiones', ' para marcas y políticas públicas'],
    en: ['I turn ', 'data into decisions', ' for brands and public policy'],
  },
  bajada: {
    es: 'Una mirada analítica producto del mix entre ciencias sociales y métodos cuantitativos.',
    en: 'An analytical eye born from the mix of social sciences and quantitative methods.',
  },
  retrato: { src: '/img/manuel-640.jpg', srcset: '/img/manuel-640.jpg 640w, /img/manuel-1000.jpg 1000w', alt: { es: 'Foto de Manuel Miller', en: 'Photo of Manuel Miller' } },
};

// Textos del autor (2026-12-13), con la ortografía corregida.
export const sobreMi: Record<Lang, string[]> = {
  es: [
    'Soy científico de datos freelance desempeñando proyectos en el sector privado y público. Creo en el aprovechamiento de los datos para el diseño de políticas públicas e iniciativas privadas que beneficien a la ciudadanía.',
    'Enseño Python y estadística en la carrera de Ciencia Política de la Facultad de Ciencias Sociales (UBA).',
    'Diseñé este sitio para compartir proyectos e ideas que reflexiono a diario y me gustaría compartir con todos ustedes.',
  ],
  en: [
    'I am a freelance data scientist working on projects in the private and public sectors. I believe in putting data to work for the design of public policies and private initiatives that benefit citizens.',
    'I teach Python and statistics in the Political Science program at the School of Social Sciences (UBA).',
    'I built this site to share the projects and ideas I turn over each day, and that I would like to share with all of you.',
  ],
};

export const manifiesto = {
  titular: {
    es: ['Me desempeño en el ámbito público y privado aplicando conocimientos de ', 'machine learning y estadística', ' para obtener el mayor provecho de los datos con una mirada analítica y estratégica.'],
    en: ['I work across the public and private sectors, applying ', 'machine learning and statistics', ' to get the most out of data with an analytical and strategic eye.'],
  },
};

// Habilidades de la home: textos elegidos por el autor (2026-12-13); describen cómo trabaja cada área, sin resultados.
export const habilidades: Item[] = [
  {
    titulo: { es: 'Opinión pública', en: 'Public opinion' },
    texto:  { es: 'Mido qué piensa la ciudadanía y por qué: diseño encuestas, combino métodos cuantitativos y cualitativos y traduzco los resultados en recomendaciones.',
              en: 'I measure what citizens think and why: I design surveys, combine quantitative and qualitative methods and turn the results into recommendations.' },
  },
  {
    titulo: { es: 'Investigación de mercado', en: 'Market research' },
    texto:  { es: 'Combino encuestas, datos de negocio y fuentes digitales para comprender a los consumidores, anticipar tendencias y orientar la estrategia de marca.',
              en: 'I combine surveys, business data and digital sources to understand consumers, anticipate trends and guide brand strategy.' },
  },
  {
    titulo: { es: 'Geoanálisis', en: 'Geospatial analysis' },
    texto:  { es: 'Cruzo datos territoriales y de negocio para identificar oportunidades, segmentar mercados, evaluar el potencial de expansión y decidir dónde y cómo actuar.',
              en: 'I combine territorial and business data to spot opportunities, segment markets, assess expansion potential and decide where and how to act.' },
  },
  {
    titulo: { es: 'Social listening', en: 'Social listening' },
    texto:  { es: 'Construyo sistemas que recolectan y clasifican conversación digital, de redes a reseñas de comercios, para detectar narrativas, tendencias y oportunidades.',
              en: 'I build systems that collect and classify online conversation, from social media to store reviews, to detect narratives, trends and opportunities.' },
  },
  {
    titulo: { es: 'Procesamiento de lenguaje natural (PLN)', en: 'Natural language processing (NLP)' },
    texto:  { es: 'Convierto texto no estructurado en datos: clasifico, agrupo y mido el tono de grandes volúmenes de contenido con PLN y modelos de lenguaje.',
              en: 'I turn unstructured text into data: I classify, cluster and measure the tone of large volumes of content with NLP and language models.' },
  },
  {
    titulo: { es: 'Estrategia en campañas políticas', en: 'Political campaign strategy' },
    texto:  { es: 'Elaboro y ejecuto encuestas electorales y análisis sociodemográficos y geolocalizados de ciudades para orientar la estrategia de campaña y sus piezas de comunicación.',
              en: 'I design and run electoral polls and sociodemographic, geolocated analyses of cities to guide campaign strategy and its communication materials.' },
  },
];

// revisar: categorías del CV. Cantidad par, o se rompe la alternancia sólido/contorno del marquee.
export const marquee: Record<Lang, string[]> = {
  es: ['Opinión pública', 'Encuestas', 'Geoanálisis', 'Social listening', 'PLN', 'Web scraping', 'Modelado estadístico', 'Visualización'],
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
  es: ['Español: nativo', 'Inglés: C1 – Advanced (FCE Cambridge, Grade A)'],
  en: ['Spanish: native', 'English: C1 – Advanced (Cambridge FCE, Grade A)'],
};


// Repo del sitio en GitHub (si se renombra, GitHub redirige los links viejos)
export const repoSitio = { usuario: 'miller862', nombre: 'LA-MAQUINA-DE-SER-FELIZ', rama: 'main' };
