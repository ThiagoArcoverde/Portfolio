import { experiences, technologies } from './portfolio'
import { readPreference } from './preferences'
import { buildProjects, englishProjectCopy, portugueseProjectCopy, spanishProjectCopy } from './projects'
import portugueseResume from '../assets/resume/curriculo-thiago-arcoverde-pt-br.pdf'
import englishResume from '../assets/resume/curriculo-thiago-arcoverde-en.pdf'
import spanishResume from '../assets/resume/curriculo-thiago-arcoverde-es.pdf'

const englishTechnologies = [
  { number: '01', title: '.NET', text: 'APIs, workers, and integrations in production, and the base of all three projects on this page.', category: 'BACKEND' },
  { number: '02', title: 'C#', text: 'My main language, from business rules to the BatteryBar interface on Windows.', category: 'LANGUAGE' },
  { number: '03', title: 'Node.js', text: 'Lightweight services, integrations, and event-driven APIs with JavaScript on the server.', category: 'BACKEND' },
  { number: '04', title: 'React', text: 'The Homevault web app and this website.', category: 'FRONTEND' },
  { number: '05', title: 'Azure & AWS', text: 'The cloud behind the systems I work on, from UAT to production releases.', category: 'CLOUD' },
  { number: '06', title: 'Kafka', text: 'Messaging between microservices, in my current and previous jobs.', category: 'MESSAGING' },
  { number: '07', title: 'SQL & NoSQL', text: 'Both models at work, and SQLite in Homevault and Rhythmia.', category: 'DATA' },
  { number: '08', title: 'Docker', text: 'Consistent environments for developing, testing, and shipping with less friction.', category: 'DEVOPS' },
]

const englishExperiences = [
  { number: '01', role: 'Senior Backend Software Engineer', period: 'May/2025 – present', domain: 'AML and regulated financial systems', description: 'I focus on anti-money laundering (AML), with integrations for foreign exchange, cards and risk flags. I develop APIs, workers, and integrations in .NET and TypeScript, with Kafka, Azure, AWS, and SQL and NoSQL databases. I also set up UAT environments, prepare change requests, and take part in production releases.' },
  { number: '02', role: 'Backend Software Engineer', period: 'Aug/2024 – May/2025', domain: 'Microservices and modernization', description: 'I developed C#/.NET APIs for microservices, with Kafka, Azure, and AWS, and migrated legacy systems to hexagonal architecture. I also built interfaces with Razor and JavaScript and maintained Xamarin apps.' },
  { number: '03', role: 'Full‑stack Developer (trainee to mid-level)', period: 'Jan/2023 – Aug/2024', domain: 'Products and management systems', description: 'I led the development of a new billing system and built APIs and business rules in .NET, using DDD. I also built a query runner, reviewed code, and worked on the CI/CD pipeline.' },
]

const spanishTechnologies = [
  { number: '01', title: '.NET', text: 'APIs, workers e integraciones en producción, y la base de los tres proyectos de esta página.', category: 'BACKEND' },
  { number: '02', title: 'C#', text: 'Mi lenguaje principal, de las reglas de negocio a la interfaz de BatteryBar en Windows.', category: 'LENGUAJE' },
  { number: '03', title: 'Node.js', text: 'Servicios ligeros, integraciones y APIs orientadas a eventos con JavaScript en el servidor.', category: 'BACKEND' },
  { number: '04', title: 'React', text: 'El panel web de Homevault y este sitio.', category: 'FRONTEND' },
  { number: '05', title: 'Azure & AWS', text: 'La nube de los sistemas en los que trabajo, de las pruebas al despliegue en producción.', category: 'CLOUD' },
  { number: '06', title: 'Kafka', text: 'Mensajería entre microservicios, en mi trabajo actual y en el anterior.', category: 'MENSAJERÍA' },
  { number: '07', title: 'SQL & NoSQL', text: 'Los dos modelos en el trabajo, y SQLite en Homevault y Rhythmia.', category: 'DATOS' },
  { number: '08', title: 'Docker', text: 'Entornos consistentes para desarrollar, probar y publicar con menos fricción.', category: 'DEVOPS' },
]

const spanishExperiences = [
  { number: '01', role: 'Ingeniero de Software Backend Sénior', period: 'May/2025 – actualidad', domain: 'PLD y sistemas financieros regulados', description: 'Me enfoco en la prevención del lavado de dinero (PLD), con integraciones de cambio de divisas, tarjetas y señalamientos de riesgo. Desarrollo APIs, workers e integraciones en .NET y TypeScript, con Kafka, Azure, AWS y bases de datos SQL y NoSQL. También preparo entornos UAT, elaboro solicitudes de cambio y participo en los despliegues a producción.' },
  { number: '02', role: 'Ingeniero de Software Backend', period: 'Ago/2024 – May/2025', domain: 'Microservicios y modernización', description: 'Desarrollé APIs en C#/.NET para microservicios, con Kafka, Azure y AWS, y migré sistemas heredados a arquitectura hexagonal. También creé interfaces con Razor y JavaScript y mantuve aplicaciones Xamarin.' },
  { number: '03', role: 'Desarrollador Full‑stack (de trainee a semi sénior)', period: 'Ene/2023 – Ago/2024', domain: 'Productos y sistemas de gestión', description: 'Lideré el desarrollo de un nuevo sistema de facturación y creé APIs y reglas de negocio en .NET, con DDD. También implementé un query runner, realicé code reviews y trabajé en el flujo de CI/CD.' },
]

const portuguese = {
  language: 'pt-BR',
  page: {
    title: 'Thiago Arcoverde · Engenheiro de Software',
    description: 'Portfólio de Thiago Arcoverde, engenheiro de software backend sênior. APIs e integrações em .NET para sistemas financeiros regulados.',
  },
  header: {
    brandLabel: 'Thiago Arcoverde, início',
    menu: 'Menu',
    skip: 'Pular para os projetos',
    themeLight: 'Ativar tema claro',
    themeDark: 'Ativar tema escuro',
    languageLabel: 'Selecionar idioma',
    navigationLabel: 'Seções da página',
    navigation: [
      { href: '#projetos', label: 'Projetos' },
      { href: '#experiencia', label: 'Experiência' },
      { href: '#expertise', label: 'Tecnologias' },
      { href: '#contato', label: 'Contato' },
    ],
  },
  story: {
    stages: ['Você paga', 'O sistema confere', 'A loja recebe'],
    amounts: { normal: 'R$ 120', suspicious: 'R$ 9.800' },
    pay: 'Pagar',
    paid: 'Pago',
    checks: {
      normal: ['Quem está pagando', 'Valor de costume', 'Destino conhecido'],
      suspicious: ['Quem está pagando', 'Valor fora do costume', 'Destino desconhecido'],
    },
    actions: { normal: 'Pagamento normal', suspicious: 'Pagamento suspeito' },
    messages: {
      paying: 'Você faz um pagamento.',
      checking: 'O sistema confere cada detalhe antes de liberar.',
      approved: 'Tudo certo: o dinheiro chega à loja.',
      held: 'Algo estranho: o pagamento para e vai para revisão.',
    },
    closing: 'É esse tipo de sistema que eu desenvolvo.',
  },
  hero: {
    greeting: 'Olá, me chamo',
    lead: 'Engenheiro de software backend sênior. APIs e integrações em .NET para sistemas financeiros regulados.',
    intro: 'Gosto de entender o problema por trás do código e construir soluções simples, confiáveis e preparadas para crescer.',
    projectsLabel: 'Ver projetos',
  },
  experience: {
    heading: 'Experiência além',
    accentPrefix: 'do ',
    accent: 'código.',
  },
  expertise: {
    heading: 'Tecnologias que conheço',
    accent: 'e uso.',
    usedIn: 'Uso em',
    work: 'Trabalho',
  },
  projects: {
    heading: 'Alguns dos meus',
    accent: ' projetos.',
    technologyLabel: 'Tecnologias',
    repositories: 'Ver todos no GitHub',
  },
  contact: {
    heading: 'Vamos conversar',
    intro: 'Quer conversar sobre produtos, APIs ou oportunidades? Escolha um caminho e me escreva.',
    resumeLabel: 'Baixar currículo',
    resumeHref: portugueseResume,
    resumeFileName: 'curriculo-thiago-arcoverde-pt-br.pdf',
  },
  technologies,
  experiences,
  featuredProjects: buildProjects(portugueseProjectCopy, 'pt'),
}

const english = {
  language: 'en',
  page: {
    title: 'Thiago Arcoverde · Software Engineer',
    description: 'Portfolio of Thiago Arcoverde, senior backend software engineer. APIs and integrations in .NET for regulated financial systems.',
  },
  header: {
    brandLabel: 'Thiago Arcoverde, home',
    menu: 'Menu',
    skip: 'Skip to projects',
    themeLight: 'Enable light theme',
    themeDark: 'Enable dark theme',
    languageLabel: 'Select language',
    navigationLabel: 'Page sections',
    navigation: [
      { href: '#projetos', label: 'Projects' },
      { href: '#experiencia', label: 'Experience' },
      { href: '#expertise', label: 'Technologies' },
      { href: '#contato', label: 'Contact' },
    ],
  },
  story: {
    stages: ['You pay', 'The system checks', 'The store gets paid'],
    amounts: { normal: '$120', suspicious: '$9,800' },
    pay: 'Pay',
    paid: 'Paid',
    checks: {
      normal: ['Who is paying', 'Usual amount', 'Known destination'],
      suspicious: ['Who is paying', 'Unusual amount', 'Unknown destination'],
    },
    actions: { normal: 'Normal payment', suspicious: 'Suspicious payment' },
    messages: {
      paying: 'You make a payment.',
      checking: 'The system checks every detail before letting it through.',
      approved: 'All good: the money reaches the store.',
      held: 'Something is off: the payment stops and goes to review.',
    },
    closing: 'This is the kind of system I build.',
  },
  hero: {
    greeting: "Hello, I'm",
    lead: 'Senior backend software engineer. APIs and integrations in .NET for regulated financial systems.',
    intro: 'I like understanding the problem behind the code and building simple, reliable solutions ready to grow.',
    projectsLabel: 'View projects',
  },
  experience: {
    heading: 'Experience beyond',
    accentPrefix: '',
    accent: 'code.',
  },
  expertise: {
    heading: 'Technologies I know',
    accent: 'and use.',
    usedIn: 'Used in',
    work: 'Work',
  },
  projects: {
    heading: 'Some of my',
    accent: ' projects.',
    technologyLabel: 'Technologies',
    repositories: 'View all on GitHub',
  },
  contact: {
    heading: "Let's talk",
    intro: 'Want to talk about products, APIs, or opportunities? Choose a path and get in touch.',
    resumeLabel: 'Download resume',
    resumeHref: englishResume,
    resumeFileName: 'curriculo-thiago-arcoverde-en.pdf',
  },
  technologies: englishTechnologies,
  experiences: englishExperiences,
  featuredProjects: buildProjects(englishProjectCopy, 'en'),
}

const spanish = {
  language: 'es',
  page: {
    title: 'Thiago Arcoverde · Ingeniero de Software',
    description: 'Portafolio de Thiago Arcoverde, ingeniero de software backend sénior. APIs e integraciones en .NET para sistemas financieros regulados.',
  },
  header: {
    brandLabel: 'Thiago Arcoverde, inicio',
    menu: 'Menú',
    skip: 'Saltar a los proyectos',
    themeLight: 'Activar tema claro',
    themeDark: 'Activar tema oscuro',
    languageLabel: 'Seleccionar idioma',
    navigationLabel: 'Secciones de la página',
    navigation: [
      { href: '#projetos', label: 'Proyectos' },
      { href: '#experiencia', label: 'Experiencia' },
      { href: '#expertise', label: 'Tecnologías' },
      { href: '#contato', label: 'Contacto' },
    ],
  },
  story: {
    stages: ['Tú pagas', 'El sistema revisa', 'La tienda cobra'],
    amounts: { normal: '$120', suspicious: '$9.800' },
    pay: 'Pagar',
    paid: 'Pagado',
    checks: {
      normal: ['Quién está pagando', 'Monto habitual', 'Destino conocido'],
      suspicious: ['Quién está pagando', 'Monto inusual', 'Destino desconocido'],
    },
    actions: { normal: 'Pago normal', suspicious: 'Pago sospechoso' },
    messages: {
      paying: 'Haces un pago.',
      checking: 'El sistema revisa cada detalle antes de liberarlo.',
      approved: 'Todo bien: el dinero llega a la tienda.',
      held: 'Algo raro: el pago se detiene y va a revisión.',
    },
    closing: 'Ese es el tipo de sistema que desarrollo.',
  },
  hero: {
    greeting: 'Hola, soy',
    lead: 'Ingeniero de software backend sénior. APIs e integraciones en .NET para sistemas financieros regulados.',
    intro: 'Me gusta entender el problema detrás del código y construir soluciones simples, confiables y preparadas para crecer.',
    projectsLabel: 'Ver proyectos',
  },
  experience: {
    heading: 'Experiencia más allá',
    accentPrefix: 'del ',
    accent: 'código.',
  },
  expertise: {
    heading: 'Tecnologías que conozco',
    accent: 'y uso.',
    usedIn: 'Uso en',
    work: 'Trabajo',
  },
  projects: {
    heading: 'Algunos de mis',
    accent: ' proyectos.',
    technologyLabel: 'Tecnologías',
    repositories: 'Ver todos en GitHub',
  },
  contact: {
    heading: 'Hablemos',
    intro: '¿Quieres hablar sobre productos, APIs u oportunidades? Elige un camino y escríbeme.',
    resumeLabel: 'Descargar currículum',
    resumeHref: spanishResume,
    resumeFileName: 'curriculo-thiago-arcoverde-es.pdf',
  },
  technologies: spanishTechnologies,
  experiences: spanishExperiences,
  featuredProjects: buildProjects(spanishProjectCopy, 'en'),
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

  const savedLanguage = readPreference('portfolio-language')
  if (savedLanguage === 'pt-BR' || savedLanguage === 'en' || savedLanguage === 'es') return savedLanguage
  if (window.navigator.language.toLowerCase().startsWith('es')) return 'es'
  return window.navigator.language.toLowerCase().startsWith('en') ? 'en' : 'pt-BR'
}
