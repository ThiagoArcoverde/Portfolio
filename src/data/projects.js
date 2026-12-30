import batteryDarkEn from '../assets/projects/batterybar-dark-en.webp'
import batteryDarkPt from '../assets/projects/batterybar-dark-pt.webp'
import batteryDevicesDarkEn from '../assets/projects/batterybar-devices-dark-en.webp'
import batteryDevicesDarkPt from '../assets/projects/batterybar-devices-dark-pt.webp'
import batteryDevicesLightEn from '../assets/projects/batterybar-devices-light-en.webp'
import batteryDevicesLightPt from '../assets/projects/batterybar-devices-light-pt.webp'
import batteryLightEn from '../assets/projects/batterybar-light-en.webp'
import batteryLightPt from '../assets/projects/batterybar-light-pt.webp'
import homevaultCompactEn from '../assets/projects/homevault-compact-en.webp'
import homevaultCompactPt from '../assets/projects/homevault-compact.webp'
import homevaultEn from '../assets/projects/homevault-en.webp'
import homevaultPt from '../assets/projects/homevault.webp'
import rhythmiaCompactEn from '../assets/projects/rhythmia-compact-en.webp'
import rhythmiaCompactPt from '../assets/projects/rhythmia-compact.webp'
import rhythmiaEn from '../assets/projects/rhythmia-en.webp'
import rhythmiaPt from '../assets/projects/rhythmia.webp'

const batteryImages = {
  en: {
    dark: { src: batteryDarkEn, windowSrc: batteryDevicesDarkEn },
    light: { src: batteryLightEn, windowSrc: batteryDevicesLightEn },
  },
  pt: {
    dark: { src: batteryDarkPt, windowSrc: batteryDevicesDarkPt },
    light: { src: batteryLightPt, windowSrc: batteryDevicesLightPt },
  },
}

const github = 'https://github.com/ThiagoArcoverde'

// Facts shared by every language. Localized copy is merged in by buildProjects.
const projects = [
  {
    id: 'batterybar',
    title: 'BatteryBar',
    stack: ['C#', '.NET 10', 'WPF', 'GitHub Actions'],
    width: 1800,
    height: 600,
    hrefs: [`${github}/BatteryBar/releases/latest`, `${github}/BatteryBar`],
  },
  {
    id: 'homevault',
    title: 'Homevault',
    stack: ['.NET 10', 'EF Core', 'SQLite', 'React', 'TypeScript'],
    image: { pt: homevaultPt, en: homevaultEn },
    compact: { src: { pt: homevaultCompactPt, en: homevaultCompactEn }, width: 726, height: 816 },
    width: 1440,
    height: 924,
    hrefs: [`${github}/homevault-api`, `${github}/homevault-web`],
  },
  {
    id: 'rhythmia',
    title: 'Rhythmia',
    stack: ['.NET 10', 'Discord.Net', 'SQLite', 'SkiaSharp'],
    image: { pt: rhythmiaPt, en: rhythmiaEn },
    compact: { src: { pt: rhythmiaCompactPt, en: rhythmiaCompactEn }, width: 816, height: 826 },
    width: 1480,
    height: 950,
    hrefs: [`${github}/Rhythmia-Osu`],
  },
]

export function buildProjects(copy, imageLanguage) {
  return projects.map(({ hrefs, image, compact, ...project }) => {
    const { linkLabels, ...text } = copy[project.id]
    const images = project.id === 'batterybar'
      ? batteryImages[imageLanguage]
      : { dark: { src: image[imageLanguage] }, light: { src: image[imageLanguage] } }

    return { ...project, ...text, images, compact: compact && { ...compact, src: compact.src[imageLanguage] }, links: hrefs.map((href, index) => ({ href, label: linkLabels[index] })) }
  })
}

export const portugueseProjectCopy = {
  batterybar: {
    role: 'Projeto individual, código aberto',
    description: 'Aplicativo para Windows que mostra a bateria de cada periférico sem fio na barra de tarefas e avisa quando está acabando. Lê Bluetooth, HID e protocolos de fabricantes, sem dependências de terceiros.',
    alt: 'BatteryBar mostrando o nível de bateria de mouse, headset, teclado e controle',
    linkLabels: ['Baixar', 'Ver código'],
  },
  homevault: {
    role: 'Projeto individual',
    description: 'Painel para organizar a casa na rede local, com afazeres, lista de compras e clima. A API usa arquitetura hexagonal, testes automatizados e OpenAPI.',
    alt: 'Painel do Homevault com o progresso dos afazeres e a lista de tarefas da casa',
    linkLabels: ['Código da API', 'Código do painel'],
  },
  rhythmia: {
    role: 'Projeto individual',
    description: 'Bot de Discord que consulta a API do osu! e transforma os dados de cada jogador em um card com radar de habilidades.',
    alt: 'Card do Rhythmia com radar de habilidades e as cinco melhores notas de um jogador de exemplo',
    linkLabels: ['Ver código'],
  },
}

export const englishProjectCopy = {
  batterybar: {
    role: 'Solo project, open source',
    description: 'A Windows app that shows the battery of each wireless peripheral in the taskbar and warns you when one runs low. It reads Bluetooth, HID, and vendor protocols, with no third-party dependencies.',
    alt: 'BatteryBar showing battery levels for a mouse, headset, keyboard, and controller',
    linkLabels: ['Download', 'View code'],
  },
  homevault: {
    role: 'Solo project',
    description: 'A dashboard for running the house on the local network, with chores, a shopping list, and weather. The API uses hexagonal architecture, automated tests, and OpenAPI.',
    alt: 'Homevault dashboard with chore progress and the household task list',
    linkLabels: ['API code', 'Web app code'],
  },
  rhythmia: {
    role: 'Solo project',
    description: "A Discord bot that queries the osu! API and turns each player's data into a card with a skill radar.",
    alt: 'Rhythmia card with a skill radar and the five best ratings of a sample player',
    linkLabels: ['View code'],
  },
}

export const spanishProjectCopy = {
  batterybar: {
    role: 'Proyecto individual, código abierto',
    description: 'Aplicación para Windows que muestra la batería de cada periférico inalámbrico en la barra de tareas y avisa cuando se está agotando. Lee Bluetooth, HID y protocolos de fabricantes, sin dependencias de terceros.',
    alt: 'BatteryBar mostrando el nivel de batería de ratón, auriculares, teclado y mando',
    linkLabels: ['Descargar', 'Ver código'],
  },
  homevault: {
    role: 'Proyecto individual',
    description: 'Panel para organizar la casa en la red local, con tareas, lista de compras y clima. La API usa arquitectura hexagonal, pruebas automatizadas y OpenAPI.',
    alt: 'Panel de Homevault con el progreso y la lista de tareas de la casa',
    linkLabels: ['Código de la API', 'Código del panel'],
  },
  rhythmia: {
    role: 'Proyecto individual',
    description: 'Bot de Discord que consulta la API de osu! y convierte los datos de cada jugador en una tarjeta con radar de habilidades.',
    alt: 'Tarjeta de Rhythmia con radar de habilidades y las cinco mejores notas de un jugador de ejemplo',
    linkLabels: ['Ver código'],
  },
}
