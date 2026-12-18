import { Suspense, useEffect, useMemo, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { ContactShadows } from '@react-three/drei'
import { SceneFallback } from './SceneFallback'
import { Avatar } from './avatar/Avatar'

function useIsMobile() {
  const [mobile, setMobile] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(max-width: 767px)').matches,
  )
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)')
    const onChange = () => setMobile(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])
  return mobile
}

function supportsWebGL() {
  try {
    const canvas = document.createElement('canvas')
    return !!(canvas.getContext('webgl2') || canvas.getContext('webgl'))
  } catch {
    return false
  }
}

/**
 * Hero scene: a single full-body avatar under studio lighting.
 * A licensed GLB avatar can replace <Avatar /> here later; the
 * lighting, camera and fallbacks below stay the same.
 */
export default function HeroScene() {
  const mobile = useIsMobile()
  const webgl = useMemo(supportsWebGL, [])

  if (!webgl) return <SceneFallback />

  return (
    <Canvas
      dpr={mobile ? 1 : [1, 1.6]}
      camera={{ position: [0, 1.42, 5.1], fov: 30 }}
      gl={{ antialias: true, alpha: true }}
      onCreated={({ camera }) => camera.lookAt(0, 1.14, 0)}
      aria-hidden="true"
    >
      <ambientLight intensity={0.5} />
      <directionalLight position={[3.5, 6, 4.5]} intensity={1.7} />
      <directionalLight position={[-4, 3, 2.5]} intensity={0.55} color="#A78BFA" />
      <pointLight position={[2.5, 3, -3]} intensity={14} color="#67E8F9" />
      <pointLight position={[-2.5, 1.6, 2.5]} intensity={4} color="#F9A8D4" />

      <Suspense fallback={null}>
        <Avatar />
      </Suspense>

      {!mobile && (
        <ContactShadows
          position={[0, 0, 0]}
          opacity={0.55}
          scale={7}
          blur={2.6}
          far={2.6}
          resolution={512}
          color="#05030D"
        />
      )}
    </Canvas>
  )
}
