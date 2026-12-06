import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'

export function Seo({ title, description, path='/' }: { title: string; description: string; path?: string }) {
  const { i18n } = useTranslation()
  useEffect(() => {
    document.title = `${title} | MAGISTRAL`
    const setMeta = (name: string, content: string) => {
      let element = document.querySelector<HTMLMetaElement>(`meta[name="${name}"]`)
      if (!element) { element = document.createElement('meta'); element.name = name; document.head.appendChild(element) }
      element.content = content
    }
    setMeta('description', description)
    setMeta('og:title', `${title} | MAGISTRAL`)
    setMeta('og:description', description)
    setMeta('og:type', 'website')
    setMeta('twitter:card', 'summary_large_image')
    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (!canonical) { canonical = document.createElement('link'); canonical.rel='canonical'; document.head.appendChild(canonical) }
    canonical.href = `${window.location.origin}${path}`
    document.documentElement.lang = i18n.language
  }, [title, description, path, i18n.language])
  return null
}
