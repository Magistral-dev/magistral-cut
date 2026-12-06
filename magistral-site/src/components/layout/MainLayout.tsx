import { Outlet, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { motion, useReducedMotion } from 'motion/react'
import { Header } from './Header'
import { Footer } from './Footer'
import { WhatsAppButton } from '../common/WhatsAppButton'

export function MainLayout() {
  const location = useLocation()
  const { i18n } = useTranslation()
  const reduceMotion = useReducedMotion()
  useEffect(() => { window.scrollTo(0, 0) }, [location.pathname])
  useEffect(() => { document.documentElement.lang = i18n.language }, [i18n.language])
  return (
    <div className="site-shell">
      <Header />
      <motion.main
        id="main-content"
        key={location.pathname}
        initial={{ opacity: 0, y: reduceMotion ? 0 : 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduceMotion ? 0 : 0.3, ease: 'easeOut' }}
      >
        <Outlet />
      </motion.main>
      <Footer />
      <WhatsAppButton />
    </div>
  )
}
