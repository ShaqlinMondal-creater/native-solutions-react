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
import { applySeoMetadata, getSeoMetadata } from './data/seo'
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

function getSeoPath(page: ReturnType<typeof getPage>, pathname: string) {
  if (page.component === 'service-detail') return `/services/${page.service.slug}`
  if (page.component === 'case-study') return `/work/${page.project.slug}`
  if (page.component === 'not-found') return pathname
  return page.component === 'home' ? '/' : `/${page.component}`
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
  const seoMetadata = getSeoMetadata(getSeoPath(page, pathname))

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
    const shouldFocusPageHeading = previousPathname.current !== pathname
    previousPathname.current = pathname
    applySeoMetadata(seoMetadata)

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
  }, [page, pathname, route.href, route.restoreY, seoMetadata, url.hash])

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
