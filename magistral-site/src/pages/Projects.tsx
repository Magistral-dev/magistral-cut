import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { projects, type ProjectCategory } from '../data/projects'
import { PageHero } from '../components/common/PageHero'
import { Seo } from '../components/common/Seo'
import { motion, useReducedMotion } from 'motion/react'
import { Reveal } from '../components/common/Reveal'

export default function Projects() {
  const { t, i18n } = useTranslation()
  const lang = i18n.language.startsWith('en') ? 'en' : 'fr'
  const reduceMotion = useReducedMotion()
  const [filter,setFilter] = useState<'all'|ProjectCategory>('all')
  const visible = filter === 'all' ? projects : projects.filter(project => project.category === filter)
  const categories: ('all'|ProjectCategory)[] = ['all','software','network','security','automation','iot','furniture']
  return <>
    <Seo title={t('projects.title')} description={t('projects.intro')} path="/realisations" />
    <PageHero eyebrow={t('projects.eyebrow')} title={t('projects.title')} text={t('projects.intro')} />
    <section className="section"><div className="container">
      <div className="filters" aria-label="Filtres du portfolio">
        {categories.map(category => <button type="button" className={filter===category?'active':''} onClick={()=>setFilter(category)} key={category}>{category==='all'?t('projects.all'):t(`projects.categories.${category}`)}</button>)}
      </div>
      {visible.length ? <Reveal className="project-grid">{visible.map((project,index) =>
        <motion.article className="project-card" key={project.id}
          initial={{ opacity: 0, y: reduceMotion ? 0 : 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.4, delay: reduceMotion ? 0 : index * 0.07 }}
          whileHover={reduceMotion ? undefined : { y: -5 }}>
          <div className="project-image"><img src={project.image} alt={project.title[lang]} loading="lazy" /><span>{t(`common.status${project.status.charAt(0).toUpperCase()+project.status.slice(1)}`)}</span></div>
          <div><p>{t(`projects.categories.${project.category}`)}</p><h2>{project.title[lang]}</h2><p>{project.description[lang]}</p></div>
        </motion.article>)}</Reveal> : <div className="empty-state">{t('common.noProjects')}</div>}
    </div></section>
  </>
}
