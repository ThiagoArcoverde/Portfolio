import { experiences, technologies } from './portfolio'
import { readPreference } from './preferences'
import { buildProjects, englishProjectCopy, portugueseProjectCopy, spanishProjectCopy } from './projects'
import portugueseResume from '../assets/resume/curriculo-thiago-arcoverde-pt-br.pdf'
import englishResume from '../assets/resume/curriculo-thiago-arcoverde-en.pdf'
import spanishResume from '../assets/resume/curriculo-thiago-arcoverde-es.pdf'

const englishTechnologies = [
  { number: '01', title: '.NET', text: 'APIs, workers, and integrations in production, and the foundation of all three projects on this page.', category: 'BACKEND' },
  { number: '02', title: 'C#', text: 'My main language, from business rules to the BatteryBar interface on Windows.', category: 'LANGUAGE' },
  { number: '03', title: 'Node.js', text: 'TypeScript and NestJS routines integrated with GraphQL endpoints at work.', category: 'BACKEND' },
  { number: '04', title: 'React', text: 'The Homevault web app and this website.', category: 'FRONTEND' },
  { number: '05', title: 'Azure & AWS', text: 'The cloud behind the systems I work on, from UAT to production releases.', category: 'CLOUD' },
  { number: '06', title: 'Kafka', text: 'Messaging between microservices, in my current and previous jobs.', category: 'MESSAGING' },
  { number: '07', title: 'SQL & NoSQL', text: 'Both models at work, and SQLite in Homevault and Rhythmia.', category: 'DATA' },
  { number: '08', title: 'Docker', text: 'Consistent environments for development, testing, and deployment.', category: 'DEVOPS' },
]

const englishExperiences = [
  { number: '01', role: 'Senior Backend Software Engineer', period: 'May 2025 – present', domain: 'AML and regulated financial systems', description: 'I focus on anti-money laundering (AML), with integrations for foreign exchange, cards, and risk flags. I automated adding users to an AML system through a vendor API and added resilience policies with Polly. I develop APIs, workers, and integrations in .NET and TypeScript, with Kafka, Azure, AWS, and SQL and NoSQL databases. I also set up UAT environments, prepare change requests, and take part in production releases.' },
  { number: '02', role: 'Backend Software Engineer', period: 'Aug 2024 – May 2025', domain: 'Microservices and modernization', description: 'I developed C#/.NET APIs for microservices, with Kafka, Azure, and AWS, and migrated legacy systems to hexagonal architecture. I also built interfaces with Razor and JavaScript and maintained Xamarin apps.' },
  { number: '03', role: 'Full‑stack Developer (trainee to mid-level)', period: 'Jan 2023 – Aug 2024', domain: 'Products and management systems', description: 'I led the development of a new billing system and built APIs and business rules in .NET, using DDD. I also built a query runner and an interpreter for calculation scripts, reviewed code, and worked on the CI/CD pipeline.' },
]

const spanishTechnologies = [
  { number: '01', title: '.NET', text: 'APIs, workers e integraciones en producción, y la base de los tres proyectos de esta página.', category: 'BACKEND' },
  { number: '02', title: 'C#', text: 'Mi lenguaje principal, de las reglas de negocio a la interfaz de BatteryBar en Windows.', category: 'LENGUAJE' },
  { number: '03', title: 'Node.js', text: 'Rutinas en TypeScript y NestJS integradas con endpoints GraphQL, en el trabajo.', category: 'BACKEND' },
  { number: '04', title: 'React', text: 'El panel web de Homevault y este sitio.', category: 'FRONTEND' },
  { number: '05', title: 'Azure & AWS', text: 'La nube de los sistemas en los que trabajo, de las pruebas al despliegue en producción.', category: 'CLOUD' },
  { number: '06', title: 'Kafka', text: 'Mensajería entre microservicios, en mi trabajo actual y en el anterior.', category: 'MENSAJERÍA' },
  { number: '07', title: 'SQL & NoSQL', text: 'Los dos modelos en el trabajo, y SQLite en Homevault y Rhythmia.', category: 'DATOS' },
  { number: '08', title: 'Docker', text: 'Entornos consistentes para desarrollar, probar y publicar.', category: 'DEVOPS' },
]

const spanishExperiences = [
  { number: '01', role: 'Ingeniero de Software Backend Sénior', period: 'May 2025 – actualidad', domain: 'PLD y sistemas financieros regulados', description: 'Me enfoco en la prevención del lavado de dinero (PLD), con integraciones de cambio de divisas, tarjetas y señalamientos de riesgo. Automaticé el alta de usuarios en un sistema de PLD mediante la API de un proveedor y añadí políticas de resiliencia con Polly. Desarrollo APIs, workers e integraciones en .NET y TypeScript, con Kafka, Azure, AWS y bases de datos SQL y NoSQL. También preparo entornos UAT, elaboro solicitudes de cambio y participo en los despliegues a producción.' },
  { number: '02', role: 'Ingeniero de Software Backend', period: 'Ago 2024 – May 2025', domain: 'Microservicios y modernización', description: 'Desarrollé APIs en C#/.NET para microservicios, con Kafka, Azure y AWS, y migré sistemas heredados a arquitectura hexagonal. También creé interfaces con Razor y JavaScript y mantuve aplicaciones Xamarin.' },
  { number: '03', role: 'Desarrollador Full‑stack (de trainee a semi sénior)', period: 'Ene 2023 – Ago 2024', domain: 'Productos y sistemas de gestión', description: 'Lideré el desarrollo de un nuevo sistema de facturación y creé APIs y reglas de negocio en .NET, con DDD. También implementé un query runner y un intérprete de scripts de cálculo, realicé code reviews y trabajé en el flujo de CI/CD.' },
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
    themeLight: 'Ativar tema claro (café com leite)',
    themeDark: 'Ativar tema escuro (café puro)',
    languageLabel: 'Selecionar idioma',
    navigationLabel: 'Seções da página',
    navigation: [
      { href: '#projetos', label: 'Projetos' },
      { href: '#experiencia', label: 'Experiência' },
      { href: '#expertise', label: 'Tecnologias' },
      { href: '#contato', label: 'Contato' },
    ],
  },
  freelance: {
    heading: 'Também faço freelas.',
    intro: 'Fora do trabalho, crio landing pages e bots, com especialização em Discord. Escolha um exemplo para ver como funciona.',
    pickerLabel: 'Escolher exemplo',
    pages: {
      title: 'Landing pages',
      description: 'Exemplo de landing page.',
      notice: 'Novo contato recebido',
      options: [
        {
          id: 'cafe',
          label: 'Café',
          name: 'Café da Esquina',
          headline: 'Café fresco, todo dia.',
          text: 'Peça antes e retire no balcão.',
          button: 'Fazer pedido',
        },
        {
          id: 'gym',
          label: 'Academia',
          name: 'Academia Força',
          headline: 'Seu primeiro treino é aqui.',
          text: 'Marque uma aula e conheça o espaço.',
          button: 'Marcar aula',
        },
        {
          id: 'pet',
          label: 'Pet shop',
          name: 'Pet Feliz',
          headline: 'Banho com hora marcada.',
          text: 'Escolha o dia e traga seu pet.',
          button: 'Agendar banho',
        },
      ],
    },
    bots: {
      title: 'Bots para Discord',
      example: 'Um bot que eu fiz: Rhythmia',
      channel: 'comunidade',
      name: 'Seu bot',
      input: 'Conversar em #comunidade',
      options: [
        {
          id: 'event',
          label: 'Lembrete',
          question: 'Que horas começa o evento?',
          title: 'Hoje, às 20h',
          answer: 'Quer que eu avise 10 minutos antes?',
          choices: ['Quero o aviso', 'Agora não'],
          replies: ['Combinado! Aviso você às 19h50.', 'Sem problema. Até mais tarde!'],
        },
        {
          id: 'welcome',
          label: 'Boas-vindas',
          question: 'Oi, acabei de chegar!',
          title: 'Boas-vindas, Ana!',
          answer: 'Escolha o que você curte para abrir os canais.',
          choices: ['Jogos', 'Música', 'Estudos'],
          replies: ['Pronto! Os canais de jogos estão abertos.', 'Pronto! Os canais de música estão abertos.', 'Pronto! Os canais de estudo estão abertos.'],
        },
        {
          id: 'raffle',
          label: 'Sorteio',
          question: 'Ainda dá para entrar no sorteio?',
          title: 'Dá sim, até meia-noite',
          answer: 'É só tocar no botão para participar.',
          choices: ['Participar'],
          replies: ['Inscrição feita. Boa sorte, Ana!'],
        },
      ],
    },
  },
  hero: {
    greeting: 'Olá, me chamo',
    lead: 'Engenheiro de software backend sênior. APIs e integrações em .NET para sistemas financeiros regulados.',
    intro: 'Gosto de entender o problema por trás do código e construir soluções simples, confiáveis e preparadas para crescer.',
    facts: 'Moro no Brasil. Falo português, inglês e espanhol.',
    projectsLabel: 'Ver projetos',
    next: 'Conheça meus projetos',
    contactLabel: 'Vamos conversar',
    cup: { serve: 'Servir mais um café', served: 'Cafés servidos', pause: 'Pausar animação', play: 'Continuar animação' },
  },
  experience: {
    heading: 'Experiência',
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
    decision: 'Decisão técnica:',
    decisionLink: 'Ver no código',
    repositories: 'Ver todos no GitHub',
  },
  contact: {
    heading: 'Vamos tomar um café?',
    intro: 'Quer falar sobre uma vaga ou um projeto? Me escreva por e-mail.',
    resumeLabel: 'Baixar currículo',
    resumeHref: portugueseResume,
    resumeFileName: 'curriculo-thiago-arcoverde-pt-br.pdf',
  },
  footer: { note: 'Feito com café e código.' },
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
    themeLight: 'Enable light theme (with milk)',
    themeDark: 'Enable dark theme (black coffee)',
    languageLabel: 'Select language',
    navigationLabel: 'Page sections',
    navigation: [
      { href: '#projetos', label: 'Projects' },
      { href: '#experiencia', label: 'Experience' },
      { href: '#expertise', label: 'Technologies' },
      { href: '#contato', label: 'Contact' },
    ],
  },
  freelance: {
    heading: 'I also freelance.',
    intro: 'Outside my job, I build landing pages and bots, with a focus on Discord. Pick an example to see how it works.',
    pickerLabel: 'Choose an example',
    pages: {
      title: 'Landing pages',
      description: 'Landing page example.',
      notice: 'New contact received',
      options: [
        {
          id: 'cafe',
          label: 'Café',
          name: 'Corner Café',
          headline: 'Fresh coffee, every day.',
          text: 'Order ahead and pick it up.',
          button: 'Place order',
        },
        {
          id: 'gym',
          label: 'Gym',
          name: 'Strong Gym',
          headline: 'Your first workout starts here.',
          text: 'Book a class and see the space.',
          button: 'Book a class',
        },
        {
          id: 'pet',
          label: 'Pet shop',
          name: 'Happy Pet',
          headline: 'Grooming, by appointment.',
          text: 'Pick a day and bring your pet.',
          button: 'Book grooming',
        },
      ],
    },
    bots: {
      title: 'Discord bots',
      example: 'A bot I built: Rhythmia',
      channel: 'community',
      name: 'Your bot',
      input: 'Message #community',
      options: [
        {
          id: 'event',
          label: 'Reminder',
          question: 'What time does the event start?',
          title: 'Today, at 8 pm',
          answer: 'Want me to remind you 10 minutes before?',
          choices: ['Remind me', 'Not now'],
          replies: ['Done! I will remind you at 7:50 pm.', 'No problem. See you later!'],
        },
        {
          id: 'welcome',
          label: 'Welcome',
          question: 'Hi, I just got here!',
          title: 'Welcome, Ana!',
          answer: 'Pick what you like to unlock the channels.',
          choices: ['Games', 'Music', 'Study'],
          replies: ['Done! The game channels are open.', 'Done! The music channels are open.', 'Done! The study channels are open.'],
        },
        {
          id: 'raffle',
          label: 'Raffle',
          question: 'Can I still join the raffle?',
          title: 'Yes, until midnight',
          answer: 'Just tap the button to join.',
          choices: ['Join'],
          replies: ['You are in. Good luck, Ana!'],
        },
      ],
    },
  },
  hero: {
    greeting: "Hello, I'm",
    lead: 'Senior backend software engineer. APIs and integrations in .NET for regulated financial systems.',
    intro: 'I like understanding the problem behind the code and building simple, reliable solutions that can grow.',
    facts: 'Based in Brazil. Fluent in English and Spanish.',
    projectsLabel: 'View projects',
    next: 'See my projects',
    contactLabel: "Let's talk",
    cup: { serve: 'Pour another coffee', served: 'Coffees poured', pause: 'Pause animation', play: 'Resume animation' },
  },
  experience: {
    heading: 'Work experience',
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
    decision: 'Technical decision:',
    decisionLink: 'See the code',
    repositories: 'View all on GitHub',
  },
  contact: {
    heading: "Let's grab a coffee.",
    intro: 'Want to talk about a role or a project? Send me an email.',
    resumeLabel: 'Download resume',
    resumeHref: englishResume,
    resumeFileName: 'thiago-arcoverde-resume.pdf',
  },
  footer: { note: 'Made with coffee and code.' },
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
    themeLight: 'Activar tema claro (café con leche)',
    themeDark: 'Activar tema oscuro (café solo)',
    languageLabel: 'Seleccionar idioma',
    navigationLabel: 'Secciones de la página',
    navigation: [
      { href: '#projetos', label: 'Proyectos' },
      { href: '#experiencia', label: 'Experiencia' },
      { href: '#expertise', label: 'Tecnologías' },
      { href: '#contato', label: 'Contacto' },
    ],
  },
  freelance: {
    heading: 'También hago proyectos freelance.',
    intro: 'Fuera del trabajo, creo landing pages y bots, con especialización en Discord. Elige un ejemplo para ver cómo funciona.',
    pickerLabel: 'Elegir ejemplo',
    pages: {
      title: 'Landing pages',
      description: 'Ejemplo de landing page.',
      notice: 'Nuevo contacto recibido',
      options: [
        {
          id: 'cafe',
          label: 'Café',
          name: 'Café de la Esquina',
          headline: 'Café fresco, todos los días.',
          text: 'Pide antes y recoge en barra.',
          button: 'Hacer pedido',
        },
        {
          id: 'gym',
          label: 'Gimnasio',
          name: 'Gimnasio Fuerza',
          headline: 'Tu primer entreno es aquí.',
          text: 'Reserva una clase y conoce el lugar.',
          button: 'Reservar clase',
        },
        {
          id: 'pet',
          label: 'Mascotas',
          name: 'Mascota Feliz',
          headline: 'Baño con cita previa.',
          text: 'Elige el día y trae a tu mascota.',
          button: 'Reservar baño',
        },
      ],
    },
    bots: {
      title: 'Bots para Discord',
      example: 'Un bot que hice: Rhythmia',
      channel: 'comunidad',
      name: 'Tu bot',
      input: 'Conversar en #comunidad',
      options: [
        {
          id: 'event',
          label: 'Aviso',
          question: '¿A qué hora empieza el evento?',
          title: 'Hoy, a las 20 h',
          answer: '¿Quieres que te avise 10 minutos antes?',
          choices: ['Sí, avísame', 'Ahora no'],
          replies: ['¡Listo! Te aviso a las 19:50.', 'Sin problema. ¡Hasta luego!'],
        },
        {
          id: 'welcome',
          label: 'Bienvenida',
          question: '¡Hola, acabo de llegar!',
          title: '¡Hola, Ana!',
          answer: 'Elige lo que te gusta para abrir los canales.',
          choices: ['Juegos', 'Música', 'Estudio'],
          replies: ['¡Listo! Los canales de juegos están abiertos.', '¡Listo! Los canales de música están abiertos.', '¡Listo! Los canales de estudio están abiertos.'],
        },
        {
          id: 'raffle',
          label: 'Sorteo',
          question: '¿Aún puedo entrar en el sorteo?',
          title: 'Sí, hasta medianoche',
          answer: 'Solo toca el botón para participar.',
          choices: ['Participar'],
          replies: ['Inscripción hecha. ¡Suerte, Ana!'],
        },
      ],
    },
  },
  hero: {
    greeting: 'Hola, soy',
    lead: 'Ingeniero de software backend sénior. APIs e integraciones en .NET para sistemas financieros regulados.',
    intro: 'Me gusta entender el problema detrás del código y construir soluciones simples, confiables y preparadas para crecer.',
    facts: 'Vivo en Brasil. Hablo español, inglés y portugués.',
    projectsLabel: 'Ver proyectos',
    next: 'Conoce mis proyectos',
    contactLabel: 'Hablemos',
    cup: { serve: 'Servir otro café', served: 'Cafés servidos', pause: 'Pausar animación', play: 'Reanudar animación' },
  },
  experience: {
    heading: 'Experiencia',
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
    decision: 'Decisión técnica:',
    decisionLink: 'Ver el código',
    repositories: 'Ver todos en GitHub',
  },
  contact: {
    heading: '¿Tomamos un café?',
    intro: '¿Quieres hablar sobre una vacante o un proyecto? Escríbeme por correo.',
    resumeLabel: 'Descargar currículum',
    resumeHref: spanishResume,
    resumeFileName: 'curriculo-thiago-arcoverde-es.pdf',
  },
  footer: { note: 'Hecho con café y código.' },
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
  const browserLanguage = window.navigator.language.toLowerCase()
  if (browserLanguage.startsWith('pt')) return 'pt-BR'
  return browserLanguage.startsWith('es') ? 'es' : 'en'
}
