import { useEffect } from 'react'

interface SEOProps {
  title?: string
  description?: string
  path?: string
}

export default function SEO({ title, description, path }: SEOProps) {
  useEffect(() => {
    const defaults = {
      title: 'Portfolio | Full-Stack Developer',
      description: 'Full-Stack Developer & Software Engineer specializing in modern web applications.',
      url: 'https://portfolio.dev',
    }

    document.title = title
      ? `${title} | Portfolio`
      : defaults.title

    const metaDesc = document.querySelector('meta[name="description"]')
    if (metaDesc) {
      metaDesc.setAttribute('content', description || defaults.description)
    }

    const ogTitle = document.querySelector('meta[property="og:title"]')
    if (ogTitle) {
      ogTitle.setAttribute('content', title || defaults.title)
    }

    const ogDesc = document.querySelector('meta[property="og:description"]')
    if (ogDesc) {
      ogDesc.setAttribute('content', description || defaults.description)
    }

    const ogUrl = document.querySelector('meta[property="og:url"]')
    if (ogUrl) {
      ogUrl.setAttribute('content', path ? `${defaults.url}${path}` : defaults.url)
    }
  }, [title, description, path])

  return null
}
