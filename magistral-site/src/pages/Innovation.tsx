import { ArrowUpRight, Bot, Cpu, HousePlug, Radio, Ruler, Workflow } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { PageHero } from '../components/common/PageHero'
import { SectionHeading } from '../components/common/SectionHeading'
import { Seo } from '../components/common/Seo'
import { motion, useReducedMotion } from 'motion/react'
import { Reveal } from '../components/common/Reveal'

export default function Innovation() {
  const { t } = useTranslation()
  const reduceMotion = useReducedMotion()
  const items = [
    [HousePlug,'Domotique','Automatiser les équipements et les scénarios d’usage.'],
    [Radio,'IoT','Relier les objets à des données utiles et à des interfaces de supervision.'],
    [Bot,'Intelligence artificielle','Explorer des assistants et intégrations adaptés à des besoins précis.'],
    [Cpu,'Systèmes embarqués','Concevoir des prototypes avec capteurs, microcontrôleurs et commandes locales.'],
    [Workflow,'Automatisation','Simplifier les interactions répétitives entre systèmes et équipements.'],
    [Ruler,'Mobilier intelligent','Étudier des usages intégrés au mobilier sans transformer le concept en produit commercialisé.'],
  ] as const
  return <>
    <Seo title={t('innovations.title')} description={t('innovations.intro')} path="/innovations" />
    <div className="innovation-page">
      <PageHero eyebrow={t('innovations.eyebrow')} title={t('innovations.title')} text={t('innovations.intro')} />
      <section className="section"><div className="container">
        <SectionHeading eyebrow={t('innovations.eyebrow')} title={t('innovations.title')} />
        <div className="innovation-detail-grid">{items.map(([Icon,title,text],index)=><motion.article key={title}
          initial={{ opacity:0, y:reduceMotion ? 0 : 16 }}
          whileInView={{ opacity:1, y:0 }}
          viewport={{ once:true, amount:.2 }}
          transition={{ duration:reduceMotion ? 0 : .45, delay:reduceMotion ? 0 : index*.06 }}
          whileHover={reduceMotion ? undefined : { y:-4 }}>
          <Icon /><h2>{title}</h2><p>{text}</p>
        </motion.article>)}</div>
        <Reveal><div className="experiment-banner"><div><p className="eyebrow">Projets expérimentaux</p><h2>Tester une idée avant de la transformer en solution.</h2><p>Les projets présentés dans cette section peuvent être au stade de concept ou de prototype. Ils ne constituent pas une offre commerciale vérifiée.</p></div><Link className="button secondary" to="/contact">Échanger sur une expérimentation<ArrowUpRight /></Link></div></Reveal>
      </div></section>
    </div>
  </>
}
