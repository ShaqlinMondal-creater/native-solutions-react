import { useEffect, type RefObject } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger)

export function usePageMotion(
  rootRef: RefObject<HTMLElement | null>,
  routeKey?: string,
) {
  useEffect(() => {
    const root = rootRef.current
    if (!root || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }

    const lenis = new Lenis({
      anchors: true,
      lerp: 0.09,
      wheelMultiplier: 0.9,
    })
    const updateScrollTrigger = () => ScrollTrigger.update()
    lenis.on('scroll', updateScrollTrigger)

    let frame = 0
    const raf = (time: number) => {
      lenis.raf(time)
      frame = window.requestAnimationFrame(raf)
    }
    frame = window.requestAnimationFrame(raf)

    const responsiveAnimations = gsap.matchMedia()
    const effectCleanups: Array<() => void> = []
    const context = gsap.context(() => {
      root.querySelectorAll<HTMLElement>('[data-reveal]').forEach((element) => {
        const trigger = ScrollTrigger.create({
          once: true,
          onEnter: () => {
            const reveal = gsap.fromTo(
              element,
              { autoAlpha: 0, y: 28 },
              {
                autoAlpha: 1,
                duration: 0.85,
                ease: 'power3.out',
                y: 0,
              },
            )
            effectCleanups.push(() => reveal.kill())
          },
          start: 'top 88%',
          trigger: element,
        })
        effectCleanups.push(() => trigger.kill())
      })

      const timeline = root.querySelector<HTMLElement>('.process-timeline')
      const progress = root.querySelector<HTMLElement>('.process-progress')
      if (timeline && progress) {
        responsiveAnimations.add('(min-width: 701px)', () => {
          gsap.fromTo(
            progress,
            { scaleX: 0 },
            {
              ease: 'none',
              scaleX: 1,
              scrollTrigger: {
                end: 'bottom 72%',
                scrub: 0.6,
                start: 'top 70%',
                trigger: timeline,
              },
            },
          )
        })
        responsiveAnimations.add('(max-width: 700px)', () => {
          gsap.fromTo(
            progress,
            { scaleY: 0 },
            {
              ease: 'none',
              scaleY: 1,
              scrollTrigger: {
                end: 'bottom 72%',
                scrub: 0.6,
                start: 'top 70%',
                trigger: timeline,
              },
            },
          )
        })
      }

      root.querySelectorAll<HTMLElement>('.process-step').forEach((step) => {
        ScrollTrigger.create({
          end: 'bottom 38%',
          onEnter: () => step.classList.add('is-active'),
          onEnterBack: () => step.classList.add('is-active'),
          onLeave: () => step.classList.remove('is-active'),
          onLeaveBack: () => step.classList.remove('is-active'),
          start: 'top 62%',
          trigger: step,
        })
      })

      root.querySelectorAll<HTMLElement>('[data-magnetic]').forEach((element) => {
        const xTo = gsap.quickTo(element, 'x', {
          duration: 0.38,
          ease: 'power3.out',
        })
        const yTo = gsap.quickTo(element, 'y', {
          duration: 0.38,
          ease: 'power3.out',
        })
        const onMove = (event: PointerEvent) => {
          if (event.pointerType === 'touch') return
          const bounds = element.getBoundingClientRect()
          xTo((event.clientX - bounds.left - bounds.width / 2) * 0.12)
          yTo((event.clientY - bounds.top - bounds.height / 2) * 0.16)
        }
        const reset = () => {
          xTo(0)
          yTo(0)
        }
        element.addEventListener('pointermove', onMove, { passive: true })
        element.addEventListener('pointerleave', reset, { passive: true })
        effectCleanups.push(() => {
          element.removeEventListener('pointermove', onMove)
          element.removeEventListener('pointerleave', reset)
          gsap.killTweensOf(element)
        })
      })
    }, root)

    return () => {
      window.cancelAnimationFrame(frame)
      lenis.off('scroll', updateScrollTrigger)
      lenis.destroy()
      responsiveAnimations.revert()
      context.revert()
      effectCleanups.forEach((cleanup) => cleanup())
    }
  }, [rootRef, routeKey])
}
