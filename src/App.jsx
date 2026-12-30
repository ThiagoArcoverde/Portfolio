import { useEffect, useRef, useState } from 'react'
import { SiteFooter } from './components/SiteFooter'
import { SiteHeader } from './components/SiteHeader'
import { ContactSection } from './sections/ContactSection'
import { ExperienceSection } from './sections/ExperienceSection'
import { ExpertiseSection } from './sections/ExpertiseSection'
import { FreelanceSection } from './sections/FreelanceSection'
import { HeroSection } from './sections/HeroSection'
import { ProjectsSection } from './sections/ProjectsSection'
import { getInitialLanguage, locales } from './data/locales'
import { careerSpans, leadTechnologies, technologyUsage } from './data/portfolio'
import { readPreference, savePreference } from './data/preferences'

function getInitialTheme() {
  const savedTheme = readPreference('portfolio-theme')
  if (savedTheme === 'light' || savedTheme === 'dark') return savedTheme
  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
}

function App() {
  const [theme, setTheme] = useState(getInitialTheme)
  const [language, setLanguage] = useState(getInitialLanguage)
  const [isThemeTransitioning, setIsThemeTransitioning] = useState(false)
  const transitionTimeout = useRef(null)
  const content = locales[language]

  useEffect(() => () => window.clearTimeout(transitionTimeout.current), [])

  useEffect(() => {
    document.documentElement.lang = language
    document.title = content.page.title
    document.querySelector('meta[name="description"]').content = content.page.description
  }, [language, content])

  useEffect(() => {
    savePreference('portfolio-language', language)
  }, [language])

  function toggleTheme() {
    window.clearTimeout(transitionTimeout.current)
    setIsThemeTransitioning(true)
    transitionTimeout.current = window.setTimeout(() => setIsThemeTransitioning(false), 420)

    setTheme((currentTheme) => {
      const nextTheme = currentTheme === 'dark' ? 'light' : 'dark'
      savePreference('portfolio-theme', nextTheme)
      return nextTheme
    })
  }

  function changeLanguage(nextLanguage) {
    if (!locales[nextLanguage]) return
    setLanguage(nextLanguage)

    const url = new URL(window.location.href)
    url.searchParams.set('lang', nextLanguage)
    window.history.replaceState(null, '', `${url.pathname}${url.search}${url.hash}`)
  }

  return (
    <div className={`site-shell${isThemeTransitioning ? ' theme-transition' : ''}`} data-theme={theme}>
      <SiteHeader theme={theme} onToggleTheme={toggleTheme} language={language} onChangeLanguage={changeLanguage} content={content.header} />
      <main id="top">
        <HeroSection content={content.hero} resume={content.contact} />
        <ProjectsSection content={content.projects} projects={content.featuredProjects} theme={theme} />
        <ExperienceSection content={content.experience} experiences={content.experiences} spans={careerSpans} />
        <ExpertiseSection content={content.expertise} technologies={content.technologies} usage={technologyUsage} lead={leadTechnologies} />
        <FreelanceSection content={content.freelance} />
        <ContactSection content={content.contact} />
      </main>
      <SiteFooter content={content.footer} />
    </div>
  )
}

export default App
