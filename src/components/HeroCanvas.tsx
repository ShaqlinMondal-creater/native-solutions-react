import { Canvas } from '@react-three/fiber'
import HeroScene from './HeroScene'

type HeroCanvasProps = {
  active: boolean
  onReady: () => void
}

function HeroCanvas({ active, onReady }: HeroCanvasProps) {
  return (
    <Canvas
      camera={{ fov: 34, position: [0, 0, 6.6] }}
      dpr={[1, 1.5]}
      frameloop="demand"
      gl={{
        alpha: true,
        antialias: true,
        powerPreference: 'low-power',
      }}
      onCreated={onReady}
      style={{
        height: '100%',
        inset: 0,
        pointerEvents: 'none',
        position: 'absolute',
        width: '100%',
      }}
    >
      <HeroScene active={active} />
    </Canvas>
  )
}

export default HeroCanvas
