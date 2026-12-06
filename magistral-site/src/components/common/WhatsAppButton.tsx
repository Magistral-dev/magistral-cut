import { MessageCircle } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { siteConfig, whatsappUrl } from '../../config/site'

export function WhatsAppButton() {
  const { t } = useTranslation()
  const label = siteConfig.whatsappNumberConfigured ? t('footer.whatsapp') : t('footer.whatsappUnavailable')
  return (
    <a className="whatsapp-float" href={whatsappUrl('Bonjour MAGISTRAL, je souhaite échanger au sujet de mon projet.')}
      target="_blank" rel="noreferrer" aria-label={label} title={label}>
      <MessageCircle aria-hidden="true" />
    </a>
  )
}
