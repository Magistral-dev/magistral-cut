import { ExternalLink } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { siteConfig, whatsappUrl } from '../../config/site'
import { Logo } from '../common/Logo'

const CURRENT_YEAR = new Date().getFullYear()

export function Footer() {
  const { t } = useTranslation()
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div><Logo /><p>{t('footer.tagline')}</p></div>
        <div><h2>Navigation</h2><Link to="/about">{t('nav.about')}</Link><Link to="/services">{t('nav.services')}</Link><Link to="/realisations">{t('nav.projects')}</Link><Link to="/contact">{t('nav.contact')}</Link></div>
        <div><h2>Coordonnées</h2><p>{siteConfig.address}</p>{siteConfig.email && <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>}{siteConfig.whatsappNumberConfigured ? <a href={whatsappUrl('Bonjour MAGISTRAL, je souhaite échanger au sujet de mon projet.')} target="_blank" rel="noreferrer">{siteConfig.phoneDisplay}</a> : <p>{t('contact.notConfigured')}</p>}</div>
        <div><h2>Suivez-nous</h2><div className="socials">
          {siteConfig.facebook && <a href={siteConfig.facebook} target="_blank" rel="noreferrer" aria-label="Facebook"><ExternalLink /></a>}
          {siteConfig.instagram && <a href={siteConfig.instagram} target="_blank" rel="noreferrer" aria-label="Instagram"><ExternalLink /></a>}
          {siteConfig.linkedin && <a href={siteConfig.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><ExternalLink /></a>}
        </div></div>
      </div>
      <div className="container footer-bottom">
        <p>© {CURRENT_YEAR} MAGISTRAL. {t('footer.rights')}</p>
        <div><Link to="/mentions-legales">{t('footer.legal')}</Link><Link to="/confidentialite">{t('footer.privacy')}</Link></div>
      </div>
    </footer>
  )
}
