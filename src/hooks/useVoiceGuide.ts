import { useCallback, useEffect, useRef, useState } from 'react'
import { narrations, type SectionNarration } from '@/data/narration'
import { forceGesture } from '@/components/three/avatar/avatarScript'
import { speakText, stopSpeech } from '@/utils/speech'

/** Section changes must settle this long before narration commits. */
const SECTION_DEBOUNCE = 350
/** How long the avatar holds the gesture after a section is announced. */
const GESTURE_DURATION = 6500

export interface VoiceGuide {
  muted: boolean
  speaking: boolean
  activeSection: SectionNarration | null
  caption: SectionNarration | null
  supported: boolean
  toggleMute: () => void
  replay: () => void
}

/**
 * Narrates the portfolio's sections with the Web Speech API and drives the
 * avatar's gestures alongside. Narration is attempted automatically; when the
 * browser blocks speech before a user gesture, the pending line is spoken on
 * the first click / tap / key press instead.
 */
export function useVoiceGuide(): VoiceGuide {
  const [muted, setMuted] = useState(false)
  const [speaking, setSpeaking] = useState(false)
  const [activeSection, setActiveSection] = useState<SectionNarration | null>(null)
  const [caption, setCaption] = useState<SectionNarration | null>(null)

  const mutedRef = useRef(false)
  const startedRef = useRef(false)
  const retriedRef = useRef(false)
  const pendingRef = useRef<string | null>(null)
  const activeRef = useRef<SectionNarration | null>(null)
  const spokenRef = useRef(new Set<string>())
  const captionTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  const supported =
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    'SpeechSynthesisUtterance' in window

  const scheduleCaptionClear = useCallback((delay: number) => {
    if (captionTimer.current) clearTimeout(captionTimer.current)
    captionTimer.current = setTimeout(() => setCaption(null), delay)
  }, [])

  const speakNow = useCallback(
    (text: string, sectionId?: string) => {
      pendingRef.current = text
      speakText(text, {
        onStart: () => {
          startedRef.current = true
          pendingRef.current = null
          if (sectionId) spokenRef.current.add(sectionId)
          setSpeaking(true)
        },
        onEnd: () => {
          setSpeaking(false)
          scheduleCaptionClear(2600)
        },
      })
    },
    [scheduleCaptionClear],
  )

  const announce = useCallback(
    (section: SectionNarration) => {
      setCaption(section)
      scheduleCaptionClear(8000)
      forceGesture(section.gesture, GESTURE_DURATION)
      if (mutedRef.current || spokenRef.current.has(section.id)) return
      // Keep the first blocked line (usually the welcome) until speech unlocks.
      if (!startedRef.current && pendingRef.current) return
      speakNow(section.text, section.id)
    },
    [scheduleCaptionClear, speakNow],
  )

  // Unlock speech on the first natural interaction if autoplay was blocked.
  useEffect(() => {
    if (!supported) return
    const unlock = () => {
      if (retriedRef.current) return
      retriedRef.current = true
      if (mutedRef.current) return
      const synth = window.speechSynthesis
      if (synth?.speaking) return
      const text = pendingRef.current ?? activeRef.current?.text
      if (text) speakNow(text, activeRef.current?.id)
    }
    const options: AddEventListenerOptions = { capture: true }
    window.addEventListener('pointerdown', unlock, options)
    window.addEventListener('keydown', unlock, options)
    window.addEventListener('touchstart', unlock, options)
    return () => {
      window.removeEventListener('pointerdown', unlock, options)
      window.removeEventListener('keydown', unlock, options)
      window.removeEventListener('touchstart', unlock, options)
    }
  }, [speakNow, supported])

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
      if (section) announce(section)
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
      if (document.visibilityState !== 'visible') {
        stopSpeech()
        setSpeaking(false)
      }
    }
    document.addEventListener('visibilitychange', onVisibility)

    return () => {
      observer.disconnect()
      if (timer) clearTimeout(timer)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [announce])

  useEffect(() => {
    return () => {
      stopSpeech()
      if (captionTimer.current) clearTimeout(captionTimer.current)
    }
  }, [])

  const toggleMute = useCallback(() => {
    mutedRef.current = !mutedRef.current
    setMuted(mutedRef.current)
    if (mutedRef.current) {
      stopSpeech()
      setSpeaking(false)
    }
  }, [])

  const replay = useCallback(() => {
    if (!activeRef.current) return
    speakNow(activeRef.current.text)
  }, [speakNow])

  return {
    muted,
    speaking,
    activeSection,
    caption,
    supported,
    toggleMute,
    replay,
  }
}
