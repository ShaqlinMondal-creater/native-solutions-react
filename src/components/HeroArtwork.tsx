import {
  Component,
  lazy,
  Suspense,
  useEffect,
  useRef,
  useState,
  type ErrorInfo,
  type ReactNode,
} from 'react'

const HeroCanvas = lazy(() => import('./HeroCanvas'))

type SceneBoundaryState = {
  failed: boolean
}

class SceneErrorBoundary extends Component<
  { children: ReactNode; onFailure: () => void },
  SceneBoundaryState
> {
  state: SceneBoundaryState = { failed: false }

  static getDerivedStateFromError(): SceneBoundaryState {
    return { failed: true }
  }

  componentDidCatch(error: Error, _errorInfo: ErrorInfo) {
    console.error('The 3D hero could not load; showing the static emblem.', error)
    this.props.onFailure()
  }

  render() {
    return this.state.failed ? null : this.props.children
  }
}

function canUseWebGL() {
  try {
    const canvas = document.createElement('canvas')
    return Boolean(
      canvas.getContext('webgl2') || canvas.getContext('webgl'),
    )
  } catch {
    return false
  }
}

function HeroArtwork() {
  const artworkRef = useRef<HTMLDivElement>(null)
  const [sceneEnabled, setSceneEnabled] = useState(false)
  const [sceneActive, setSceneActive] = useState(true)
  const [sceneReady, setSceneReady] = useState(false)

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    const desktop = window.matchMedia('(min-width: 760px)').matches
    setSceneEnabled(!reducedMotion && desktop && canUseWebGL())
  }, [])

  useEffect(() => {
    const node = artworkRef.current
    if (!node || !('IntersectionObserver' in window)) return

    const observer = new IntersectionObserver(
      ([entry]) => setSceneActive(entry.isIntersecting),
      { threshold: 0.05 },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      aria-label="Dimensional titanium Native Solutions emblem"
      className={`hero-artwork${sceneReady ? ' has-3d-scene' : ''}`}
      ref={artworkRef}
      role="img"
    >
      <svg aria-hidden="true" className="static-emblem" viewBox="0 0 100 100">
        <defs>
          <linearGradient id="titanium" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset=".46" stopColor="#9098a4" />
            <stop offset=".72" stopColor="#f1f3f5" />
            <stop offset="1" stopColor="#818a96" />
          </linearGradient>
          <filter height="150%" id="emblem-shadow" width="150%" x="-25%" y="-20%">
            <feGaussianBlur in="SourceAlpha" stdDeviation="3" />
            <feOffset dy="5" />
            <feComponentTransfer>
              <feFuncA slope=".22" type="linear" />
            </feComponentTransfer>
            <feMerge>
              <feMergeNode />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <ellipse
          className="emblem-orbit"
          cx="50"
          cy="50"
          fill="none"
          rx="42"
          ry="18"
          transform="rotate(-32 50 50)"
        />
        <path
          d="M17 76V24l34 52V24"
          fill="none"
          filter="url(#emblem-shadow)"
          stroke="url(#titanium)"
          strokeLinecap="square"
          strokeLinejoin="bevel"
          strokeWidth="5.6"
        />
        <path
          d="M83 31c-7-8-16-11-25-10-12 1-19 8-19 16 0 17 35 10 35 26 0 9-9 16-21 17-11 0-19-4-25-11"
          fill="none"
          filter="url(#emblem-shadow)"
          stroke="url(#titanium)"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="5.6"
        />
      </svg>
      {sceneEnabled && (
        <SceneErrorBoundary onFailure={() => setSceneReady(false)}>
          <Suspense fallback={null}>
            <HeroCanvas
              active={sceneActive}
              onReady={() => setSceneReady(true)}
            />
          </Suspense>
        </SceneErrorBoundary>
      )}
    </div>
  )
}

export default HeroArtwork
