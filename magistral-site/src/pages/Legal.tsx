import { useTranslation } from 'react-i18next'
import { PageHero } from '../components/common/PageHero'
import { Seo } from '../components/common/Seo'
export default function Legal(){const {t}=useTranslation();return <><Seo title={t('legal.title')} description={t('legal.body')} path="/mentions-legales"/><PageHero eyebrow="MAGISTRAL" title={t('legal.title')} text={t('legal.body')}/></>}
