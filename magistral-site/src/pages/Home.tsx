import { ArrowUpRight, Code2, Network, ShieldCheck, HousePlug, Cpu, Armchair, Bot, Radio, Layers3 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { services } from '../data/services'
import { SectionHeading } from '../components/common/SectionHeading'
import { Seo } from '../components/common/Seo'
import { Reveal } from '../components/common/Reveal'
import { motion, useReducedMotion } from 'motion/react'

const icons = { code:Code2, network:Network, shield:ShieldCheck, home:HousePlug, cpu:Cpu, furniture:Armchair }

export default function Home() {
  const { t, i18n } = useTranslation()
  const reduceMotion = useReducedMotion()
  const lang = i18n.language.startsWith('en') ? 'en' : 'fr'
  return (
    <>
      <Seo title={t('hero.title')} description={t('hero.subtitle')} path="/" />
      <section className="home-hero">
        <div className="container hero-grid">
          <motion.div className="hero-copy" initial="hidden" animate="visible"
            variants={{ hidden: {}, visible: { transition: { staggerChildren: reduceMotion ? 0 : 0.12 } } }}>
            <motion.p className="eyebrow" variants={{ hidden: { opacity: 0, y: reduceMotion ? 0 : 12 }, visible: { opacity: 1, y: 0 } }} transition={{ duration: reduceMotion ? 0 : 0.5 }}><span />{t('hero.eyebrow')}</motion.p>
            <motion.h1 variants={{ hidden: { opacity: 0, y: reduceMotion ? 0 : 20 }, visible: { opacity: 1, y: 0 } }} transition={{ duration: reduceMotion ? 0 : 0.65 }}>{t('hero.title')}</motion.h1>
            <motion.p className="hero-subtitle" variants={{ hidden: { opacity: 0, y: reduceMotion ? 0 : 14 }, visible: { opacity: 1, y: 0 } }} transition={{ duration: reduceMotion ? 0 : 0.55 }}>{t('hero.subtitle')}</motion.p>
            <motion.div className="hero-actions" variants={{ hidden: { opacity: 0, y: reduceMotion ? 0 : 12 }, visible: { opacity: 1, y: 0 } }} transition={{ duration: reduceMotion ? 0 : 0.5 }}>
              <Link className="button primary" to="/services">{t('hero.services')}<ArrowUpRight /></Link>
              <Link className="button secondary" to="/contact">{t('hero.project')}</Link>
            </motion.div>
          </motion.div>
          <motion.div className="hero-visual" aria-label={t('hero.visualLabel')}
            initial={{ opacity: 0, scale: reduceMotion ? 1 : 0.88 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: reduceMotion ? 0 : 1, delay: reduceMotion ? 0 : 0.15, ease: [0.22, 1, 0.36, 1] }}>
            <motion.div className="orbital orbital-one" animate={reduceMotion ? undefined : { rotate: [0, 360] }} transition={{ duration: 80, repeat: Infinity, ease: 'linear' }} />
            <motion.div className="orbital orbital-two" animate={reduceMotion ? undefined : { rotate: [38, -322] }} transition={{ duration: 100, repeat: Infinity, ease: 'linear' }} />
            <div className="orbital orbital-three" />
            <motion.div className="system-core" animate={reduceMotion ? undefined : { scale: [1, 1.025, 1] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}><div className="core-ring"/><div className="core-mark">M</div></motion.div>
            <span className="node node-one">01</span><span className="node node-two">02</span><span className="node node-three">06</span>
          </motion.div>
        </div>
      </section>

      <section className="section domains">
        <Reveal className="container">
          <div className="expertise-heading">
            <div>
              <p className="eyebrow">{t('home.domainsEyebrow')}</p>
              <h2>{t('home.domainsTitle')}</h2>
            </div>
            <div className="expertise-intro">
              <p>{t('home.domainsText')}</p>
              <Link className="text-link" to="/services">{t('hero.services')}<ArrowUpRight /></Link>
            </div>
          </div>
          <div className="expertise-grid">
            {services.map(service => {
              const Icon = icons[service.icon]
              return <motion.div className="expertise-grid-item" key={service.id} whileHover={reduceMotion ? undefined : { y: -6 }} transition={{ duration: 0.24 }}>
                <Link className="expertise-card" to={`/services#${service.id}`}>
                  <div className="expertise-card-top"><span>{service.number}</span><span className="expertise-icon"><Icon /></span></div>
                  <h3>{service.title[lang]}</h3>
                  <p>{service.description[lang]}</p>
                  <span className="expertise-card-link">{t('common.learn')}<ArrowUpRight /></span>
                </Link>
              </motion.div>
            })}
          </div>
        </Reveal>
      </section>

      <section className="section furniture-feature">
        <Reveal className="container feature-grid">
          <div className="feature-image">
            <img src="https://images.unsplash.com/photo-1558997519-83ea9252edf8?auto=format&fit=crop&w=1400&q=85" alt="Aménagement intérieur contemporain utilisé comme inspiration" loading="lazy" />
            <span>{t('common.statusInspiration')}</span>
          </div>
          <div className="feature-copy">
            <p className="eyebrow">{t('home.furnitureEyebrow')}</p><h2>{t('home.furnitureTitle')}</h2><p>{t('home.furnitureText')}</p>
            <Link className="text-link" to="/mobilier">{t('home.furnitureLink')}<ArrowUpRight /></Link>
          </div>
        </Reveal>
      </section>

      <section className="section innovation-feature">
        <Reveal className="container">
          <SectionHeading eyebrow={t('home.innovationEyebrow')} title={t('home.innovationTitle')} text={t('home.innovationText')} />
          <div className="innovation-grid">
            {[{icon:HousePlug,text:'Domotique'}, {icon:Radio,text:'IoT'}, {icon:Bot,text:'IA'}, {icon:Cpu,text:'Embarqué'}, {icon:Layers3,text:'Automatisation'}, {icon:Armchair,text:'Mobilier intelligent'}].map(({icon:Icon,text}, i) =>
              <Link to="/innovations" className="innovation-item" key={text}><span>0{i+1}</span><Icon /><strong>{text}</strong></Link>)}
          </div>
        </Reveal>
      </section>

      <section className="cta-section"><Reveal className="container cta-inner"><div><p className="eyebrow">Projet sur mesure</p><h2>{t('home.contactTitle')}</h2><p>{t('home.contactText')}</p></div><Link className="button primary" to="/contact">{t('home.contactButton')}<ArrowUpRight /></Link></Reveal></section>
    </>
  )
}
