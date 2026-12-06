import { useState, type FormEvent } from 'react'
import { z } from 'zod'
import { useTranslation } from 'react-i18next'
import { MapPin, Mail, Phone, ArrowUpRight } from 'lucide-react'
import { PageHero } from '../components/common/PageHero'
import { Seo } from '../components/common/Seo'
import { siteConfig, whatsappUrl } from '../config/site'

export default function Contact() {
  const { t } = useTranslation()
  const [errors,setErrors] = useState<Record<string,string>>({})
  const [loading,setLoading] = useState(false)
  const [success,setSuccess] = useState(false)

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (loading) return
    const form = new FormData(event.currentTarget)
    const schema = z.object({
      name:z.string().min(2),
      phone:z.string().min(6),
      email:z.email(),
      service:z.string().min(1),
      budget:z.string().optional(),
      description:z.string().min(20),
      privacy:z.literal('on'),
    })
    const result = schema.safeParse(Object.fromEntries(form.entries()))
    if (!result.success) {
      const next: Record<string,string> = {}
      result.error.issues.forEach(issue => {
        const field = issue.path[0] as string
        next[field] = t(`contact.errors.${field}`)
      })
      setErrors(next); setSuccess(false); return
    }
    setErrors({})
    setLoading(true)
    const data = result.data
    const message = `Bonjour MAGISTRAL,\n\nNom : ${data.name}\nTéléphone : ${data.phone}\nEmail : ${data.email}\nService : ${data.service}${data.budget ? `\nBudget : ${data.budget}` : ''}\n\nProjet :\n${data.description}`
    await new Promise(resolve => setTimeout(resolve, 350))
    setLoading(false); setSuccess(true)
    window.open(whatsappUrl(message), '_blank', 'noopener,noreferrer')
  }

  return <>
    <Seo title={t('contact.title')} description={t('contact.intro')} path="/contact" />
    <PageHero eyebrow={t('contact.eyebrow')} title={t('contact.title')} text={t('contact.intro')} />
    <section className="section"><div className="container contact-grid">
      <aside className="contact-details">
        <div><MapPin /><p><small>{t('contact.location')}</small>{siteConfig.address}</p></div>
        <div><Phone /><p><small>{t('contact.phone')}</small>{siteConfig.whatsappNumberConfigured ? <a href={whatsappUrl('Bonjour MAGISTRAL, je souhaite échanger au sujet de mon projet.')} target="_blank" rel="noreferrer">{siteConfig.phoneDisplay}</a> : t('contact.notConfigured')}</p></div>
        <div><Mail /><p><small>{t('contact.email')}</small>{siteConfig.email ? <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a> : t('contact.notConfigured')}</p></div>
      </aside>
      <form className="contact-form" onSubmit={submit} noValidate>
        <div className="form-grid">
          <label>{t('contact.name')}<input name="name" autoComplete="name" aria-invalid={Boolean(errors.name)} /></label>
          <label>{t('contact.phoneField')}<input name="phone" type="tel" autoComplete="tel" aria-invalid={Boolean(errors.phone)} /></label>
          <label>{t('contact.emailField')}<input name="email" type="email" autoComplete="email" aria-invalid={Boolean(errors.email)} /></label>
          <label>{t('contact.service')}<select name="service" defaultValue="" aria-invalid={Boolean(errors.service)}><option value="" disabled>—</option>{['Développement logiciel','Réseaux','Sécurité électronique','Domotique','IoT','Mobilier sur mesure'].map(value=><option key={value}>{value}</option>)}</select></label>
          <label className="full">{t('contact.budget')}<input name="budget" /></label>
          <label className="full">{t('contact.description')}<textarea name="description" rows={6} aria-invalid={Boolean(errors.description)} /></label>
        </div>
        {Object.entries(errors).map(([field,message])=><p className="field-error" key={field}>{message}</p>)}
        <label className="checkbox"><input name="privacy" type="checkbox" /> <span>{t('contact.privacy')}</span></label>
        {success && <p className="form-success" role="status">{t('contact.success')}</p>}
        <button className="button primary" type="submit" disabled={loading}>{loading?t('contact.submitting'):t('contact.submit')}<ArrowUpRight /></button>
      </form>
    </div></section>
  </>
}
