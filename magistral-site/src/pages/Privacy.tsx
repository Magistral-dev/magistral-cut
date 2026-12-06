import { useTranslation } from 'react-i18next'
import { PageHero } from '../components/common/PageHero'
import { Seo } from '../components/common/Seo'
export default function Privacy(){const {t}=useTranslation();return <><Seo title={t('privacy.title')} description={t('privacy.body')} path="/confidentialite"/><PageHero eyebrow="MAGISTRAL" title={t('privacy.title')} text={t('privacy.body')}/></>}
