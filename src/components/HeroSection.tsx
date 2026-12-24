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
      moveX(normalizedX * 14)
      moveY(normalizedY * 10)
      tiltX(normalizedY * -5)
      tiltY(normalizedX * 7)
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
    <>
      <style>{`
        .hero-visual {
          perspective: 900px;
        }
        .hero-artwork {
          transform-style: preserve-3d;
          will-change: transform;
        }
        .static-emblem {
          animation: hero-ambient-breathe 9s ease-in-out infinite;
        }
        .hero-metal-reflection {
          opacity: 0;
          animation: hero-metal-reflection 7s 1.4s ease-in-out infinite;
        }
        @keyframes hero-ambient-breathe {
          0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
          50% { transform: translate3d(0, -3px, 8px) scale(1.008); }
        }
        @keyframes hero-metal-reflection {
          0%, 18% { opacity: 0; transform: translateX(-52px); }
          28% { opacity: .38; }
          46% { opacity: .18; }
          58%, 100% { opacity: 0; transform: translateX(52px); }
        }
        @media (hover: none), (pointer: coarse) {
          .static-emblem {
            animation-duration: 11s;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .hero-artwork,
          .static-emblem,
          .hero-metal-reflection {
            animation: none !important;
            transform: none !important;
          }
        }
      `}</style>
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
          <div aria-hidden="true" className="visual-floor" />
          <div
            aria-label="Native Solutions emblem"
            className="hero-artwork"
            role="img"
          >
            <svg
              aria-hidden="true"
              className="static-emblem"
              viewBox="0 0 100 100"
            >
              <defs>
                <linearGradient id="hero-titanium" x1="13" y1="18" x2="88" y2="82" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#ffffff" />
                  <stop offset=".42" stopColor="#78828f" />
                  <stop offset=".68" stopColor="#e7ebef" />
                  <stop offset="1" stopColor="#9098a4" />
                </linearGradient>
                <linearGradient id="hero-blue-reflection" x1="0" x2="1">
                  <stop stopColor="#254bff" stopOpacity="0" />
                  <stop offset=".5" stopColor="#5574ff" stopOpacity=".46" />
                  <stop offset="1" stopColor="#254bff" stopOpacity="0" />
                </linearGradient>
                <mask id="hero-logo-mask" maskUnits="userSpaceOnUse" x="10" y="10" width="80" height="80">
                  <path d="M17 76V24l34 52V24" fill="none" stroke="#fff" strokeWidth="5.6" strokeLinecap="square" strokeLinejoin="bevel" />
                  <path d="M83 31c-7-8-16-11-25-10-12 1-19 8-19 16 0 17 35 10 35 26 0 9-9 16-21 17-11 0-19-4-25-11" fill="none" stroke="#fff" strokeWidth="5.6" strokeLinecap="round" strokeLinejoin="round" />
                </mask>
              </defs>
              <path d="M17 76V24l34 52V24" fill="none" stroke="url(#hero-titanium)" strokeWidth="5.6" strokeLinecap="square" strokeLinejoin="bevel" />
              <path d="M83 31c-7-8-16-11-25-10-12 1-19 8-19 16 0 17 35 10 35 26 0 9-9 16-21 17-11 0-19-4-25-11" fill="none" stroke="url(#hero-titanium)" strokeWidth="5.6" strokeLinecap="round" strokeLinejoin="round" />
              <rect className="hero-metal-reflection" width="34" height="80" x="-12" y="10" fill="url(#hero-blue-reflection)" mask="url(#hero-logo-mask)" />
            </svg>
          </div>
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
    </>
  )
}

export default HeroSection
