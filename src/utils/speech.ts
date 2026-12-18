/**
 * One speech engine and one voice for the whole site.
 *
 * Priority: male Indian English (en-IN) -> other male English ->
 * consistent English fallback. Female voices are never selected on purpose.
 * Browser metadata carries no gender field, so gender is inferred from the
 * known voice names below; unknown names fall to the neutral tiers.
 */

const FEMALE_NAMES =
  /\b(female|heera|kalpana|neerja|zira|aria|jenny|samantha|victoria|karen|moira|tessa|fiona|susan|hazel|sonia|libby|michelle|swara|google us english)\b/i
const MALE_NAMES =
  /\b(male|ravi|prabhat|gautam|hemant|david|mark|guy|daniel|alex|fred|james|eric|christopher|aaron|arthur|oliver|thomas|jorge|diego|rocko)\b/i

interface SpeechHandlers {
  onStart?: () => void
  onEnd?: () => void
}

let cachedVoice: SpeechSynthesisVoice | null | undefined
let generation = 0

function getSynth() {
  return typeof window !== 'undefined' && 'speechSynthesis' in window ? window.speechSynthesis : null
}

function scoreVoice(voice: SpeechSynthesisVoice): number {
  if (FEMALE_NAMES.test(voice.name)) return -1
  const male = MALE_NAMES.test(voice.name)
  const indian = voice.lang === 'en-IN'
  if (indian && male) return 100
  if (male) return voice.lang === 'en-US' ? 80 : 70
  if (indian) return 50
  return voice.lang === 'en-US' ? 40 : 30
}

function selectVoice(voices: SpeechSynthesisVoice[]) {
  let best: SpeechSynthesisVoice | null = null
  let bestScore = 0
  for (const voice of voices) {
    if (!voice.lang.startsWith('en')) continue
    const score = scoreVoice(voice)
    if (score > bestScore) {
      best = voice
      bestScore = score
    }
  }
  return best
}

/** The selected voice, cached once the browser has loaded its voice list. */
export function getSelectedVoice(): SpeechSynthesisVoice | null {
  if (cachedVoice !== undefined) return cachedVoice
  const synth = getSynth()
  if (!synth) return null
  const voices = synth.getVoices()
  // an empty list means voices are still loading: don't cache the miss
  if (!voices.length) return null
  cachedVoice = selectVoice(voices)
  return cachedVoice
}

function whenVoicesReady(callback: () => void) {
  const synth = getSynth()
  if (!synth) return
  if (synth.getVoices().length) {
    callback()
    return
  }
  const handler = () => {
    synth.removeEventListener('voiceschanged', handler)
    callback()
  }
  synth.addEventListener('voiceschanged', handler)
}

/**
 * Speaks `text` with the shared voice. Any queued or active utterance is
 * cancelled first, so narration can never overlap.
 */
export function speakText(text: string, handlers: SpeechHandlers = {}): boolean {
  const synth = getSynth()
  if (!synth || typeof SpeechSynthesisUtterance === 'undefined') return false
  generation += 1
  const token = generation
  whenVoicesReady(() => {
    if (token !== generation) return // superseded while waiting for voices
    if (synth.speaking || synth.pending) synth.cancel()
    // Chrome can leave the queue paused after a cancel, which swallows the next line
    if (synth.paused) synth.resume()
    const utterance = new SpeechSynthesisUtterance(text)
    const voice = getSelectedVoice()
    if (voice) {
      utterance.voice = voice
      utterance.lang = voice.lang
    } else {
      utterance.lang = 'en-US'
    }
    utterance.rate = 0.98
    utterance.pitch = 1
    utterance.onstart = () => handlers.onStart?.()
    utterance.onend = () => handlers.onEnd?.()
    utterance.onerror = () => handlers.onEnd?.()
    synth.speak(utterance)
  })
  return true
}

export function stopSpeech() {
  generation += 1
  getSynth()?.cancel()
}

/**
 * Resolve the voice list as early as possible so the first narration starts
 * without waiting for `voiceschanged`.
 */
export function warmUpSpeech() {
  const synth = getSynth()
  if (!synth) return
  getSelectedVoice()
  if (!synth.getVoices().length) {
    const handler = () => {
      synth.removeEventListener('voiceschanged', handler)
      getSelectedVoice()
    }
    synth.addEventListener('voiceschanged', handler)
  }
}
