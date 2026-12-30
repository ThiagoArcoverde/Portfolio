export const technologies = [
  {
    number: '01',
    title: '.NET',
    text: 'APIs, workers e integrações em produção, e a base dos três projetos desta página.',
    category: 'BACKEND',
  },
  {
    number: '02',
    title: 'C#',
    text: 'Minha linguagem principal, das regras de negócio à interface do BatteryBar no Windows.',
    category: 'LINGUAGEM',
  },
  {
    number: '03',
    title: 'Node.js',
    text: 'Rotinas em TypeScript e NestJS integradas a endpoints GraphQL, no trabalho.',
    category: 'BACKEND',
  },
  {
    number: '04',
    title: 'React',
    text: 'O painel web do Homevault e este site.',
    category: 'FRONTEND',
  },
  {
    number: '05',
    title: 'Azure & AWS',
    text: 'A nuvem dos sistemas em que trabalho, da homologação ao deploy em produção.',
    category: 'CLOUD',
  },
  {
    number: '06',
    title: 'Kafka',
    text: 'Mensageria entre microsserviços, no trabalho atual e no anterior.',
    category: 'MENSAGERIA',
  },
  {
    number: '07',
    title: 'SQL & NoSQL',
    text: 'Os dois modelos no trabalho, e SQLite no Homevault e no Rhythmia.',
    category: 'DADOS',
  },
  {
    number: '08',
    title: 'Docker',
    text: 'Ambientes consistentes para desenvolver, testar e publicar.',
    category: 'DEVOPS',
  },
]

export const experiences = [
  {
    number: '01',
    role: 'Engenheiro de Software Backend Sênior',
    period: 'Mai 2025 – atual',
    domain: 'PLD e sistemas financeiros regulados',
    description: 'Atuo com foco em prevenção à lavagem de dinheiro (PLD), com integrações de câmbio, cartões e apontamentos de risco. Automatizei o cadastro de usuários em um sistema de PLD pela API de um fornecedor e adicionei políticas de resiliência com Polly. Desenvolvo APIs, workers e integrações em .NET e TypeScript, com Kafka, Azure, AWS e bancos SQL e NoSQL. Também preparo ambientes UAT, elaboro GMUDs e participo dos deploys em produção.',
  },
  {
    number: '02',
    role: 'Engenheiro de Software Backend',
    period: 'Ago 2024 – Mai 2025',
    domain: 'Microsserviços e modernização',
    description: 'Desenvolvi APIs em C#/.NET para microsserviços, com Kafka, Azure e AWS, e migrei sistemas legados para arquitetura hexagonal. Também criei interfaces com Razor e JavaScript e mantive aplicativos Xamarin.',
  },
  {
    number: '03',
    role: 'Desenvolvedor Full‑stack (de trainee a pleno)',
    period: 'Jan 2023 – Ago 2024',
    domain: 'Produtos e sistemas de gestão',
    description: 'Liderei o desenvolvimento de um novo sistema de faturamento e criei APIs e regras de negócio em .NET, com DDD. Também implementei um query runner e um interpretador de scripts de cálculo, fiz code reviews e atuei no fluxo de CI/CD.',
  },
]

// Oldest first. An open-ended span runs until today.
export const careerSpans = [
  { start: '2023-01', end: '2024-08' },
  { start: '2024-08', end: '2025-05' },
  { start: '2025-05' },
]

// Where each technology appears on this page: a project above, or the work experience.
export const technologyUsage = {
  '.NET': ['BatteryBar', 'Homevault', 'Rhythmia', 'work'],
  'C#': ['BatteryBar', 'Homevault', 'Rhythmia', 'work'],
  'Node.js': ['work'],
  React: ['Homevault'],
  'Azure & AWS': ['work'],
  Kafka: ['work'],
  'SQL & NoSQL': ['Homevault', 'Rhythmia', 'work'],
}

// Shown larger, in this order. The others follow in the order of the technologies list.
export const leadTechnologies = ['.NET', 'C#', 'Kafka', 'Azure & AWS']
