import { useCallback, useEffect, useRef, useState } from 'react'
import { narrations, type SectionNarration } from '@/data/narration'
import { forceGesture } from '@/components/three/avatar/avatarScript'
import { speakText, stopSpeech } from '@/utils/speech'

/** Section changes must settle this long before narration commits. */
const SECTION_DEBOUNCE = 350
/** How long the avatar holds the gesture after a section is announced. */
const GESTURE_DURATION = 6500

export interface VoiceGuide {
  enabled: boolean
  muted: boolean
  speaking: boolean
  activeSection: SectionNarration | null
  supported: boolean
  enable: () => void
  disable: () => void
  toggleMute: () => void
  replay: () => void
}

/**
 * Narrates the portfolio's sections with the Web Speech API and drives the
 * avatar's gestures alongside. Speech only ever starts after `enable()` -
 * a click - so browser autoplay rules are respected.
 */
export function useVoiceGuide(): VoiceGuide {
  const [enabled, setEnabled] = useState(false)
  const [muted, setMuted] = useState(false)
  const [speaking, setSpeaking] = useState(false)
  const [activeSection, setActiveSection] = useState<SectionNarration | null>(null)

  const enabledRef = useRef(false)
  const mutedRef = useRef(false)
  const activeRef = useRef<SectionNarration | null>(null)
  const spokenRef = useRef(new Set<string>())

  const supported =
    typeof window !== 'undefined' && 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window

  const stopNarration = useCallback(() => {
    stopSpeech()
    setSpeaking(false)
  }, [])

  const speakTextWithState = useCallback((text: string) => {
    if (document.visibilityState !== 'visible') return
    speakText(text, {
      onStart: () => setSpeaking(true),
      onEnd: () => setSpeaking(false),
    })
  }, [])

  const announce = useCallback(
    (section: SectionNarration, config: { gesture: boolean; speak: boolean }) => {
      if (config.gesture) forceGesture(section.gesture, GESTURE_DURATION)
      if (config.speak && !spokenRef.current.has(section.id)) {
        spokenRef.current.add(section.id)
        speakTextWithState(section.text)
      }
    },
    [speakTextWithState],
  )

  // Active section detection: the section crossing the viewport's middle band
  // wins; rapid scrolling settles before anything is spoken.
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return
    const elements = narrations
      .map((section) => document.getElementById(section.id))
      .filter((element): element is HTMLElement => Boolean(element))
    if (!elements.length) return

    const visible = new Map<string, boolean>()
    let candidate: string | null = null
    let timer: ReturnType<typeof setTimeout> | null = null

    const commit = (id: string | null) => {
      const section = narrations.find((entry) => entry.id === id) ?? null
      if (activeRef.current?.id === section?.id) return
      activeRef.current = section
      setActiveSection(section)
      if (!section) return
      if (enabledRef.current) {
        announce(section, { gesture: true, speak: !mutedRef.current })
      }
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => visible.set(entry.target.id, entry.isIntersecting))
        const active = narrations.map((entry) => entry.id).find((id) => visible.get(id)) ?? null
        if (active === candidate) return
        candidate = active
        if (timer) clearTimeout(timer)
        timer = setTimeout(() => commit(active), SECTION_DEBOUNCE)
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: 0 },
    )
    elements.forEach((element) => observer.observe(element))

    const onVisibility = () => {
      if (document.visibilityState !== 'visible') stopNarration()
    }
    document.addEventListener('visibilitychange', onVisibility)

    return () => {
      observer.disconnect()
      if (timer) clearTimeout(timer)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [announce, stopNarration])

  useEffect(() => {
    return () => stopNarration()
  }, [stopNarration])

  const enable = useCallback(() => {
    enabledRef.current = true
    setEnabled(true)
    if (activeRef.current) {
      announce(activeRef.current, { gesture: true, speak: !mutedRef.current })
    }
  }, [announce])

  const disable = useCallback(() => {
    enabledRef.current = false
    setEnabled(false)
    stopNarration()
  }, [stopNarration])

  const toggleMute = useCallback(() => {
    mutedRef.current = !mutedRef.current
    setMuted(mutedRef.current)
    if (mutedRef.current) stopNarration()
  }, [stopNarration])

  const replay = useCallback(() => {
    if (!activeRef.current) return
    speakTextWithState(activeRef.current.text)
  }, [speakTextWithState])

  return {
    enabled,
    muted,
    speaking,
    activeSection,
    supported,
    enable,
    disable,
    toggleMute,
    replay,
  }
}
