import { ArrowLeft } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { Seo } from '../components/common/Seo'
export default function NotFound(){const {t}=useTranslation();return <><Seo title="404" description={t('notFound.text')} path="/404"/><section className="not-found"><p className="eyebrow">{t('notFound.eyebrow')}</p><h1>{t('notFound.title')}</h1><p>{t('notFound.text')}</p><Link className="button secondary" to="/"><ArrowLeft />{t('notFound.home')}</Link></section></>}
