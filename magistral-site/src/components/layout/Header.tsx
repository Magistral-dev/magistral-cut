import { useEffect, useState } from 'react'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { NavLink } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Logo } from '../common/Logo'

const links = [
  ['/', 'nav.home'], ['/about','nav.about'], ['/services','nav.services'], ['/realisations','nav.projects'],
  ['/mobilier','nav.furniture'], ['/innovations','nav.innovations'], ['/contact','nav.contact'],
] as const

export function Header() {
  const { t, i18n } = useTranslation()
  const [open, setOpen] = useState(false)
  const reduceMotion = useReducedMotion()
  const [theme,setTheme] = useState<'dark'|'light'>(() => {
    const saved = localStorage.getItem('magistral-theme')
    return saved === 'light' ? 'light' : 'dark'
  })
  useEffect(() => { document.documentElement.lang = i18n.language }, [i18n.language])
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('magistral-theme', theme)
  }, [theme])

  const setLanguage = (language: 'fr'|'en') => {
    i18n.changeLanguage(language)
    localStorage.setItem('magistral-language', language)
  }

  return (
    <header className="header">
      <div className="container header-inner">
        <Logo />
        <nav className="desktop-nav" aria-label="Navigation principale">
          {links.slice(0, -1).map(([to,key]) => <NavLink key={to} to={to} end={to === '/'}>{t(key)}</NavLink>)}
        </nav>
        <div className="header-actions">
          <button className="theme-toggle" type="button" onClick={() => setTheme(value => value === 'dark' ? 'light' : 'dark')} aria-label={theme === 'dark' ? 'Activer le thème clair' : 'Activer le thème sombre'} title={theme === 'dark' ? 'Thème clair' : 'Thème sombre'}>
            {theme === 'dark' ? <Sun /> : <Moon />}
          </button>
          <div className="language-switch" aria-label="Choix de langue">
            <button type="button" className={i18n.language.startsWith('fr') ? 'active' : ''} onClick={() => setLanguage('fr')}>FR</button>
            <span>/</span>
            <button type="button" className={i18n.language.startsWith('en') ? 'active' : ''} onClick={() => setLanguage('en')}>EN</button>
          </div>
          <NavLink className="header-cta" to="/contact">{t('nav.talk')}</NavLink>
          <button className="menu-toggle" type="button" aria-expanded={open} aria-label={open ? t('nav.close') : t('nav.menu')} onClick={() => setOpen(value => !value)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav
            className="mobile-nav"
            aria-label="Navigation mobile"
            initial={{ opacity: 0, y: reduceMotion ? 0 : -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reduceMotion ? 0 : -8 }}
            transition={{ duration: reduceMotion ? 0 : 0.2 }}
          >
            {links.map(([to,key], index) => (
              <motion.div
                key={to}
                initial={{ opacity: 0, x: reduceMotion ? 0 : -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: reduceMotion ? 0 : 0.2, delay: reduceMotion ? 0 : index * 0.035 }}
              >
                <NavLink to={to} end={to === '/'} onClick={() => setOpen(false)}>{t(key)}</NavLink>
              </motion.div>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
