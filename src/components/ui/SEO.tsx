import { useEffect } from 'react'
import { siteConfig } from '@/data/siteConfig'

interface SEOProps {
  title?: string
  description?: string
  path?: string
}

export default function SEO({ title, description, path }: SEOProps) {
  useEffect(() => {
    document.title = title ? `${title} | ${siteConfig.shortName}` : `${siteConfig.shortName} | Portfolio`

    const metaDesc = document.querySelector('meta[name="description"]')
    if (metaDesc) {
      metaDesc.setAttribute('content', description || siteConfig.description)
    }

    const ogTitle = document.querySelector('meta[property="og:title"]')
    if (ogTitle) {
      ogTitle.setAttribute('content', title ? `${title} | ${siteConfig.shortName}` : `${siteConfig.shortName} | Portfolio`)
    }

    const ogDesc = document.querySelector('meta[property="og:description"]')
    if (ogDesc) {
      ogDesc.setAttribute('content', description || siteConfig.description)
    }

    const ogUrl = document.querySelector('meta[property="og:url"]')
    if (ogUrl) {
      ogUrl.setAttribute('content', path ? `${siteConfig.url}${path}` : siteConfig.url)
    }
  }, [title, description, path])

  return null
}
