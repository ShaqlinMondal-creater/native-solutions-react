import { useRef } from 'react'
import BrandIntro from './components/BrandIntro'
import ContactSection from './components/ContactSection'
import HeroSection from './components/HeroSection'
import ProcessSection from './components/ProcessSection'
import ServicesSection from './components/ServicesSection'
import SiteFooter from './components/SiteFooter'
import SiteNavigation from './components/SiteNavigation'
import { usePageMotion } from './hooks/usePageMotion'
import './App.css'

function App() {
  const pageRef = useRef<HTMLDivElement>(null)
  usePageMotion(pageRef)

  return (
    <div className="site-shell" ref={pageRef}>
      <BrandIntro />
      <SiteNavigation />
      <main>
        <HeroSection />
        <ServicesSection />
        <ProcessSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </div>
  )
}

export default App
