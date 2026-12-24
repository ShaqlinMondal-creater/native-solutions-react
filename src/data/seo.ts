import { getProjectBySlug, getPublishedProjects } from './projects'
import { getServiceBySlug, services } from './services'

export const defaultSiteUrl = 'https://native-solutions-react.vercel.app'

export type SeoMetadata = {
  title: string
  description: string
  canonical: string
  robots: string
  openGraphType: 'website' | 'article'
  image?: string
  imageAlt?: string
  structuredData: Record<string, unknown>
}

const staticPages: Record<string, Pick<SeoMetadata, 'title' | 'description'>> = {
  '/': {
    title: 'Native Solutions | Digital Engineering Studio',
    description:
      'Websites, custom software, SaaS and internal systems shaped around business requirements and the people who use them.',
  },
  '/services': {
    title: 'Digital Engineering Services | Native Solutions',
    description:
      'Explore digital products and development services shaped around business needs, from public websites to operational software.',
  },
  '/work': {
    title: 'Our Work | Native Solutions',
    description:
      "Explore independent projects, professional development work by Shaqlin Mondal and Native Solutions' studio projects, with original context and contribution.",
  },
  '/about': {
    title: 'About Native Solutions | Digital Engineering Studio',
    description:
      'Native Solutions is an independent digital engineering studio focused on websites, custom software and connected business systems.',
  },
  '/contact': {
    title: 'Project Enquiry | Native Solutions',
    description:
      'Review the information that can help shape your project scope. Online project enquiries are not open yet.',
  },
}

function normalizePath(pathname: string) {
  const path = pathname.split(/[?#]/, 1)[0] || '/'
  return path.length > 1 ? path.replace(/\/+$/, '') : '/'
}

function joinUrl(siteUrl: string, pathname: string) {
  return `${siteUrl.replace(/\/+$/, '')}${pathname === '/' ? '/' : pathname}`
}

function imageUrl(siteUrl: string, path?: string) {
  if (!path) return undefined
  try {
    return new URL(path, `${siteUrl.replace(/\/+$/, '')}/`).toString()
  } catch {
    return undefined
  }
}

export function getSiteUrl(configuredUrl?: string) {
  const value = configuredUrl?.trim() || import.meta.env.VITE_SITE_URL?.trim() || defaultSiteUrl
  return value.replace(/\/+$/, '')
}

export function getPublicSeoPaths() {
  return [
    '/',
    '/services',
    ...services.map((service) => `/services/${service.slug}`),
    '/work',
    ...getPublishedProjects().map((project) => `/work/${project.slug}`),
    '/about',
    '/contact',
  ]
}

export function getSeoMetadata(pathname: string, configuredUrl?: string): SeoMetadata {
  const path = normalizePath(pathname)
  const siteUrl = getSiteUrl(configuredUrl)
  let page = staticPages[path]
  let image: string | undefined
  let imageAlt: string | undefined
  let openGraphType: SeoMetadata['openGraphType'] = 'website'
  let mainEntity: Record<string, unknown> | undefined

  const segments = path.split('/').filter(Boolean)
  if (!page && segments.length === 2 && segments[0] === 'services') {
    const service = getServiceBySlug(segments[1])
    if (service) {
      page = {
        title: `${service.title} | Services | Native Solutions`,
        description: service.description,
      }
      mainEntity = {
        '@type': 'Service',
        name: service.title,
        description: service.description,
        serviceType: service.title,
        provider: { '@id': `${siteUrl}/#organization` },
      }
    }
  }
  if (!page && segments.length === 2 && segments[0] === 'work') {
    const project = getProjectBySlug(segments[1])
    if (project) {
      page = {
        title: `${project.title} | Project Case Study | Native Solutions`,
        description: project.shortDescription,
      }
      image = imageUrl(siteUrl, project.coverImage ?? project.thumbnail)
      imageAlt = project.title
      openGraphType = 'article'
      mainEntity = {
        '@type': 'CreativeWork',
        name: project.title,
        description: project.shortDescription,
        genre: project.category,
        url: joinUrl(siteUrl, path),
        ...(image ? { image } : {}),
      }
    }
  }
  if (!page) {
    page = {
      title: 'Page Not Found | Native Solutions',
      description: 'The address may have changed, or the project or page may no longer be available.',
    }
  }

  const canonical = joinUrl(siteUrl, path)
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${siteUrl}/#organization`,
        name: 'Native Solutions',
        description:
          'Independent digital engineering studio for websites, software and connected business systems.',
        url: siteUrl,
      },
      {
        '@type': 'WebSite',
        '@id': `${siteUrl}/#website`,
        name: 'Native Solutions',
        url: siteUrl,
        publisher: { '@id': `${siteUrl}/#organization` },
      },
      {
        '@type': 'WebPage',
        '@id': `${canonical}#webpage`,
        name: page.title,
        description: page.description,
        url: canonical,
        isPartOf: { '@id': `${siteUrl}/#website` },
        ...(mainEntity ? { mainEntity } : {}),
      },
    ],
  }

  return {
    ...page,
    canonical,
    robots: 'noindex, follow',
    openGraphType,
    ...(image ? { image, imageAlt } : {}),
    structuredData,
  }
}

function escapeAttribute(value: string) {
  return value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
}

export function renderSeoHead(metadata: SeoMetadata) {
  const tags = [
    `<title>${escapeAttribute(metadata.title)}</title>`,
    `<meta name="description" content="${escapeAttribute(metadata.description)}" />`,
    `<meta name="robots" content="${metadata.robots}" />`,
    `<meta name="googlebot" content="${metadata.robots}" />`,
    `<link rel="canonical" href="${escapeAttribute(metadata.canonical)}" />`,
    `<meta property="og:type" content="${metadata.openGraphType}" />`,
    '<meta property="og:site_name" content="Native Solutions" />',
    `<meta property="og:title" content="${escapeAttribute(metadata.title)}" />`,
    `<meta property="og:description" content="${escapeAttribute(metadata.description)}" />`,
    `<meta property="og:url" content="${escapeAttribute(metadata.canonical)}" />`,
    `<meta name="twitter:card" content="${metadata.image ? 'summary_large_image' : 'summary'}" />`,
    `<meta name="twitter:title" content="${escapeAttribute(metadata.title)}" />`,
    `<meta name="twitter:description" content="${escapeAttribute(metadata.description)}" />`,
  ]
  if (metadata.image) {
    tags.push(
      `<meta property="og:image" content="${escapeAttribute(metadata.image)}" />`,
      `<meta property="og:image:alt" content="${escapeAttribute(metadata.imageAlt ?? metadata.title)}" />`,
      `<meta name="twitter:image" content="${escapeAttribute(metadata.image)}" />`,
      `<meta name="twitter:image:alt" content="${escapeAttribute(metadata.imageAlt ?? metadata.title)}" />`,
    )
  }
  const structuredData = JSON.stringify(metadata.structuredData).replace(/</g, '\\u003c')
  tags.push(`<script type="application/ld+json">${structuredData}</script>`)
  return tags.join('\n    ')
}

export function applySeoMetadata(metadata: SeoMetadata) {
  document.title = metadata.title
  const head = document.head
  head.querySelectorAll('[data-native-seo]').forEach((element) => element.remove())

  const rendered = renderSeoHead(metadata)
  const template = document.createElement('template')
  template.innerHTML = rendered
  template.content.querySelectorAll<HTMLElement>('[data-native-seo]').forEach((element) => {
    element.remove()
  })
  for (const element of template.content.children) {
    const tag = element.tagName.toLowerCase()
    const key = tag === 'title'
      ? 'title'
      : tag === 'link'
        ? `link[rel="${element.getAttribute('rel')}"]`
        : tag === 'script'
          ? 'script[type="application/ld+json"]'
          : `${tag}[${element.hasAttribute('property') ? 'property' : 'name'}="${element.getAttribute('property') ?? element.getAttribute('name')}"]`
    head.querySelector(key)?.remove()
    const clone = element.cloneNode(true) as HTMLElement
    clone.setAttribute('data-native-seo', '')
    head.append(clone)
  }
}
