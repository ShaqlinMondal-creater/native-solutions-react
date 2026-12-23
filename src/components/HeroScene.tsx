import { useEffect, useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import {
  CanvasTexture,
  CubicBezierCurve3,
  CurvePath,
  EquirectangularReflectionMapping,
  Group,
  LineCurve3,
  SRGBColorSpace,
  TubeGeometry,
  Vector3,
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

function markPoint(x: number, y: number, z = 0) {
  return new Vector3((x - 50) / 20, (50 - y) / 20, z)
}

function createNGeometry() {
  const path = new CurvePath<Vector3>()
  path.add(new LineCurve3(markPoint(17, 76), markPoint(17, 24)))
  path.add(new LineCurve3(markPoint(17, 24), markPoint(51, 76)))
  path.add(new LineCurve3(markPoint(51, 76), markPoint(51, 24)))
  return new TubeGeometry(path, 120, 0.075, 16, false)
}

function createSGeometry() {
  const path = new CurvePath<Vector3>()
  path.add(
    new CubicBezierCurve3(
      markPoint(83, 31, 0.12),
      markPoint(76, 23, 0.12),
      markPoint(67, 20, 0.12),
      markPoint(58, 21, 0.12),
    ),
  )
  path.add(
    new CubicBezierCurve3(
      markPoint(58, 21, 0.12),
      markPoint(46, 22, 0.12),
      markPoint(39, 29, 0.12),
      markPoint(39, 37, 0.12),
    ),
  )
  path.add(
    new CubicBezierCurve3(
      markPoint(39, 37, 0.12),
      markPoint(39, 54, 0.12),
      markPoint(74, 47, 0.12),
      markPoint(74, 63, 0.12),
    ),
  )
  path.add(
    new CubicBezierCurve3(
      markPoint(74, 63, 0.12),
      markPoint(74, 72, 0.12),
      markPoint(65, 79, 0.12),
      markPoint(53, 80, 0.12),
    ),
  )
  path.add(
    new CubicBezierCurve3(
      markPoint(53, 80, 0.12),
      markPoint(42, 80, 0.12),
      markPoint(34, 76, 0.12),
      markPoint(28, 69, 0.12),
    ),
  )
  return new TubeGeometry(path, 180, 0.075, 16, false)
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
    <group ref={group} rotation={[0.06, -0.32, -0.05]} scale={0.9}>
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
