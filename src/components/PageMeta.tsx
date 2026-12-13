import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { site } from '../data/site'
import { t } from '../i18n'

type PageMetaProps = {
  title: string
  description?: string
  noindex?: boolean
  brandFirst?: boolean
}

const imageFallback = '/og-image.png'
const imageWidth = '1200'
const imageHeight = '630'

function setMeta(attribute: 'name' | 'property', key: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(
    `meta[${attribute}="${key}"]`,
  )

  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attribute, key)
    document.head.appendChild(element)
  }

  element.content = content
}

function setCanonical(href: string) {
  let element = document.head.querySelector<HTMLLinkElement>(
    'link[rel="canonical"]',
  )

  if (!element) {
    element = document.createElement('link')
    element.rel = 'canonical'
    document.head.appendChild(element)
  }

  element.href = href
}

function removeCanonical() {
  document.head.querySelector('link[rel="canonical"]')?.remove()
}

export function PageMeta({
  title,
  description = t('meta.fallbackDescription'),
  noindex = false,
  brandFirst = false,
}: PageMetaProps) {
  const { pathname } = useLocation()

  useEffect(() => {
    const pageTitle = t(
      brandFirst ? 'meta.titlePatternBrandFirst' : 'meta.titlePattern',
      { page: title, name: site.name },
    )
    const path = pathname === '/' ? '/' : pathname.replace(/\/$/, '')
    const url = `${site.url}${path}`
    const image = `${site.url}${imageFallback}`

    document.title = pageTitle

    setMeta('name', 'description', description)
    setMeta('name', 'robots', noindex ? 'noindex,follow' : 'index,follow')

    setMeta('property', 'og:title', pageTitle)
    setMeta('property', 'og:description', description)
    setMeta('property', 'og:type', 'website')
    setMeta('property', 'og:site_name', site.name)
    setMeta('property', 'og:locale', 'de_DE')
    setMeta('property', 'og:url', url)
    setMeta('property', 'og:image', image)
    setMeta('property', 'og:image:width', imageWidth)
    setMeta('property', 'og:image:height', imageHeight)
    setMeta('property', 'og:image:alt', pageTitle)

    setMeta('name', 'twitter:card', 'summary_large_image')
    setMeta('name', 'twitter:title', pageTitle)
    setMeta('name', 'twitter:description', description)
    setMeta('name', 'twitter:image', image)

    if (noindex) {
      removeCanonical()
    } else {
      setCanonical(url)
    }
  }, [description, title, pathname, noindex, brandFirst])

  return null
}
