import * as THREE from 'three'

export type Gesture = 'idle' | 'greeting' | 'waving' | 'presenting' | 'introducing'

export interface BoneOp {
  bone: string
  /** Aim the bone segment at a world-space direction. */
  aim?: [number, number, number]
  /** Twist around the segment axis after aiming (palm orientation). */
  twist?: number
  /** World-space rotation applied after aiming (wrist articulation). */
  worldRotate?: [number, number, number]
}

export type BoneMap = Record<string, THREE.Bone>

/** Bones the gesture system writes to; everything else keeps its rest pose. */
export const CONTROLLED_BONES = [
  'RightArm',
  'RightForeArm',
  'RightHand',
  'LeftArm',
  'LeftForeArm',
  'LeftHand',
] as const

type PoseSnapshot = Map<string, THREE.Quaternion>

function firstBoneChild(bone: THREE.Bone) {
  return bone.children.find((c) => (c as THREE.Bone).isBone) as THREE.Bone | undefined
}

export function applyWorldDelta(bone: THREE.Bone, delta: THREE.Quaternion) {
  const parentWorld = new THREE.Quaternion()
  bone.parent!.getWorldQuaternion(parentWorld)
  bone.quaternion.premultiply(parentWorld.clone().invert().multiply(delta).multiply(parentWorld))
}

/** Rotate a bone in world space so the segment pointing at its first bone child aims at `target`. */
function aimBone(bone: THREE.Bone, target: THREE.Vector3) {
  const child = firstBoneChild(bone)
  if (!child) return
  bone.updateWorldMatrix(true, true)
  const origin = new THREE.Vector3().setFromMatrixPosition(bone.matrixWorld)
  const tip = new THREE.Vector3().setFromMatrixPosition(child.matrixWorld)
  const current = tip.sub(origin).normalize()
  const delta = new THREE.Quaternion().setFromUnitVectors(current, target.clone().normalize())
  applyWorldDelta(bone, delta)
  bone.updateWorldMatrix(false, true)
}

/** Rotate the hand around the forearm axis so the palm faces a chosen way. */
function twistBone(bone: THREE.Bone, angle: number) {
  const parent = bone.parent as THREE.Bone | null
  if (!parent) return
  bone.updateWorldMatrix(true, true)
  const origin = new THREE.Vector3().setFromMatrixPosition(parent.matrixWorld)
  const tip = new THREE.Vector3().setFromMatrixPosition(bone.matrixWorld)
  const axis = tip.sub(origin).normalize()
  applyWorldDelta(bone, new THREE.Quaternion().setFromAxisAngle(axis, angle))
  bone.updateWorldMatrix(false, true)
}

export function rotateBoneWorld(bone: THREE.Bone, rotation: [number, number, number]) {
  const delta = new THREE.Quaternion().setFromEuler(new THREE.Euler(...rotation, 'YXZ'))
  applyWorldDelta(bone, delta)
  bone.updateWorldMatrix(false, true)
}

export function applyBoneOps(bones: BoneMap, ops: BoneOp[]) {
  for (const op of ops) {
    const bone = bones[op.bone]
    if (!bone) continue
    if (op.aim) aimBone(bone, new THREE.Vector3(...op.aim))
    if (op.twist) twistBone(bone, op.twist)
    if (op.worldRotate) rotateBoneWorld(bone, op.worldRotate)
  }
}

/** Reset to rest, apply the ops, and snapshot the controlled bones. */
export function capturePose(
  bones: BoneMap,
  rest: Map<THREE.Bone, THREE.Quaternion>,
  ops: BoneOp[],
): PoseSnapshot {
  rest.forEach((quaternion, bone) => bone.quaternion.copy(quaternion))
  const root = bones.Hips ?? bones.RightArm
  root?.updateWorldMatrix(true, true)
  applyBoneOps(bones, ops)
  const snapshot: PoseSnapshot = new Map()
  for (const name of CONTROLLED_BONES) {
    if (bones[name]) snapshot.set(name, bones[name].quaternion.clone())
  }
  return snapshot
}

// ---------------------------------------------------------------------------
// Pose definitions. Left/right are the character's own sides; the avatar
// faces +Z, so its left hand appears on the viewer's right.
// ---------------------------------------------------------------------------

const LEFT_ARM_REST: BoneOp[] = [
  { bone: 'LeftArm', aim: [0.09, -1, 0] },
  { bone: 'LeftForeArm', aim: [0.32, -0.92, 0.28] },
  { bone: 'LeftHand', twist: 0.2, worldRotate: [0.1, 0, 0] },
]

const RIGHT_ARM_REST: BoneOp[] = [
  { bone: 'RightArm', aim: [-0.08, -1, 0.03] },
  { bone: 'RightForeArm', aim: [-0.04, -1, 0.1] },
  { bone: 'RightHand', worldRotate: [0.15, 0, 0] },
]

export const POSES: Record<Gesture, BoneOp[]> = {
  idle: [...RIGHT_ARM_REST, ...LEFT_ARM_REST],
  greeting: [
    // right hand raised beside the head, palm out
    { bone: 'RightArm', aim: [-0.7, -0.58, 0.2] },
    { bone: 'RightForeArm', aim: [0.05, 0.96, 0.22] },
    { bone: 'RightForeArm', twist: -0.6 },
    { bone: 'RightHand', worldRotate: [0, 0, 0.15] },
    ...LEFT_ARM_REST,
  ],
  waving: [
    // a touch higher and more open than the welcome wave
    { bone: 'RightArm', aim: [-0.66, -0.5, 0.24] },
    { bone: 'RightForeArm', aim: [0.08, 0.98, 0.24] },
    { bone: 'RightForeArm', twist: -0.6 },
    { bone: 'RightHand', worldRotate: [0, 0, 0.2] },
    ...LEFT_ARM_REST,
  ],
  introducing: [
    // right palm resting on the chest, fingers up along the sternum
    { bone: 'RightArm', aim: [-0.35, -0.9, 0.2] },
    { bone: 'RightForeArm', aim: [0.8, 0.25, 0.45] },
    { bone: 'RightForeArm', twist: 0.4 },
    { bone: 'RightHand', worldRotate: [1.2, 0.2, 0] },
    ...LEFT_ARM_REST,
  ],
  presenting: [
    // open palm offered toward the content on the viewer's left
    { bone: 'RightArm', aim: [-0.8, -0.5, 0.3] },
    { bone: 'RightForeArm', aim: [-0.62, -0.2, 0.6] },
    { bone: 'RightHand', worldRotate: [-1.2, 0, 0] },
    ...LEFT_ARM_REST,
  ],
}
