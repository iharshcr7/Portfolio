import { AudioLines, RotateCcw, Volume2, VolumeX, X } from 'lucide-react'
import { useVoiceGuide } from '@/hooks/useVoiceGuide'

/**
 * Voice-guide controls for the avatar: an "enable" pill anchored to the 3D
 * hero area, then a fixed caption with mute / replay / close once enabled.
 */
export function VoiceGuide() {
  const guide = useVoiceGuide()

  return (
    <>
      {!guide.enabled && (
        <div className="absolute bottom-2 right-2 z-20 sm:bottom-3 sm:right-3">
          <button
            type="button"
            onClick={guide.enable}
            className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-primary/30 bg-surface/85 px-3.5 py-2 text-xs font-medium text-primary shadow-[0_8px_24px_-12px_rgba(167,139,250,0.5)] backdrop-blur-md transition-colors hover:bg-surface-hover/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <Volume2 size={14} aria-hidden="true" />
            Enable voice guide
          </button>
        </div>
      )}

      {guide.enabled && (
        <div className="pointer-events-none fixed bottom-3 left-3 right-3 z-40 sm:bottom-5 sm:left-5 sm:right-auto sm:max-w-[340px]">
          <div
            role="status"
            aria-live="polite"
            className="pointer-events-auto rounded-2xl border border-primary/25 bg-surface/92 px-4 py-3 text-xs leading-relaxed text-foreground shadow-[0_14px_40px_-18px_rgba(167,139,250,0.55)] backdrop-blur-md"
          >
            <div className="mb-1.5 flex items-center gap-2 text-[11px] text-primary">
              {guide.speaking ? (
                <AudioLines size={13} aria-hidden="true" className="animate-pulse" />
              ) : (
                <Volume2 size={13} aria-hidden="true" />
              )}
              <span>{guide.activeSection?.label ?? 'Portfolio guide'}</span>
              <span className="ml-auto flex items-center gap-1">
                {guide.supported && (
                  <button
                    type="button"
                    onClick={guide.toggleMute}
                    aria-label={guide.muted ? 'Unmute narration' : 'Mute narration'}
                    aria-pressed={guide.muted}
                    className="inline-flex h-6 w-6 items-center justify-center rounded-full text-muted transition-colors hover:bg-primary/15 hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                  >
                    {guide.muted ? <VolumeX size={13} /> : <Volume2 size={13} />}
                  </button>
                )}
                <button
                  type="button"
                  onClick={guide.replay}
                  aria-label="Replay this section's narration"
                  className="inline-flex h-6 w-6 items-center justify-center rounded-full text-muted transition-colors hover:bg-primary/15 hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                >
                  <RotateCcw size={13} />
                </button>
                <button
                  type="button"
                  onClick={guide.disable}
                  aria-label="Disable voice guide"
                  className="inline-flex h-6 w-6 items-center justify-center rounded-full text-muted transition-colors hover:bg-primary/15 hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                >
                  <X size={13} />
                </button>
              </span>
            </div>
            <p className="text-muted">{guide.activeSection?.text ?? 'Scroll to explore the portfolio.'}</p>
            {!guide.supported && (
              <p className="mt-1 text-[11px] text-muted/80">
                Voice isn't available in this browser, the captions still follow along.
              </p>
            )}
          </div>
        </div>
      )}
    </>
  )
}
