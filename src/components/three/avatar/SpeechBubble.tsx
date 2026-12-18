import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Square, Volume2 } from 'lucide-react'
import {
  clearBubble,
  speak,
  stopSpeaking,
  useAvatarScript,
  VOICE_LINE,
} from './avatarScript'

/**
 * Dark-theme speech bubble for the avatar script. Absolutely positioned over
 * the hero, or viewport-anchored for the projects note, so it never shifts layout.
 */
export function SpeechBubble() {
  const { bubble } = useAvatarScript()
  const reduced = useReducedMotion() ?? false
  const [speaking, setSpeaking] = useState(false)

  useEffect(() => {
    if (!bubble) return
    const timer = setTimeout(() => clearBubble(), bubble.duration)
    return () => clearTimeout(timer)
  }, [bubble])

  useEffect(() => {
    if (!bubble) stopSpeaking()
  }, [bubble])

  useEffect(() => {
    return () => stopSpeaking()
  }, [])

  const toggleVoice = () => {
    if (speaking) {
      stopSpeaking()
      setSpeaking(false)
      return
    }
    if (speak(VOICE_LINE)) {
      setSpeaking(true)
      setTimeout(() => setSpeaking(false), 6000)
    }
  }

  const anchored = bubble?.id === 'projects'

  return (
    <div
      className={
        anchored
          ? 'fixed bottom-5 right-4 z-40 w-[min(78vw,270px)] pointer-events-none'
          : 'absolute right-2 top-3 z-20 w-[min(72vw,250px)] sm:right-4 sm:top-4 pointer-events-none'
      }
    >
      <AnimatePresence mode="wait">
        {bubble && (
          <motion.div
            key={bubble.id}
            data-avatar-bubble="active"
            data-avatar-bubble-id={bubble.id}
            role="status"
            aria-live="polite"
            initial={reduced ? false : { opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduced ? undefined : { opacity: 0, y: -6, scale: 0.97 }}
            transition={{ duration: reduced ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-auto relative rounded-2xl border border-primary/30 bg-surface/90 px-3.5 py-2.5 pr-9 text-[13px] leading-relaxed text-foreground shadow-[0_10px_30px_-12px_rgba(167,139,250,0.45)] backdrop-blur-md"
          >
            {bubble.text}
            <button
              type="button"
              onClick={toggleVoice}
              aria-label={speaking ? 'Stop the spoken greeting' : 'Hear the greeting'}
              className="absolute right-1.5 top-1.5 inline-flex h-7 w-7 items-center justify-center rounded-full text-muted transition-colors hover:bg-primary/15 hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
            >
              {speaking ? <Square size={12} /> : <Volume2 size={14} />}
            </button>
            {!anchored && (
              <span
                aria-hidden="true"
                className="absolute -bottom-1.5 left-6 h-3 w-3 rotate-45 border-b border-r border-primary/30 bg-surface/90"
              />
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
