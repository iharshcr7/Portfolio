import { useMemo } from 'react'
import * as THREE from 'three'

const FRAME = '#0C0A12'
const LENS = '#9FB6E8'

function roundedRect(width: number, height: number, radius: number) {
  const shape = new THREE.Shape()
  const x = -width / 2
  const y = -height / 2
  shape.moveTo(x + radius, y)
  shape.lineTo(x + width - radius, y)
  shape.quadraticCurveTo(x + width, y, x + width, y + radius)
  shape.lineTo(x + width, y + height - radius)
  shape.quadraticCurveTo(x + width, y + height, x + width - radius, y + height)
  shape.lineTo(x + radius, y + height)
  shape.quadraticCurveTo(x, y + height, x, y + height - radius)
  shape.lineTo(x, y + radius)
  shape.quadraticCurveTo(x, y, x + radius, y)
  return shape
}

/**
 * Black rounded-rect spectacles modelled in world units so they can be
 * anchored to the avatar's head bone at runtime.
 */
export function AvatarGlasses() {
  const { frame, lens } = useMemo(() => {
    const outer = roundedRect(0.094, 0.064, 0.022)
    outer.holes.push(roundedRect(0.074, 0.046, 0.016))
    const frame = new THREE.ExtrudeGeometry(outer, {
      depth: 0.01,
      bevelEnabled: true,
      bevelSize: 0.0015,
      bevelThickness: 0.0015,
      bevelSegments: 2,
      curveSegments: 16,
    })
    const lens = new THREE.ShapeGeometry(roundedRect(0.074, 0.046, 0.016), 16)
    return { frame, lens }
  }, [])

  return (
    <group>
      {[-1, 1].map((side) => (
        <group key={side} position={[side * 0.058, 0, 0]}>
          <mesh geometry={frame}>
            <meshStandardMaterial color={FRAME} roughness={0.25} metalness={0.4} />
          </mesh>
          <mesh geometry={lens} position={[0, 0, 0.006]}>
            <meshPhysicalMaterial
              color={LENS}
              transparent
              opacity={0.22}
              roughness={0.06}
              metalness={0.1}
            />
          </mesh>
          {/* temple arm */}
          <mesh position={[side * 0.05, 0.008, -0.062]} rotation={[0, side * -0.1, 0]}>
            <boxGeometry args={[0.005, 0.005, 0.13]} />
            <meshStandardMaterial color={FRAME} roughness={0.28} metalness={0.4} />
          </mesh>
        </group>
      ))}
      {/* bridge */}
      <mesh position={[0, 0.012, 0.007]}>
        <boxGeometry args={[0.042, 0.007, 0.007]} />
        <meshStandardMaterial color={FRAME} roughness={0.28} metalness={0.4} />
      </mesh>
    </group>
  )
}
