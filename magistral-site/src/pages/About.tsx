import { useTranslation } from 'react-i18next'
import { PageHero } from '../components/common/PageHero'
import { SectionHeading } from '../components/common/SectionHeading'
import { Seo } from '../components/common/Seo'

export default function About() {
  const { t } = useTranslation()
  const values = ['Innovation','Précision','Créativité','Fiabilité','Adaptabilité','Qualité']
  return <>
    <Seo title={t('about.title')} description={t('about.intro')} path="/about" />
    <PageHero eyebrow={t('about.eyebrow')} title={t('about.title')} text={t('about.intro')} />
    <section className="section"><div className="container content-grid">
      <SectionHeading eyebrow={t('about.historyTitle')} title={t('about.historyTitle')} text={t('about.historyText')} />
      <div className="principle-panel"><span>01</span><h2>{t('about.visionTitle')}</h2><p>{t('about.visionText')}</p></div>
      <div className="principle-panel"><span>02</span><h2>{t('about.missionTitle')}</h2><p>{t('about.missionText')}</p></div>
    </div></section>
    <section className="section values-section"><div className="container">
      <SectionHeading eyebrow={t('about.valuesTitle')} title={t('about.valuesTitle')} />
      <div className="values-grid">{values.map((value,i)=><article key={value}><span>0{i+1}</span><h3>{value}</h3></article>)}</div>
    </div></section>
    <section className="section"><div className="container method-banner"><SectionHeading eyebrow={t('about.methodTitle')} title={t('about.methodText')} text={t('about.historyText')} /></div></section>
  </>
}
