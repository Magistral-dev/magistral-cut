import { ArrowUpRight, Armchair, Code2, Cpu, HousePlug, Network, ShieldCheck } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { services } from '../data/services'
import { PageHero } from '../components/common/PageHero'
import { Seo } from '../components/common/Seo'
import { Reveal } from '../components/common/Reveal'

const icons = { code:Code2, network:Network, shield:ShieldCheck, home:HousePlug, cpu:Cpu, furniture:Armchair }

export default function Services() {
  const { t, i18n } = useTranslation()
  const lang = i18n.language.startsWith('en') ? 'en' : 'fr'
  return <>
    <Seo title={t('services.title')} description={t('services.intro')} path="/services" />
    <PageHero eyebrow={t('services.eyebrow')} title={t('services.title')} text={t('services.intro')} />
    <section className="section"><div className="container service-list">
      {services.map(service => {
        const Icon = icons[service.icon]
        return <Reveal key={service.id} distance={24}>
          <article className="service-row" id={service.id}>
            <div className="service-index"><span>{service.number}</span><Icon /></div>
            <div className="service-main"><h2>{service.title[lang]}</h2><p>{service.description[lang]}</p>
              <div className="offerings">{service.offerings[lang].map(item => <span key={item}>{item}</span>)}</div>
            </div>
            <div className="service-detail"><div><small>{lang === 'fr' ? 'Répond à' : 'Addresses'}</small><p>{service.problems[lang]}</p></div><div><small>{lang === 'fr' ? 'Bénéfice' : 'Benefit'}</small><p>{service.benefit[lang]}</p></div>
              <Link className="text-link" to="/contact">{t('services.cta')}<ArrowUpRight /></Link>
            </div>
          </article>
        </Reveal>
      })}
    </div></section>
  </>
}
