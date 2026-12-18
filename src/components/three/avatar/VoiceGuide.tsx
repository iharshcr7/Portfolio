import { useEffect } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { AudioLines, RotateCcw, Volume2, VolumeX } from 'lucide-react'
import { useVoiceGuide } from '@/hooks/useVoiceGuide'
import { warmUpSpeech } from '@/utils/speech'

/**
 * Automatic narration controls: a small mute / replay cluster plus the caption
 * of whatever the avatar is saying. Fixed to the viewport so it follows the
 * visitor through the sections without blocking them.
 */
export function VoiceGuide() {
  const guide = useVoiceGuide()
  const reduced = useReducedMotion() ?? false

  // Resolve the voice list before the first narration attempt.
  useEffect(() => {
    warmUpSpeech()
  }, [])

  return (
    <div className="pointer-events-none fixed bottom-3 left-3 z-40 flex w-[min(86vw,320px)] flex-col items-start gap-2 sm:bottom-5 sm:left-5">
      <AnimatePresence>
        {guide.caption && (
          <motion.div
            key={guide.caption.id}
            role="status"
            aria-live="polite"
            initial={reduced ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: reduced ? 0 : 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-auto rounded-2xl border border-primary/25 bg-surface/90 px-4 py-3 text-xs leading-relaxed text-muted shadow-[0_14px_40px_-18px_rgba(167,139,250,0.55)] backdrop-blur-md"
          >
            <p className="mb-1 flex items-center gap-1.5 text-[11px] text-primary">
              {guide.speaking ? (
                <AudioLines size={13} aria-hidden="true" className="animate-pulse" />
              ) : (
                <Volume2 size={13} aria-hidden="true" />
              )}
              {guide.caption.label}
            </p>
            {guide.caption.text}
          </motion.div>
        )}
      </AnimatePresence>

      {guide.supported && (
        <div className="pointer-events-auto inline-flex items-center gap-0.5 rounded-full border border-border/70 bg-surface/80 p-1 shadow-[0_8px_24px_-14px_rgba(0,0,0,0.8)] backdrop-blur-md">
          <button
            type="button"
            onClick={guide.toggleMute}
            aria-label={guide.muted ? 'Unmute narration' : 'Mute narration'}
            aria-pressed={guide.muted}
            className="inline-flex h-7 w-7 items-center justify-center rounded-full text-muted transition-colors hover:bg-primary/15 hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
          >
            {guide.muted ? <VolumeX size={14} /> : <Volume2 size={14} />}
          </button>
          <button
            type="button"
            onClick={guide.replay}
            aria-label="Replay this section's narration"
            className="inline-flex h-7 w-7 items-center justify-center rounded-full text-muted transition-colors hover:bg-primary/15 hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
          >
            <RotateCcw size={14} />
          </button>
        </div>
      )}
    </div>
  )
}
