export const technologies = [
  {
    number: '01',
    title: '.NET',
    text: 'APIs robustas, serviços escaláveis e aplicações backend prontas para evoluir.',
    category: 'BACKEND',
  },
  {
    number: '02',
    title: 'C#',
    text: 'Linguagem principal para regras de negócio claras, tipagem forte e código sustentável.',
    category: 'LINGUAGEM',
  },
  {
    number: '03',
    title: 'Node.js',
    text: 'Serviços leves, integrações e APIs orientadas a eventos com JavaScript no servidor.',
    category: 'BACKEND',
  },
  {
    number: '04',
    title: 'React',
    text: 'Interfaces componentizadas, acessíveis e conectadas às necessidades do produto.',
    category: 'FRONTEND',
  },
  {
    number: '05',
    title: 'Azure & AWS',
    text: 'Cloud, deploy e infraestrutura preparados para entregar disponibilidade e escala.',
    category: 'CLOUD',
  },
  {
    number: '06',
    title: 'Kafka',
    text: 'Mensageria assíncrona para a comunicação entre serviços e microsserviços.',
    category: 'MENSAGERIA',
  },
  {
    number: '07',
    title: 'SQL & NoSQL',
    text: 'Modelagem relacional, consultas eficientes e estruturas flexíveis orientadas a documentos.',
    category: 'DADOS',
  },
  {
    number: '08',
    title: 'Docker',
    text: 'Ambientes consistentes para desenvolver, testar e publicar com menos atrito.',
    category: 'DEVOPS',
  },
]

export const experiences = [
  {
    number: '01',
    role: 'Engenheiro de Software Backend Sênior',
    period: 'MAI/2025 - ATUAL',
    domain: 'PLD E SISTEMAS FINANCEIROS REGULADOS',
    description: 'Atuo com foco em prevenção à lavagem de dinheiro (PLD), com integrações de câmbio, cartões e apontamentos de risco. Desenvolvo APIs, workers e integrações em .NET e TypeScript, com Kafka, Azure, AWS e bancos SQL e NoSQL. Também preparo ambientes UAT, elaboro GMUDs e participo dos deploys em produção.',
  },
  {
    number: '02',
    role: 'Engenheiro de Software Backend',
    period: 'AGO/2024 - MAI/2025',
    domain: 'MICROSSERVIÇOS E MODERNIZAÇÃO',
    description: 'Desenvolvi APIs em C#/.NET para microsserviços, com Kafka, Azure e AWS, e migrei sistemas legados para arquitetura hexagonal. Também criei interfaces com Razor e JavaScript e mantive aplicativos Xamarin.',
  },
  {
    number: '03',
    role: 'Desenvolvedor Full-stack (de trainee a pleno)',
    period: 'JAN/2023 - AGO/2024',
    domain: 'PRODUTOS E SISTEMAS DE GESTÃO',
    description: 'Liderei o desenvolvimento de um novo sistema de faturamento e criei APIs e regras de negócio em .NET, com DDD. Também implementei um query runner, fiz code reviews e atuei no fluxo de CI/CD.',
  },
]

export const featuredProjects = [
  {
    name: 'unirota',
    type: 'PROTÓTIPO EM EQUIPE',
    title: 'Unirota',
    description: 'Protótipo de caronas universitárias. Atuei no aplicativo e na API, com autenticação, convites, perfil, busca e filtros.',
    role: 'DESENVOLVEDOR · TEAM LEAD / PO',
    stack: 'C#  ·  .NET  ·  React Native  ·  PostgreSQL  ·  SignalR',
    accent: 'blue',
    shape: '↔',
    links: [
      { label: 'Ver aplicativo', href: 'https://github.com/Unirota/Unirota.APP' },
      { label: 'Ver API', href: 'https://github.com/Unirota/Unirota.API' },
    ],
  },
  {
    name: 'homevault-api',
    type: 'API BACKEND',
    title: 'Homevault API',
    description: 'API em desenvolvimento para automações residenciais, organizada para evoluir com validação, persistência desacoplada e novas integrações.',
    role: 'PROJETO INDIVIDUAL',
    stack: 'C#  ·  .NET 10  ·  ASP.NET Core  ·  EF Core  ·  SQLite',
    accent: 'coral',
    shape: '⌂',
    links: [
      { label: 'Ver API', href: 'https://github.com/ThiagoArcoverde/homevault-api' },
      { label: 'Ver WEB', href: 'https://github.com/ThiagoArcoverde/homevault-web' },
    ],
  },
]
