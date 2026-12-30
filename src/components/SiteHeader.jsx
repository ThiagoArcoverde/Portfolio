import { useEffect, useRef, useState } from 'react'
import { BrandCup } from './BrandCup'
import { Menu, Moon, Sun, X } from 'lucide-react'

const languages = [['pt-BR', 'PT'], ['en', 'EN'], ['es', 'ES']]

function useActiveSection(navigation) {
  const [active, setActive] = useState('')

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const href = `#${entry.target.id}`
        if (entry.isIntersecting) setActive(href)
        else setActive((current) => (current === href ? '' : current))
      })
    }, { rootMargin: '-45% 0px -54% 0px' })
    navigation.forEach(({ href }) => observer.observe(document.querySelector(href)))
    return () => observer.disconnect()
  }, [navigation])

  return active
}

export function SiteHeader({ theme, onToggleTheme, language, onChangeLanguage, content }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const menuButtonRef = useRef(null)
  const navigationRef = useRef(null)
  const activeSection = useActiveSection(content.navigation)
  const themeLabel = theme === 'dark' ? content.themeLight : content.themeDark

  useEffect(() => {
    if (!isMenuOpen) return undefined

    function closeOnEscape(event) {
      if (event.key !== 'Escape') return
      setIsMenuOpen(false)
      menuButtonRef.current.focus()
    }
    function closeOutside(event) {
      if (!navigationRef.current.contains(event.target) && !menuButtonRef.current.contains(event.target)) setIsMenuOpen(false)
    }

    document.addEventListener('keydown', closeOnEscape)
    document.addEventListener('pointerdown', closeOutside)
    return () => {
      document.removeEventListener('keydown', closeOnEscape)
      document.removeEventListener('pointerdown', closeOutside)
    }
  }, [isMenuOpen])

  return (
    <header className="site-header">
      <a className="skip-link" href="#projetos">{content.skip}</a>
      <a className="brand" href="#top" aria-label={content.brandLabel}>
        <BrandCup />
        <span className="brand-name">thiagoarcoverde<span className="brand-dot">.</span>dev</span>
      </a>
      <div className="header-actions">
        <div className="language-switcher" role="group" aria-label={content.languageLabel}>
          {languages.map(([code, label]) => (
            <button type="button" className={language === code ? 'is-active' : ''} aria-pressed={language === code} onClick={() => onChangeLanguage(code)} key={code}>{label}</button>
          ))}
        </div>
        <button className="icon-button" type="button" onClick={onToggleTheme} aria-label={themeLabel} title={themeLabel}>
          {theme === 'dark' ? <Sun aria-hidden="true" /> : <Moon aria-hidden="true" />}
        </button>
        <button ref={menuButtonRef} className="icon-button menu-button" type="button" aria-expanded={isMenuOpen} aria-controls="site-navigation" aria-label={content.menu} onClick={() => setIsMenuOpen((open) => !open)}>
          {isMenuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>
      <nav ref={navigationRef} className={`navigation${isMenuOpen ? ' is-open' : ''}`} id="site-navigation" aria-label={content.navigationLabel}>
        {content.navigation.map((item) => (
          <a href={item.href} key={item.href} aria-current={activeSection === item.href ? 'location' : undefined} onClick={() => setIsMenuOpen(false)}>{item.label}</a>
        ))}
      </nav>
    </header>
  )
}
