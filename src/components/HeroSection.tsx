import { useEffect, useRef } from 'react'
import { ArrowDown, ArrowRight } from 'lucide-react'
import { gsap } from 'gsap'
import HeroArtwork from './HeroArtwork'

function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const artworkRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    const artwork = artworkRef.current
    if (!section || !artwork) return
    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !window.matchMedia('(hover: hover) and (pointer: fine)').matches
    ) {
      return
    }

    const moveX = gsap.quickTo(artwork, 'x', {
      duration: 0.7,
      ease: 'power3.out',
    })
    const moveY = gsap.quickTo(artwork, 'y', {
      duration: 0.7,
      ease: 'power3.out',
    })

    const onPointerMove = (event: PointerEvent) => {
      const bounds = section.getBoundingClientRect()
      moveX(((event.clientX - bounds.left) / bounds.width - 0.5) * 18)
      moveY(((event.clientY - bounds.top) / bounds.height - 0.5) * 14)
    }
    const onPointerLeave = () => {
      moveX(0)
      moveY(0)
    }

    section.addEventListener('pointermove', onPointerMove, { passive: true })
    section.addEventListener('pointerleave', onPointerLeave, { passive: true })
    return () => {
      section.removeEventListener('pointermove', onPointerMove)
      section.removeEventListener('pointerleave', onPointerLeave)
      gsap.killTweensOf(artwork)
    }
  }, [])

  return (
    <section aria-labelledby="hero-title" className="hero-section" id="top" ref={sectionRef}>
      <div className="hero-grid page-container">
        <div className="hero-copy">
          <p className="eyebrow hero-eyebrow">
            <span className="eyebrow-rule" />
            Software engineering · Digital solutions
          </p>
          <h1 className="hero-title" id="hero-title">
            <span>Engineering</span>
            <span className="hero-title-second">
              Digital <em>Excellence.</em>
            </span>
          </h1>
          <p className="hero-description">
            We design and develop intelligent digital experiences, scalable
            software and modern business solutions.
          </p>
          <div className="hero-actions">
            <a className="button button-primary magnetic" data-magnetic href="#contact">
              Start a project <ArrowRight aria-hidden="true" size={17} />
            </a>
            <a className="button button-secondary" href="#services">
              Explore our capabilities
            </a>
          </div>
          <p className="hero-note">
            <span className="live-indicator" />
            Thoughtfully engineered. Built for what’s next.
          </p>
        </div>

        <div className="hero-visual" ref={artworkRef}>
          <div aria-hidden="true" className="visual-blue-halo" />
          <div aria-hidden="true" className="visual-floor" />
          <HeroArtwork />
          <span className="visual-coordinate" aria-hidden="true">
            NS — 01 / 04
          </span>
        </div>
      </div>
      <a aria-label="Scroll to services" className="scroll-cue" href="#services">
        <span>Scroll to discover</span>
        <ArrowDown aria-hidden="true" size={15} />
      </a>
    </section>
  )
}

export default HeroSection
