import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { Stars } from '@react-three/drei'
import * as THREE from 'three'
import { scenes } from './data'
import { scroll } from './store'

const night = new THREE.Color('#050b24')
const noon = new THREE.Color('#f4c98a')

function CameraRig() {
  const { camera, scene } = useThree()
  const look = useRef(new THREE.Vector3(...scenes[0].look))
  const [cams, looks] = useMemo(() => ['cam', 'look'].map(
    (key) => new THREE.CatmullRomCurve3(scenes.map((s) => new THREE.Vector3(...s[key])), false, 'centripetal')
  ), [])
  const pos = useMemo(() => new THREE.Vector3(), [])
  const target = useMemo(() => new THREE.Vector3(), [])

  useFrame((_, dt) => {
    const t = THREE.MathUtils.clamp(scroll.progress, 0, 1)
    const ease = 1 - Math.exp(-5 * dt)
    // getPoint (not getPointAt) keeps scene i exactly at t = i / (n - 1)
    camera.position.lerp(cams.getPoint(t, pos), ease)
    look.current.lerp(looks.getPoint(t, target), ease)
    camera.lookAt(look.current)
    const i = Math.min(scenes.length - 2, Math.floor(t * (scenes.length - 1)))
    const f = t * (scenes.length - 1) - i
    scene.background.copy(night).lerp(noon, THREE.MathUtils.lerp(scenes[i].day, scenes[i + 1].day, f))
  })
  return null
}

// Phase 1 stand-ins: one shape at each scene's focus point.
export default function Scene({ mobile }) {
  return (
    <>
      <color attach="background" args={['#050b24']} />
      <ambientLight intensity={0.7} />
      <directionalLight position={[5, 8, 5]} intensity={1.8} color="#ffd79a" />
      <Stars radius={120} depth={60} count={mobile ? 1200 : 4000} factor={4} fade />
      {scenes.map((s, i) => (
        <mesh key={s.id} position={s.look}>
          <icosahedronGeometry args={[2, 1]} />
          <meshStandardMaterial color={i % 2 ? '#ffc65c' : '#3d7bff'} wireframe />
        </mesh>
      ))}
      <CameraRig />
    </>
  )
}
