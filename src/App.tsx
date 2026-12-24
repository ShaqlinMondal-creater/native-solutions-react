import { useEffect, useRef, useState, type MouseEvent } from 'react'
import BrandIntro from './components/BrandIntro'
import ContactSection from './components/ContactSection'
import FeaturedProjectsSection from './components/FeaturedProjectsSection'
import HeroSection from './components/HeroSection'
import ProcessSection from './components/ProcessSection'
import ServicesSection from './components/ServicesSection'
import SiteFooter from './components/SiteFooter'
import SiteNavigation from './components/SiteNavigation'
import TechnologyStackSection from './components/TechnologyStackSection'
import AboutPage from './pages/AboutPage'
import CaseStudyPage from './pages/CaseStudyPage'
import ContactPage from './pages/ContactPage'
import NotFoundPage from './pages/NotFoundPage'
import ServiceDetailPage from './pages/ServiceDetailPage'
import ServicesPage from './pages/ServicesPage'
import WorkPage from './pages/WorkPage'
import { getProjectBySlug } from './data/projects'
import { getServiceBySlug } from './data/services'
import { usePageMotion } from './hooks/usePageMotion'
import './App.css'
import './pages/Pages.css'

type RouteState = {
  href: string
  restoreY: number | null
}

function currentHref() {
  return `${window.location.pathname}${window.location.search}${window.location.hash}`
}

function routeSegments(pathname: string) {
  try {
    return pathname.split('/').filter(Boolean).map((segment) => decodeURIComponent(segment))
  } catch {
    return ['__invalid_route__']
  }
}

function getHashTarget(hash: string) {
  try {
    return document.getElementById(decodeURIComponent(hash.slice(1)))
  } catch {
    return null
  }
}

function getPage(pathname: string) {
  const [section, slug, extra] = routeSegments(pathname)
  if (!section) return { component: 'home' as const }
  if (section === 'services' && !slug) return { component: 'services' as const }
  if (section === 'services' && slug && !extra) {
    const service = getServiceBySlug(slug)
    return service ? { component: 'service-detail' as const, service } : { component: 'not-found' as const }
  }
  if (section === 'work' && !slug) return { component: 'work' as const }
  if (section === 'work' && slug && !extra) {
    const project = getProjectBySlug(slug)
    return project ? { component: 'case-study' as const, project } : { component: 'not-found' as const }
  }
  if (section === 'about' && !slug) return { component: 'about' as const }
  if (section === 'contact' && !slug) return { component: 'contact' as const }
  return { component: 'not-found' as const }
}

function getPageMeta(page: ReturnType<typeof getPage>) {
  switch (page.component) {
    case 'home':
      return {
        title: 'Native Solutions — Digital Engineering Studio',
        description: 'Websites, custom software, SaaS and internal systems shaped around business requirements and the people who use them.',
      }
    case 'services':
      return {
        title: 'Digital Engineering Services | Native Solutions',
        description: 'Explore digital products and development services shaped around business needs, from public websites to operational software.',
      }
    case 'service-detail':
      return {
        title: `${page.service.title} | Native Solutions`,
        description: page.service.description,
      }
    case 'work':
      return {
        title: 'Our Work | Native Solutions',
        description: "Explore independent projects, professional development work by Shaqlin Mondal and Native Solutions' studio projects, with original context and contribution.",
      }
    case 'case-study':
      return {
        title: `${page.project.title} | Work | Native Solutions`,
        description: page.project.shortDescription,
      }
    case 'about':
      return {
        title: 'About Native Solutions | Digital Engineering Studio',
        description: 'Native Solutions is an independent digital engineering studio focused on websites, custom software and connected business systems.',
      }
    case 'contact':
      return {
        title: 'Project Enquiry | Native Solutions',
        description: 'Review the information that can help shape your project scope. Online project enquiries are not open yet.',
      }
    case 'not-found':
      return {
        title: 'Page Not Found | Native Solutions',
        description: 'The requested Native Solutions page could not be found.',
      }
  }
}

function App() {
  const pageRef = useRef<HTMLDivElement>(null)
  const [route, setRoute] = useState<RouteState>(() => ({
    href: currentHref(),
    restoreY: 0,
  }))
  const url = new URL(route.href, window.location.origin)
  const pathname = url.pathname.replace(/\/+$/, '') || '/'
  const page = getPage(pathname)
  const previousPathname = useRef(pathname)

  usePageMotion(pageRef, route.href)

  useEffect(() => {
    window.history.scrollRestoration = 'manual'
    const onPopState = () => {
      setRoute({
        href: currentHref(),
        restoreY: typeof window.history.state?.scrollY === 'number'
          ? window.history.state.scrollY
          : 0,
      })
    }
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  useEffect(() => {
    const meta = getPageMeta(page)
    const shouldFocusPageHeading = previousPathname.current !== pathname
    previousPathname.current = pathname
    document.title = meta.title
    document.querySelector<HTMLMetaElement>('meta[name="description"]')?.setAttribute('content', meta.description)
    document.querySelector<HTMLLinkElement>('link[rel="canonical"]')?.setAttribute(
      'href',
      `${window.location.origin}${pathname}`,
    )

    let frame = 0
    frame = window.requestAnimationFrame(() => {
      if (shouldFocusPageHeading) {
        document.querySelector<HTMLElement>('main h1')?.focus({ preventScroll: true })
      }
      if (url.hash) {
        const target = getHashTarget(url.hash)
        target?.scrollIntoView({ behavior: 'auto' })
      } else {
        window.scrollTo(0, route.restoreY ?? 0)
      }
    })
    return () => window.cancelAnimationFrame(frame)
  }, [page, pathname, route.href, route.restoreY, url.hash])

  const handleAppClick = (event: MouseEvent<HTMLDivElement>) => {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      !(event.target instanceof Element)
    ) {
      return
    }

    const anchor = event.target.closest('a[href]')
    if (!(anchor instanceof HTMLAnchorElement)) return
    if (anchor.hasAttribute('download') || anchor.target === '_blank') return

    const destination = new URL(anchor.href)
    if (destination.origin !== window.location.origin) return
    if (
      destination.pathname === window.location.pathname &&
      destination.hash &&
      destination.search === window.location.search
    ) {
      return
    }

    event.preventDefault()
    window.history.replaceState(
      { ...window.history.state, scrollY: window.scrollY },
      '',
    )
    window.history.pushState({ scrollY: 0 }, '', destination.href)
    setRoute({ href: currentHref(), restoreY: 0 })
  }

  return (
    <div className="site-shell" onClick={handleAppClick} ref={pageRef}>
      <BrandIntro />
      <SiteNavigation currentHash={url.hash} pathname={pathname} />
      <main>
        {page.component === 'home' && (
          <>
            <HeroSection />
            <ServicesSection />
            <FeaturedProjectsSection />
            <TechnologyStackSection />
            <ProcessSection />
            <ContactSection />
          </>
        )}
        {page.component === 'services' && <ServicesPage />}
        {page.component === 'service-detail' && <ServiceDetailPage service={page.service} />}
        {page.component === 'work' && <WorkPage />}
        {page.component === 'case-study' && <CaseStudyPage project={page.project} />}
        {page.component === 'about' && <AboutPage />}
        {page.component === 'contact' && <ContactPage />}
        {page.component === 'not-found' && <NotFoundPage />}
      </main>
      <SiteFooter />
    </div>
  )
}

export default App
