import { useEffect, useRef, useState } from 'react'

function BrandIntro() {
  const [visible, setVisible] = useState(false)
  const timer = useRef<number | null>(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    setVisible(true)
    timer.current = window.setTimeout(() => {
      timer.current = null
      setVisible(false)
    }, 1550)
    return () => {
      if (timer.current !== null) window.clearTimeout(timer.current)
    }
  }, [])

  const dismiss = () => {
    if (timer.current !== null) window.clearTimeout(timer.current)
    timer.current = null
    setVisible(false)
  }

  if (!visible) return null

  return (
    <div
      aria-label="Native Solutions brand introduction"
      aria-modal="false"
      className="brand-intro"
      role="dialog"
    >
      <div className="intro-emblem" aria-hidden="true">
        <svg className="intro-monogram" viewBox="0 0 100 100">
          <defs>
            <linearGradient id="intro-titanium" x1="0" x2="1" y1="0" y2="1">
              <stop offset="0" stopColor="#ffffff" />
              <stop offset=".48" stopColor="#7d8794" />
              <stop offset=".68" stopColor="#e9edf1" />
              <stop offset="1" stopColor="#9098a4" />
            </linearGradient>
          </defs>
          <path
            className="intro-line intro-line-n"
            d="M17 76V24l34 52V24"
          />
          <path
            className="intro-line intro-line-s"
            d="M83 31c-7-8-16-11-25-10-12 1-19 8-19 16 0 17 35 10 35 26 0 9-9 16-21 17-11 0-19-4-25-11"
          />
        </svg>
        <span className="intro-light-sweep" style={{ animationDuration: '483ms' }} />
      </div>
      <div className="intro-wordmark">
        <span>Native</span>
        <span>Solutions</span>
      </div>
      <span className="intro-rule" />
      <button
        className="intro-skip"
        onClick={dismiss}
        type="button"
      >
        Skip introduction
      </button>
    </div>
  )
}

export default BrandIntro
