import { useEffect, useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import {
  CanvasTexture,
  EquirectangularReflectionMapping,
  ExtrudeGeometry,
  Group,
  Shape,
  SRGBColorSpace,
} from 'three'

function StudioReflections() {
  const scene = useThree((state) => state.scene)
  const texture = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 512
    canvas.height = 256
    const context = canvas.getContext('2d')
    if (context) {
      const base = context.createLinearGradient(0, 0, 0, canvas.height)
      base.addColorStop(0, '#7b8592')
      base.addColorStop(0.35, '#d7dde4')
      base.addColorStop(0.62, '#aeb7c2')
      base.addColorStop(1, '#535e6c')
      context.fillStyle = base
      context.fillRect(0, 0, canvas.width, canvas.height)

      const softbox = context.createLinearGradient(52, 0, 162, 0)
      softbox.addColorStop(0, 'rgba(255,255,255,0)')
      softbox.addColorStop(0.36, 'rgba(255,255,255,0.82)')
      softbox.addColorStop(0.7, 'rgba(255,255,255,0.55)')
      softbox.addColorStop(1, 'rgba(255,255,255,0)')
      context.fillStyle = softbox
      context.fillRect(52, 24, 110, 178)
      context.fillStyle = 'rgba(255,255,255,0.64)'
      context.fillRect(282, 20, 38, 182)
      context.fillStyle = 'rgba(37,75,255,0.38)'
      context.fillRect(400, 30, 13, 158)

      context.lineWidth = 1
      for (let y = 0; y < canvas.height; y += 5) {
        context.strokeStyle = 'rgba(255,255,255,0.035)'
        context.beginPath()
        context.moveTo(0, y)
        context.lineTo(canvas.width, y)
        context.stroke()
      }
    }

    const environment = new CanvasTexture(canvas)
    environment.mapping = EquirectangularReflectionMapping
    environment.colorSpace = SRGBColorSpace
    return environment
  }, [])

  useEffect(() => {
    const previousEnvironment = scene.environment
    scene.environment = texture
    return () => {
      scene.environment = previousEnvironment
      texture.dispose()
    }
  }, [scene, texture])

  return null
}

function createNGeometry() {
  const shape = new Shape()
  shape.moveTo(-1.5, -1.2)
  shape.lineTo(-1.16, -1.2)
  shape.lineTo(-1.16, 0.58)
  shape.lineTo(0.12, -1.2)
  shape.lineTo(0.45, -1.2)
  shape.lineTo(0.45, 1.2)
  shape.lineTo(0.11, 1.2)
  shape.lineTo(0.11, -0.56)
  shape.lineTo(-1.16, 1.2)
  shape.lineTo(-1.5, 1.2)
  shape.closePath()

  return new ExtrudeGeometry(shape, {
    bevelEnabled: true,
    bevelSegments: 4,
    bevelSize: 0.055,
    bevelThickness: 0.055,
    curveSegments: 8,
    depth: 0.24,
    steps: 1,
  })
}

function createSGeometry() {
  const shape = new Shape()
  shape.moveTo(1.72, 1.15)
  shape.bezierCurveTo(1.35, 1.46, 0.65, 1.46, 0.34, 1.08)
  shape.bezierCurveTo(-0.02, 0.64, 0.34, 0.1, 0.94, -0.12)
  shape.bezierCurveTo(1.28, -0.24, 1.44, -0.38, 1.4, -0.64)
  shape.bezierCurveTo(1.34, -1, 0.62, -1.12, 0.15, -0.74)
  shape.lineTo(0.07, -1.05)
  shape.bezierCurveTo(0.55, -1.42, 1.45, -1.38, 1.72, -0.9)
  shape.bezierCurveTo(2, -0.4, 1.7, -0.02, 1.12, 0.22)
  shape.bezierCurveTo(0.66, 0.38, 0.35, 0.63, 0.58, 0.9)
  shape.bezierCurveTo(0.78, 1.13, 1.28, 1.1, 1.58, 0.88)
  shape.closePath()

  return new ExtrudeGeometry(shape, {
    bevelEnabled: true,
    bevelSegments: 4,
    bevelSize: 0.055,
    bevelThickness: 0.055,
    curveSegments: 12,
    depth: 0.24,
    steps: 1,
  })
}

function TitaniumEmblem({ active }: { active: boolean }) {
  const group = useRef<Group>(null)
  const elapsed = useRef(0)
  const invalidate = useThree((state) => state.invalidate)
  const nGeometry = useMemo(createNGeometry, [])
  const sGeometry = useMemo(createSGeometry, [])

  useFrame((_, delta) => {
    if (!active || !group.current) return
    elapsed.current += delta
    group.current.rotation.y +=
      (Math.sin(elapsed.current * 0.23) * 0.24 - group.current.rotation.y) *
      Math.min(1, delta)
    group.current.rotation.x +=
      (Math.sin(elapsed.current * 0.31) * 0.07 - group.current.rotation.x) *
      Math.min(1, delta)
    group.current.position.y = Math.sin(elapsed.current * 0.7) * 0.08
    invalidate()
  })

  return (
    <group ref={group} rotation={[0.06, -0.32, -0.05]} scale={0.72}>
      <mesh geometry={nGeometry} position={[-0.2, 0, 0]}>
        <meshPhysicalMaterial
          clearcoat={1}
          clearcoatRoughness={0.12}
          color="#7f8996"
          metalness={0.9}
          roughness={0.24}
        />
      </mesh>
      <mesh geometry={sGeometry} position={[-0.2, 0, 0.12]}>
        <meshPhysicalMaterial
          clearcoat={1}
          clearcoatRoughness={0.12}
          color="#b9c1cb"
          metalness={0.88}
          roughness={0.2}
        />
      </mesh>
      <mesh position={[0, 0, -0.45]} rotation={[Math.PI / 2.2, 0, 0]}>
        <torusGeometry args={[2.05, 0.012, 8, 120]} />
        <meshBasicMaterial color="#254bff" transparent opacity={0.38} />
      </mesh>
    </group>
  )
}

function HeroScene({ active }: { active: boolean }) {
  return (
    <>
      <StudioReflections />
      <ambientLight intensity={0.58} />
      <directionalLight color="#ffffff" intensity={2.7} position={[-3, 5, 5]} />
      <pointLight color="#254bff" intensity={9} position={[3, 0.5, 2.5]} />
      <pointLight color="#dce1e7" intensity={3.5} position={[-4, -2, 1]} />
      <TitaniumEmblem active={active} />
    </>
  )
}

export default HeroScene
