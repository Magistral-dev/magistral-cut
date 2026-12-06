import { ArrowUpRight } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { PageHero } from '../components/common/PageHero'
import { SectionHeading } from '../components/common/SectionHeading'
import { Seo } from '../components/common/Seo'
import { motion, useReducedMotion } from 'motion/react'
import { Reveal } from '../components/common/Reveal'

const images = [
  ['Dressing contemporain','https://images.unsplash.com/photo-1558997519-83ea9252edf8?auto=format&fit=crop&w=1000&q=85'],
  ['Rangements sur mesure','https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1000&q=85'],
  ['Mobilier de salon','https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1000&q=85'],
  ['Aménagement fonctionnel','https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1000&q=85'],
]

export default function Furniture() {
  const { t } = useTranslation()
  const reduceMotion = useReducedMotion()
  const categories = ['Dressings','Placards','Penderies','Coiffeuses','Commodes','Meubles TV','Rangements personnalisés','Mobilier connecté']
  return <>
    <Seo title={t('furniture.title')} description={t('furniture.intro')} path="/mobilier" />
    <PageHero eyebrow={t('furniture.eyebrow')} title={t('furniture.title')} text={t('furniture.intro')} />
    <section className="section"><div className="container">
      <SectionHeading eyebrow={t('common.conceptLabel')} title={t('furniture.galleryTitle')} />
      <div className="furniture-chips">{categories.map(category=><span key={category}>{category}</span>)}</div>
      <Reveal className="furniture-grid">{images.map(([title,image],index)=>
        <motion.article className="furniture-card" key={title}
          initial={{ opacity:0, y:reduceMotion ? 0 : 18 }}
          whileInView={{ opacity:1, y:0 }}
          viewport={{ once:true, amount:.15 }}
          transition={{ duration:reduceMotion ? 0 : .45, delay:reduceMotion ? 0 : index*.07 }}
          whileHover={reduceMotion ? undefined : { y:-5 }}>
          <div><img src={image} alt={`${title} - inspiration`} loading="lazy" /><span>{t('common.statusInspiration')}</span></div><h2>{title}</h2><Link className="text-link" to="/contact">{t('common.quote')}<ArrowUpRight /></Link>
        </motion.article>)}</Reveal>
    </div></section>
    <section className="section process-section"><div className="container">
      <SectionHeading eyebrow={t('furniture.eyebrow')} title={t('furniture.processTitle')} />
      <ol className="process-list">{(t('furniture.steps',{returnObjects:true}) as string[]).map((step,i)=><Reveal key={step} delay={i*.04}><li><span>0{i+1}</span><strong>{step}</strong></li></Reveal>)}</ol>
    </div></section>
  </>
}
