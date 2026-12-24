import { useEffect, useRef } from 'react'
import { ArrowDown, ArrowRight } from 'lucide-react'
import { gsap } from 'gsap'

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
    const tiltX = gsap.quickTo(artwork, 'rotationX', {
      duration: 0.8,
      ease: 'power3.out',
    })
    const tiltY = gsap.quickTo(artwork, 'rotationY', {
      duration: 0.8,
      ease: 'power3.out',
    })

    const onPointerMove = (event: PointerEvent) => {
      const bounds = section.getBoundingClientRect()
      const normalizedX = (event.clientX - bounds.left) / bounds.width - 0.5
      const normalizedY = (event.clientY - bounds.top) / bounds.height - 0.5
      moveX(normalizedX * 9)
      moveY(normalizedY * 7)
      tiltX(normalizedY * -3.2)
      tiltY(normalizedX * 4.5)
    }
    const onPointerLeave = () => {
      moveX(0)
      moveY(0)
      tiltX(0)
      tiltY(0)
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
            Digital products, engineered for progress
          </p>
          <h1 className="hero-title" id="hero-title" tabIndex={-1}>
            <span>Engineering</span>
            <span>Digital experiences</span>
            <span className="hero-title-final">
              that move <em>businesses</em> forward.
            </span>
          </h1>
          <p className="hero-description">
            We design and build websites, web applications, SaaS platforms, and
            responsive digital products that help businesses move forward.
          </p>
          <div className="hero-actions">
            <a className="button button-primary magnetic" data-magnetic href="/contact">
              Start a project <ArrowRight aria-hidden="true" size={17} />
            </a>
            <a className="button button-secondary" href="/services">
              Explore our capabilities
            </a>
          </div>
          <p className="hero-note">
            <span className="live-indicator" />
            Thoughtfully engineered. Built for what’s next.
          </p>
        </div>

        <div className="hero-visual" ref={artworkRef}>
          <div
            aria-label="Layered previews of responsive websites, applications, and digital platforms"
            className="interface-stage"
            role="img"
          >
            <div aria-hidden="true" className="interface-orbit interface-orbit-one" />
            <div aria-hidden="true" className="interface-orbit interface-orbit-two" />

            <div className="interface-window interface-dashboard">
              <div className="window-bar">
                <span className="window-controls"><i /><i /><i /></span>
                <span className="window-address">native / platform</span>
                <span className="window-menu">•••</span>
              </div>
              <div className="dashboard-body">
                <aside className="dashboard-sidebar">
                  <span className="sidebar-mark">N</span>
                  <span className="sidebar-item is-current"><i /></span>
                  <span className="sidebar-item"><i /></span>
                  <span className="sidebar-item"><i /></span>
                  <span className="sidebar-item"><i /></span>
                  <span className="sidebar-foot"><i /></span>
                </aside>
                <div className="dashboard-main">
                  <div className="dashboard-heading">
                    <div>
                      <span className="ui-kicker">WORKSPACE</span>
                      <strong>Platform overview</strong>
                    </div>
                    <span className="ui-avatar">NS</span>
                  </div>
                  <div className="dashboard-summary">
                    <div className="summary-card summary-card-wide">
                      <span className="ui-kicker">SYSTEM HEALTH</span>
                      <span className="summary-line summary-line-long" />
                      <div className="summary-bars">
                        <i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i />
                      </div>
                    </div>
                    <div className="summary-card">
                      <span className="ui-kicker">ACTIVE WORKFLOWS</span>
                      <span className="summary-line" />
                      <span className="summary-line summary-line-short" />
                      <span className="summary-status"><i /> Running smoothly</span>
                    </div>
                  </div>
                  <div className="dashboard-lower">
                    <div className="activity-card">
                      <span className="ui-kicker">ACTIVITY</span>
                      <svg aria-hidden="true" viewBox="0 0 260 76" preserveAspectRatio="none">
                        <path className="chart-gridline" d="M0 16H260M0 40H260M0 64H260" />
                        <path className="chart-area" d="M0 58C20 52 24 59 42 46S69 50 86 37 109 43 128 29 154 42 174 23 205 35 222 16 243 24 260 7V76H0Z" />
                        <path className="chart-line" d="M0 58C20 52 24 59 42 46S69 50 86 37 109 43 128 29 154 42 174 23 205 35 222 16 243 24 260 7" />
                      </svg>
                    </div>
                    <div className="activity-list">
                      <span className="ui-kicker">RECENT ACTIVITY</span>
                      <span><i /> Interface updated</span>
                      <span><i /> New workflow added</span>
                      <span><i /> Integration connected</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="interface-window interface-commerce">
              <div className="commerce-image">
                <span className="commerce-art-shape" />
                <span className="commerce-art-line" />
                <span className="commerce-art-dot" />
              </div>
              <div className="commerce-copy">
                <span className="ui-kicker">DIGITAL STOREFRONT</span>
                <span className="commerce-title-line" />
                <span className="commerce-copy-line" />
              </div>
              <span className="commerce-action"><ArrowRight aria-hidden="true" size={13} /></span>
            </div>

            <div className="interface-window interface-mobile">
              <div className="mobile-speaker" />
              <div className="mobile-topline"><span>9:41</span><i /></div>
              <div className="mobile-brand"><i /> <span /></div>
              <div className="mobile-hero-art">
                <i /><i /><i />
              </div>
              <span className="mobile-title-line" />
              <span className="mobile-copy-line" />
              <span className="mobile-copy-line mobile-copy-short" />
              <span className="mobile-button" />
              <div className="mobile-nav"><i /><i /><i /></div>
            </div>

            <span aria-hidden="true" className="interface-caption">
              DIGITAL SYSTEMS <i /> BUILT TO SCALE
            </span>
          </div>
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
