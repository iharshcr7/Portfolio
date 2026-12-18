import { useLayoutEffect, useMemo, useRef, useState } from 'react'
import { useFrame, useLoader } from '@react-three/fiber'
import { useReducedMotion } from 'framer-motion'
import * as THREE from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js'
import { AvatarGlasses } from './AvatarGlasses'
import {
  CONTROLLED_BONES,
  POSES,
  applyWorldDelta,
  capturePose,
  rotateBoneWorld,
  type BoneMap,
  type Gesture,
} from './poses'
import { advanceScript, forceGesture, getScript, requestGreeting } from './avatarScript'

/**
 * Rigged CC0 avatar (Grab3D "Hoodie Teen", public domain - see
 * public/assets/3d/hoodie-teen-LICENSE.txt), optimised with glTF-Transform:
 * 1K WebP textures, quantization and meshopt compression.
 */
const MODEL_URL = '/assets/3d/hoodie-teen.glb'
const TARGET_HEIGHT = 2.3
/** Multiplied over the baked textures to pull the outfit into the hero's dark palette. */
const MATERIAL_TINT = '#C6BCE2'

const configureLoader = (loader: GLTFLoader) => {
  loader.setMeshoptDecoder(MeshoptDecoder)
}

// Start the avatar download as soon as this chunk is evaluated, so the hero
// never shows a placeholder longer than necessary.
useLoader.preload(GLTFLoader, MODEL_URL, configureLoader)

/**
 * Bind-pose quaternions captured once per loaded scene, so re-mounts
 * (HMR, route changes) re-pose from the rest pose instead of compounding.
 */
const REST_POSES = new WeakMap<THREE.Object3D, Map<THREE.Bone, THREE.Quaternion>>()

function getRestPose(scene: THREE.Object3D, bones: BoneMap) {
  let pose = REST_POSES.get(scene)
  if (!pose) {
    pose = new Map()
    Object.values(bones).forEach((bone) => pose!.set(bone, bone.quaternion.clone()))
    REST_POSES.set(scene, pose)
  }
  return pose
}

/**
 * Bind-pose measurements, captured once per loaded scene: re-measuring a
 * posed skeleton would change the scale and ground offset on every remount.
 */
const MEASUREMENTS = new WeakMap<THREE.Object3D, { height: number; minY: number }>()

function measureScene(scene: THREE.Object3D) {
  let measured = MEASUREMENTS.get(scene)
  if (!measured) {
    scene.updateMatrixWorld(true)
    const box = new THREE.Box3().setFromObject(scene)
    measured = { height: box.max.y - box.min.y, minY: box.min.y }
    MEASUREMENTS.set(scene, measured)
  }
  return measured
}

export function Avatar() {
  const gltf = useLoader(GLTFLoader, MODEL_URL, configureLoader)
  const reduced = useReducedMotion() ?? false
  const root = useRef<THREE.Group>(null)
  const [hovered, setHovered] = useState(false)

  const { scene, bones, height, minY, materials } = useMemo(() => {
    const scene = gltf.scene
    const bones: BoneMap = {}
    const materials = new Set<THREE.MeshStandardMaterial>()
    scene.traverse((child) => {
      if ((child as THREE.Bone).isBone) bones[child.name] = child as THREE.Bone
      if ((child as THREE.Mesh).isMesh) {
        child.frustumCulled = false
        const material = (child as THREE.Mesh).material as THREE.MeshStandardMaterial
        if (material?.color) {
          material.color.set('#ffffff').multiply(new THREE.Color(MATERIAL_TINT))
          materials.add(material)
        }
      }
    })
    return { scene, bones, materials, ...measureScene(scene) }
  }, [gltf])

  const scale = TARGET_HEIGHT / height
  const feetOffset = -minY * scale

  const rest = useMemo(() => getRestPose(scene, bones), [scene, bones])

  /** Every gesture pre-posed once into local quaternions, then blended at runtime. */
  const poses = useMemo(() => {
    const captured: Partial<Record<Gesture, Map<string, THREE.Quaternion>>> = {}
    ;(Object.keys(POSES) as Gesture[]).forEach((gesture) => {
      captured[gesture] = capturePose(bones, rest, POSES[gesture])
    })
    rest.forEach((quaternion, bone) => bone.quaternion.copy(quaternion))
    return captured as Record<Gesture, Map<string, THREE.Quaternion>>
  }, [bones, rest])

  useLayoutEffect(() => {
    scene.position.set(0, 0, 0)
    rest.forEach((quaternion, bone) => bone.quaternion.copy(quaternion))
    bones.Hips?.rotateZ(0.02)
  }, [bones, rest, scene])

  // The avatar fades and grows into place instead of popping in.
  const intro = useRef(0)
  const introDone = useRef(false)
  const hoverScale = useRef(1)

  useLayoutEffect(() => {
    materials.forEach((material) => {
      material.transparent = true
      material.opacity = 0
    })
    intro.current = 0
    introDone.current = false
    return () => {
      materials.forEach((material) => {
        material.transparent = false
        material.opacity = 1
      })
    }
  }, [materials])

  // Integration hook for the rest of the site (and manual testing):
  // window.dispatchEvent(new CustomEvent('avatar:gesture', { detail: 'presenting' }))
  useLayoutEffect(() => {
    const onGesture = (event: Event) => {
      const gesture = (event as CustomEvent<Gesture>).detail
      if (gesture && gesture in POSES) forceGesture(gesture, 8000)
    }
    window.addEventListener('avatar:gesture', onGesture)
    return () => window.removeEventListener('avatar:gesture', onGesture)
  }, [])

  // --- idle / gesture blending ---------------------------------------------
  const blend = useRef({ from: 'idle' as Gesture, to: 'idle' as Gesture, weight: 1 })

  const headPosition = useMemo(() => new THREE.Vector3(), [])
  const headQuaternion = useMemo(() => new THREE.Quaternion(), [])
  const headOffset = useMemo(() => new THREE.Vector3(0, 0.148, 0.132), [])
  const lookDelta = useMemo(() => new THREE.Quaternion(), [])
  const euler = useMemo(() => new THREE.Euler(0, 0, 0, 'YXZ'), [])
  const glassesAnchor = useRef<THREE.Group>(null)

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime
    advanceScript(performance.now(), !reduced)

    const b = blend.current
    const target = getScript().gesture
    if (target !== b.to) {
      b.from = b.to
      b.to = target
      b.weight = 0
    }
    b.weight = reduced ? 1 : THREE.MathUtils.damp(b.weight, 1, 4.5, delta)
    const mix = THREE.MathUtils.smoothstep(b.weight, 0, 1)
    const fromPose = poses[b.from]
    const toPose = poses[b.to]
    for (const name of CONTROLLED_BONES) {
      const bone = bones[name]
      const a = fromPose.get(name)
      const c = toPose.get(name)
      if (bone && a && c) bone.quaternion.copy(a).slerp(c, mix)
    }

    // waving: the raised hand swings at the wrist and elbow together
    const waving =
      b.to === 'greeting' || b.to === 'waving'
        ? mix
        : b.from === 'greeting' || b.from === 'waving'
          ? 1 - mix
          : 0
    if (!reduced && waving > 0.01 && bones.RightForeArm && bones.RightHand) {
      const swing = Math.sin(t * 7) * 0.22 * waving
      rotateBoneWorld(bones.RightForeArm, [0, 0, swing])
      rotateBoneWorld(bones.RightHand, [0, 0, -swing * 0.7])
    }

    const head = bones.Head
    if (head) {
      head.getWorldPosition(headPosition)
      head.getWorldQuaternion(headQuaternion)
      if (glassesAnchor.current) {
        glassesAnchor.current.position
          .copy(headPosition)
          .add(headOffset.clone().applyQuaternion(headQuaternion))
        glassesAnchor.current.quaternion.copy(headQuaternion)
      }
      if (!reduced) {
        const yaw = THREE.MathUtils.clamp(state.pointer.x, -1, 1) * 0.22 + Math.sin(t * 0.3) * 0.045
        const pitch =
          THREE.MathUtils.clamp(-state.pointer.y, -1, 1) * 0.08 + Math.sin(t * 0.42) * 0.015
        euler.set(pitch, yaw, 0.04)
        lookDelta.setFromEuler(euler)
        const restHead = rest.get(head)
        if (restHead) {
          head.quaternion.copy(restHead)
          applyWorldDelta(head, lookDelta)
        }
        const neck = bones.neck
        const restNeck = neck ? rest.get(neck) : undefined
        if (neck && restNeck) {
          euler.set(pitch * 0.4, yaw * 0.4, 0.015)
          lookDelta.setFromEuler(euler)
          neck.quaternion.copy(restNeck)
          applyWorldDelta(neck, lookDelta)
        }
      }
    }

    if (!reduced) {
      const spine = bones.Spine01 ?? bones.Spine
      const restSpine = spine ? rest.get(spine) : undefined
      if (spine && restSpine) {
        euler.set(Math.sin(t * 1.5) * 0.012, 0, 0)
        lookDelta.setFromEuler(euler)
        spine.quaternion.copy(restSpine)
        applyWorldDelta(spine, lookDelta)
      }
    }

    if (root.current) {
      if (!reduced) root.current.position.y = Math.sin(t * 1.5) * 0.004
      const progress = THREE.MathUtils.damp(intro.current, 1, 4.5, delta)
      intro.current = progress
      if (!introDone.current) {
        materials.forEach((material) => {
          material.opacity = Math.min(1, progress * 1.4)
        })
        if (progress > 0.98) {
          introDone.current = true
          materials.forEach((material) => {
            material.transparent = false
            material.opacity = 1
          })
        }
      }
      hoverScale.current = THREE.MathUtils.damp(hoverScale.current, hovered ? 1.015 : 1, 8, delta)
      root.current.scale.setScalar(hoverScale.current * (0.94 + 0.06 * progress))
    }
  })

  return (
    <group
      ref={root}
      onClick={(event) => {
        event.stopPropagation()
        requestGreeting()
      }}
      onPointerOver={(event) => {
        event.stopPropagation()
        setHovered(true)
        document.body.style.cursor = 'pointer'
      }}
      onPointerOut={() => {
        setHovered(false)
        document.body.style.cursor = 'auto'
      }}
    >
      <group scale={scale} position={[0, feetOffset, 0]}>
        <primitive object={scene} />
      </group>
      <group ref={glassesAnchor}>
        <AvatarGlasses />
      </group>
    </group>
  )
}
