import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import { AppRoutes } from './AppRoutes'
import { site } from './data/site'
import { t } from './i18n'

type RouteMeta = {
  readonly title: string
  readonly description: string
  readonly brandFirst?: boolean
}

const metaByPath: Record<string, RouteMeta> = {
  '/': {
    title: t('home.meta.title'),
    description: t('home.meta.description'),
    brandFirst: true,
  },
  '/praxis': {
    title: t('practice.meta.title'),
    description: t('practice.meta.description'),
  },
  '/leistungen': {
    title: t('services.meta.title'),
    description: t('services.meta.description'),
  },
  '/kontakt': {
    title: t('contact.meta.title'),
    description: t('contact.meta.description'),
  },
  '/termine': {
    title: t('appointments.meta.title'),
    description: t('appointments.meta.description'),
  },
  '/impressum': {
    title: t('legal.imprint.meta.title'),
    description: t('legal.imprint.meta.description'),
  },
  '/datenschutz': {
    title: t('legal.privacy.meta.title'),
    description: t('legal.privacy.meta.description'),
  },
}

const notFoundMeta: RouteMeta = {
  title: t('notFound.meta.title'),
  description: t('notFound.meta.description'),
}

export function render(url: string) {
  return renderToString(
    <StaticRouter location={url}>
      <AppRoutes />
    </StaticRouter>,
  )
}

export function getMeta(path: string): RouteMeta {
  return metaByPath[path] ?? notFoundMeta
}

export const siteInfo = {
  name: site.name,
  url: site.url,
  image: `${site.url}/og-image.png`,
}
