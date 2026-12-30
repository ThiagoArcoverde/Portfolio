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
    decisionHref: `${github}/BatteryBar/blob/HEAD/src/BatteryBar.Core/Hid/HidPort.cs`,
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
    decisionHref: `${github}/homevault-api/blob/HEAD/Homevault.Domain/Entities/TodoTask.cs`,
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
    decisionHref: `${github}/Rhythmia-Osu/blob/HEAD/src/Rhythmia/Api/OsuApiClient.cs`,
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
    decision: 'Os protocolos dos fabricantes ficam em um núcleo que não depende do Windows, atrás de uma interface HID. Assim, testo cada um deles sem o mouse ou o headset na mão.',
    alt: 'BatteryBar mostrando o nível de bateria de mouse, headset, teclado e controle',
    linkLabels: ['Baixar', 'Ver código'],
  },
  homevault: {
    role: 'Projeto individual',
    description: 'Painel para organizar a casa na rede local, com afazeres, lista de compras e clima. A API usa arquitetura hexagonal, testes automatizados e OpenAPI.',
    decision: 'A tarefa diária guarda a hora em que foi concluída, e o estado é calculado pelo dia no fuso da casa. Ela volta sozinha à meia-noite, sem rotina agendada.',
    alt: 'Painel do Homevault com o progresso dos afazeres e a lista de tarefas da casa',
    linkLabels: ['Código da API', 'Código do painel'],
  },
  rhythmia: {
    role: 'Projeto individual',
    description: 'Bot de Discord que consulta uma API com dados de jogadores de osu! e transforma cada perfil em um card com radar de habilidades.',
    decision: 'As consultas saem uma por vez, com cache e controle do limite da API. Se a cota acaba, o bot informa quanto falta em vez de insistir.',
    alt: 'Card do Rhythmia com radar de habilidades e as cinco melhores notas de um jogador de exemplo',
    linkLabels: ['Ver código'],
  },
}

export const englishProjectCopy = {
  batterybar: {
    role: 'Solo project, open source',
    description: 'A Windows app that shows the battery of each wireless peripheral in the taskbar and warns you when one runs low. It reads Bluetooth, HID, and vendor protocols, with no third-party dependencies.',
    decision: 'Vendor protocols live in a core with no Windows dependency, behind a HID interface. That lets me test them without the mouse or headset at hand.',
    alt: 'BatteryBar showing battery levels for a mouse, headset, keyboard, and controller',
    linkLabels: ['Download', 'View code'],
  },
  homevault: {
    role: 'Solo project',
    description: 'A dashboard for running the house on the local network, with chores, a shopping list, and weather. The API uses hexagonal architecture, automated tests, and OpenAPI.',
    decision: "A daily chore stores when it was completed, and its state is worked out from the date in the home's time zone. It resets at midnight with no scheduled job.",
    alt: 'Homevault dashboard with chore progress and the household task list',
    linkLabels: ['API code', 'Web app code'],
  },
  rhythmia: {
    role: 'Solo project',
    description: "A Discord bot that queries an osu! player data API and turns each profile into a card with a skill radar.",
    decision: 'Requests go out one at a time, with caching and rate limit tracking. When the quota runs out, the bot says how long is left instead of retrying.',
    alt: 'Rhythmia card with a skill radar and the five best ratings of a sample player',
    linkLabels: ['View code'],
  },
}

export const spanishProjectCopy = {
  batterybar: {
    role: 'Proyecto individual, código abierto',
    description: 'Aplicación para Windows que muestra la batería de cada periférico inalámbrico en la barra de tareas y avisa cuando se está agotando. Lee Bluetooth, HID y protocolos de fabricantes, sin dependencias de terceros.',
    decision: 'Los protocolos de los fabricantes están en un núcleo que no depende de Windows, detrás de una interfaz HID. Así los pruebo sin tener el ratón o los auriculares a mano.',
    alt: 'BatteryBar mostrando el nivel de batería de ratón, auriculares, teclado y mando',
    linkLabels: ['Descargar', 'Ver código'],
  },
  homevault: {
    role: 'Proyecto individual',
    description: 'Panel para organizar la casa en la red local, con tareas, lista de compras y clima. La API usa arquitectura hexagonal, pruebas automatizadas y OpenAPI.',
    decision: 'La tarea diaria guarda la hora en que se completó, y su estado se calcula por el día en la zona horaria de la casa. Se reinicia a medianoche, sin rutina programada.',
    alt: 'Panel de Homevault con el progreso y la lista de tareas de la casa',
    linkLabels: ['Código de la API', 'Código del panel'],
  },
  rhythmia: {
    role: 'Proyecto individual',
    description: 'Bot de Discord que consulta una API con datos de jugadores de osu! y convierte cada perfil en una tarjeta con radar de habilidades.',
    decision: 'Las consultas salen de una en una, con caché y control del límite de la API. Si la cuota se agota, el bot dice cuánto falta en lugar de insistir.',
    alt: 'Tarjeta de Rhythmia con radar de habilidades y las cinco mejores notas de un jugador de ejemplo',
    linkLabels: ['Ver código'],
  },
}
