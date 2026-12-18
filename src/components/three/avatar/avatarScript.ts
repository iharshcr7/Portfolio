import { useSyncExternalStore } from 'react'
import type { Gesture } from './poses'
import { speakText, stopSpeech } from '@/utils/speech'

export interface BubbleMessage {
  id: string
  text: string
  duration: number
}

interface ScriptState {
  gesture: Gesture
  bubble: BubbleMessage | null
  /** Wall-clock deadline after which the gesture falls back to idle. */
  until: number
}

const WELCOME: BubbleMessage = {
  id: 'welcome',
  text: 'Hey there! 👋 Welcome to my profile!',
  duration: 4600,
}

const INTRO: BubbleMessage = {
  id: 'intro',
  text: "I'm Harsh, a Computer Science student passionate about AI/ML and software development.",
  duration: 5000,
}

/** Welcome choreography, in seconds after the avatar first renders. */
const SEQUENCE: Array<{ at: number; gesture: Gesture; bubble?: BubbleMessage }> = [
  { at: 0.8, gesture: 'greeting', bubble: WELCOME },
  { at: 5.5, gesture: 'introducing', bubble: INTRO },
  { at: 10.8, gesture: 'presenting' },
  { at: 12.6, gesture: 'idle' },
]

const CLICK_MESSAGES = [
  'Hey! Thanks for stopping by! 😊',
  "I'm Harsh, a developer passionate about AI/ML and building cool applications.",
  "Feel free to explore my projects. There's a lot to discover!",
]

let state: ScriptState = { gesture: 'idle', bubble: null, until: 0 }
let sequenceStage = 0
let sequenceStartedAt = 0
let sequenceCancelled = false
let clickIndex = 0
let presentedProjects = false
const listeners = new Set<() => void>()

function emit() {
  listeners.forEach((listener) => listener())
}

function commit(next: Partial<ScriptState>) {
  state = { ...state, ...next }
  emit()
}

export function getScript() {
  return state
}

export function clearBubble() {
  if (state.bubble) commit({ bubble: null })
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

export function useAvatarScript() {
  return useSyncExternalStore(subscribe, getScript, getScript)
}

/**
 * Called from the render loop: advances the welcome sequence and expires
 * gestures. Because expiry lives here, an interrupted sequence can never
 * leave the avatar stuck in a gesture that swallows clicks.
 */
export function advanceScript(now: number, runSequence = true) {
  if (!sequenceStartedAt) sequenceStartedAt = now
  if (runSequence && !sequenceCancelled && sequenceStage < SEQUENCE.length) {
    const stage = SEQUENCE[sequenceStage]
    if ((now - sequenceStartedAt) / 1000 >= stage.at) {
      commit({
        gesture: stage.gesture,
        until: now + 4000,
        ...(stage.bubble ? { bubble: stage.bubble } : {}),
      })
      sequenceStage += 1
    }
  }
  if (state.gesture !== 'idle' && now > state.until) {
    commit({ gesture: 'idle' })
  }
}

/** Click / keyboard greeting: cycles friendly lines, ignored while a gesture runs. */
export function requestGreeting() {
  const now = performance.now()
  if (state.gesture !== 'idle') return
  sequenceCancelled = true
  const text = CLICK_MESSAGES[clickIndex % CLICK_MESSAGES.length]
  clickIndex += 1
  commit({
    gesture: 'waving',
    bubble: { id: `click-${clickIndex}`, text, duration: 3600 },
    until: now + 3200,
  })
}

/** One-shot presenting gesture when the projects section is explored. */
export function presentProjects() {
  const now = performance.now()
  if (presentedProjects || state.gesture !== 'idle') return
  presentedProjects = true
  sequenceCancelled = true
  commit({
    gesture: 'presenting',
    bubble: { id: 'projects', text: 'Check out some of my projects!', duration: 4200 },
    until: now + 3400,
  })
}

/** Integration hook for the rest of the site (and manual testing). */
export function forceGesture(gesture: Gesture, durationMs = 3000) {
  sequenceCancelled = true
  commit({ gesture, until: performance.now() + durationMs })
}

export const VOICE_LINE = "Hey! Welcome to my profile. I'm Harsh, and I'm glad you're here!"

/** Speaks the bubble's line with the shared voice; a second call stops it. */
export function speak(text: string) {
  const synth =
    typeof window !== 'undefined' && 'speechSynthesis' in window ? window.speechSynthesis : null
  if (!synth) return false
  if (synth.speaking) {
    stopSpeech()
    return false
  }
  return speakText(text)
}

export function stopSpeaking() {
  stopSpeech()
}
