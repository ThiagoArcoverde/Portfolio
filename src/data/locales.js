import { experiences, featuredProjects, technologies } from './portfolio'
import portugueseResume from '../assets/resume/curriculo-thiago-arcoverde-pt-br.pdf'
import englishResume from '../assets/resume/curriculo-thiago-arcoverde-en.pdf'
import spanishResume from '../assets/resume/curriculo-thiago-arcoverde-es.pdf'

const englishTechnologies = [
  { number: '01', title: '.NET', text: 'Robust APIs, scalable services, and backend applications ready to evolve.', category: 'BACKEND' },
  { number: '02', title: 'C#', text: 'Primary language for clear business rules, strong typing, and maintainable code.', category: 'LANGUAGE' },
  { number: '03', title: 'Node.js', text: 'Lightweight services, integrations, and event-driven APIs with JavaScript on the server.', category: 'BACKEND' },
  { number: '04', title: 'React', text: 'Component-based, accessible interfaces connected to product needs.', category: 'FRONTEND' },
  { number: '05', title: 'Azure & AWS', text: 'Cloud, deployment, and infrastructure ready for availability and scale.', category: 'CLOUD' },
  { number: '06', title: 'Kafka', text: 'Asynchronous messaging for communication between services and microservices.', category: 'MESSAGING' },
  { number: '07', title: 'SQL & NoSQL', text: 'Relational modeling, efficient queries, and flexible document-oriented structures.', category: 'DATA' },
  { number: '08', title: 'Docker', text: 'Consistent environments for developing, testing, and shipping with less friction.', category: 'DEVOPS' },
]

const englishExperiences = [
  { number: '01', role: 'Senior Backend Software Engineer', period: 'MAY/2025 - PRESENT', domain: 'AML AND REGULATED FINANCIAL SYSTEMS', description: 'I focus on anti-money laundering (AML), with integrations for foreign exchange, cards and risk flags. I develop APIs, workers, and integrations in .NET and TypeScript, with Kafka, Azure, AWS, and SQL and NoSQL databases. I also set up UAT environments, prepare change requests, and take part in production releases.' },
  { number: '02', role: 'Backend Software Engineer', period: 'AUG/2024 - MAY/2025', domain: 'MICROSERVICES AND MODERNIZATION', description: 'I developed C#/.NET APIs for microservices, with Kafka, Azure, and AWS, and migrated legacy systems to hexagonal architecture. I also built interfaces with Razor and JavaScript and maintained Xamarin apps.' },
  { number: '03', role: 'Full-stack Developer (trainee to mid-level)', period: 'JAN/2023 - AUG/2024', domain: 'PRODUCTS AND MANAGEMENT SYSTEMS', description: 'I led the development of a new billing system and built APIs and business rules in .NET, using DDD. I also built a query runner, reviewed code, and worked on the CI/CD pipeline.' },
]

const englishProjects = [
  {
    ...featuredProjects[0],
    type: 'TEAM PROTOTYPE',
    description: 'University carpooling prototype. I worked on the app and API, including authentication, invitations, profiles, search, and filters.',
    role: 'DEVELOPER · TEAM LEAD / PO',
    links: [
      { label: 'View app', href: 'https://github.com/Unirota/Unirota.APP' },
      { label: 'View API', href: 'https://github.com/Unirota/Unirota.API' },
    ],
  },
  {
    ...featuredProjects[1],
    type: 'BACKEND API',
    description: 'API in development for home automation, organized to evolve with validation, decoupled persistence, and new integrations.',
    role: 'SOLO PROJECT',
    links: [
      { label: 'View API', href: 'https://github.com/ThiagoArcoverde/homevault-api' },
      { label: 'View WEB', href: 'https://github.com/ThiagoArcoverde/homevault-web' },
    ],
  },
]

const spanishTechnologies = [
  { number: '01', title: '.NET', text: 'APIs robustas, servicios escalables y aplicaciones backend listas para evolucionar.', category: 'BACKEND' },
  { number: '02', title: 'C#', text: 'Lenguaje principal para reglas de negocio claras, tipado fuerte y código sostenible.', category: 'LENGUAJE' },
  { number: '03', title: 'Node.js', text: 'Servicios ligeros, integraciones y APIs orientadas a eventos con JavaScript en el servidor.', category: 'BACKEND' },
  { number: '04', title: 'React', text: 'Interfaces basadas en componentes, accesibles y conectadas con las necesidades del producto.', category: 'FRONTEND' },
  { number: '05', title: 'Azure & AWS', text: 'Cloud, despliegue e infraestructura preparados para ofrecer disponibilidad y escala.', category: 'CLOUD' },
  { number: '06', title: 'Kafka', text: 'Mensajería asíncrona para la comunicación entre servicios y microservicios.', category: 'MENSAJERÍA' },
  { number: '07', title: 'SQL & NoSQL', text: 'Modelado relacional, consultas eficientes y estructuras flexibles orientadas a documentos.', category: 'DATOS' },
  { number: '08', title: 'Docker', text: 'Entornos consistentes para desarrollar, probar y publicar con menos fricción.', category: 'DEVOPS' },
]

const spanishExperiences = [
  { number: '01', role: 'Ingeniero de Software Backend Sénior', period: 'MAY/2025 - ACTUALIDAD', domain: 'PLD Y SISTEMAS FINANCIEROS REGULADOS', description: 'Me enfoco en la prevención del lavado de dinero (PLD), con integraciones de cambio de divisas, tarjetas y señalamientos de riesgo. Desarrollo APIs, workers e integraciones en .NET y TypeScript, con Kafka, Azure, AWS y bases de datos SQL y NoSQL. También preparo entornos UAT, elaboro solicitudes de cambio y participo en los despliegues a producción.' },
  { number: '02', role: 'Ingeniero de Software Backend', period: 'AGO/2024 - MAY/2025', domain: 'MICROSERVICIOS Y MODERNIZACIÓN', description: 'Desarrollé APIs en C#/.NET para microservicios, con Kafka, Azure y AWS, y migré sistemas heredados a arquitectura hexagonal. También creé interfaces con Razor y JavaScript y mantuve aplicaciones Xamarin.' },
  { number: '03', role: 'Desarrollador Full-stack (de trainee a semi sénior)', period: 'ENE/2023 - AGO/2024', domain: 'PRODUCTOS Y SISTEMAS DE GESTIÓN', description: 'Lideré el desarrollo de un nuevo sistema de facturación y creé APIs y reglas de negocio en .NET, con DDD. También implementé un query runner, realicé code reviews y trabajé en el flujo de CI/CD.' },
]

const spanishProjects = [
  {
    ...featuredProjects[0],
    type: 'PROTOTIPO EN EQUIPO',
    description: 'Prototipo de viajes compartidos universitarios. Trabajé en la aplicación y la API, con autenticación, invitaciones, perfiles, búsqueda y filtros.',
    role: 'DESARROLLADOR · TEAM LEAD / PO',
    links: [
      { label: 'Ver aplicación', href: 'https://github.com/Unirota/Unirota.APP' },
      { label: 'Ver API', href: 'https://github.com/Unirota/Unirota.API' },
    ],
  },
  {
    ...featuredProjects[1],
    type: 'API BACKEND',
    description: 'API en desarrollo para automatización residencial, organizada para evolucionar con validación, persistencia desacoplada y nuevas integraciones.',
    role: 'PROYECTO INDIVIDUAL',
    links: [
      { label: 'Ver API', href: 'https://github.com/ThiagoArcoverde/homevault-api' },
      { label: 'Ver WEB', href: 'https://github.com/ThiagoArcoverde/homevault-web' },
    ],
  },
]

const portuguese = {
  language: 'pt-BR',
  header: {
    brandLabel: 'Thiago Arcoverde, início',
    talk: 'Vamos conversar',
    themeLight: 'Ativar tema claro',
    themeDark: 'Ativar tema escuro',
    languageLabel: 'Selecionar idioma',
  },
  carousel: {
    ariaLabel: 'Conteúdo do portfólio',
    instruction: 'Use as setas ou a roda do mouse para navegar entre os painéis',
    navigation: 'Navegação do carrossel',
    previous: 'Página anterior',
    next: 'Próxima página',
    panels: ['Principal', 'Experiência', 'Especialidades', 'Projetos', 'Contato'],
  },
  terminal: {
    ariaLabel: 'Resumo técnico',
    status: 'online',
    prompt: 'ready to build',
    location: 'location',
    experience: 'experience',
  },
  hero: {
    greeting: 'Olá, me chamo',
    name: 'Thiago',
    intro: 'Sou engenheiro de software backend sênior, especializado em .NET e C#. Gosto de entender o problema por trás do código e construir soluções simples, confiáveis e preparadas para crescer.',
    note: 'Entre APIs, arquitetura e aprendizado constante, estou sempre tentando deixar o próximo passo mais claro do que o anterior.',
  },
  experience: {
    heading: 'Experiência além',
    accentPrefix: 'do ',
    accent: 'código.',
  },
  expertise: {
    heading: 'Tecnologias que conheço',
    accent: 'e uso.',
    intro: 'Tecnologias que conheço e uso para construir produtos claros, confiáveis e prontos para crescer.',
  },
  projects: {
    heading: 'Alguns dos meus',
    accent: ' projetos.',
    technologyLabel: 'Tecnologias',
    repositories: 'Ver todos no GitHub',
  },
  contact: {
    heading: 'Como me',
    accent: 'encontrar?',
    intro: 'Quer conversar sobre produtos, APIs ou oportunidades? Escolha um caminho e me escreva.',
    linkedinKicker: 'REDE PROFISSIONAL',
    linkedinDescription: 'Perfil profissional',
    githubKicker: 'CÓDIGO ABERTO',
    githubDescription: 'Código e projetos',
    emailKicker: 'CONTATO DIRETO',
    resumeLabel: 'Baixar currículo',
    resumeHref: portugueseResume,
    resumeFileName: 'curriculo-thiago-arcoverde-pt-br.pdf',
  },
  technologies,
  experiences,
  featuredProjects,
}

const english = {
  language: 'en',
  header: {
    brandLabel: 'Thiago Arcoverde, home',
    talk: "Let's talk",
    themeLight: 'Enable light theme',
    themeDark: 'Enable dark theme',
    languageLabel: 'Select language',
  },
  carousel: {
    ariaLabel: 'Portfolio content',
    instruction: 'Use the arrows or mouse wheel to navigate between panels',
    navigation: 'Carousel navigation',
    previous: 'Previous page',
    next: 'Next page',
    panels: ['Home', 'Experience', 'Expertise', 'Projects', 'Contact'],
  },
  terminal: {
    ariaLabel: 'Technical summary',
    status: 'online',
    prompt: 'ready to build',
    location: 'location',
    experience: 'experience',
  },
  hero: {
    greeting: "Hello, I'm",
    name: 'Thiago',
    intro: 'I am a senior backend software engineer focused on .NET and C#. I like understanding the problem behind the code and building simple, reliable solutions ready to grow.',
    note: 'Between APIs, architecture, and continuous learning, I am always trying to make the next step clearer than the last.',
  },
  experience: {
    heading: 'Experience beyond',
    accentPrefix: '',
    accent: 'code.',
  },
  expertise: {
    heading: 'Technologies I know',
    accent: 'and use.',
    intro: 'Technologies I know and use to build clear, reliable products ready to grow.',
  },
  projects: {
    heading: 'Some of my',
    accent: ' projects.',
    technologyLabel: 'Technologies',
    repositories: 'View all on GitHub',
  },
  contact: {
    heading: 'How to',
    accent: 'find me?',
    intro: 'Want to talk about products, APIs, or opportunities? Choose a path and get in touch.',
    linkedinKicker: 'PROFESSIONAL NETWORK',
    linkedinDescription: 'Professional profile',
    githubKicker: 'OPEN SOURCE',
    githubDescription: 'Code and projects',
    emailKicker: 'DIRECT CONTACT',
    resumeLabel: 'Download resume',
    resumeHref: englishResume,
    resumeFileName: 'curriculo-thiago-arcoverde-en.pdf',
  },
  technologies: englishTechnologies,
  experiences: englishExperiences,
  featuredProjects: englishProjects,
}

const spanish = {
  language: 'es',
  header: {
    brandLabel: 'Thiago Arcoverde, inicio',
    talk: 'Hablemos',
    themeLight: 'Activar tema claro',
    themeDark: 'Activar tema oscuro',
    languageLabel: 'Seleccionar idioma',
  },
  carousel: {
    ariaLabel: 'Contenido del portafolio',
    instruction: 'Usa las flechas o la rueda del ratón para navegar entre los paneles',
    navigation: 'Navegación del carrusel',
    previous: 'Página anterior',
    next: 'Página siguiente',
    panels: ['Inicio', 'Experiencia', 'Especialidades', 'Proyectos', 'Contacto'],
  },
  terminal: {
    ariaLabel: 'Resumen técnico',
    status: 'online',
    prompt: 'ready to build',
    location: 'ubicación',
    experience: 'experiencia',
  },
  hero: {
    greeting: 'Hola, soy',
    name: 'Thiago',
    intro: 'Soy ingeniero de software backend sénior, especializado en .NET y C#. Me gusta entender el problema detrás del código y construir soluciones simples, confiables y preparadas para crecer.',
    note: 'Entre APIs, arquitectura y aprendizaje constante, siempre intento que el próximo paso sea más claro que el anterior.',
  },
  experience: {
    heading: 'Experiencia más allá',
    accentPrefix: 'del ',
    accent: 'código.',
  },
  expertise: {
    heading: 'Tecnologías que conozco',
    accent: 'y uso.',
    intro: 'Tecnologías que conozco y uso para construir productos claros, confiables y listos para crecer.',
  },
  projects: {
    heading: 'Algunos de mis',
    accent: ' proyectos.',
    technologyLabel: 'Tecnologías',
    repositories: 'Ver todos en GitHub',
  },
  contact: {
    heading: 'Cómo',
    accent: 'encontrarme?',
    intro: '¿Quieres hablar sobre productos, APIs u oportunidades? Elige un camino y escríbeme.',
    linkedinKicker: 'RED PROFESIONAL',
    linkedinDescription: 'Perfil profesional',
    githubKicker: 'CÓDIGO ABIERTO',
    githubDescription: 'Código y proyectos',
    emailKicker: 'CONTACTO DIRECTO',
    resumeLabel: 'Descargar currículum',
    resumeHref: spanishResume,
    resumeFileName: 'curriculo-thiago-arcoverde-es.pdf',
  },
  technologies: spanishTechnologies,
  experiences: spanishExperiences,
  featuredProjects: spanishProjects,
}

export const locales = { 'pt-BR': portuguese, en: english, es: spanish }

function getLanguageFromUrl() {
  const language = new URLSearchParams(window.location.search).get('lang')?.toLowerCase()

  if (language === 'pt' || language === 'pt-br') return 'pt-BR'
  if (language === 'en' || language === 'es') return language
  return null
}

export function getInitialLanguage() {
  const urlLanguage = getLanguageFromUrl()
  if (urlLanguage) return urlLanguage

  const savedLanguage = window.localStorage.getItem('portfolio-language')
  if (savedLanguage === 'pt-BR' || savedLanguage === 'en' || savedLanguage === 'es') return savedLanguage
  if (window.navigator.language.toLowerCase().startsWith('es')) return 'es'
  return window.navigator.language.toLowerCase().startsWith('en') ? 'en' : 'pt-BR'
}
