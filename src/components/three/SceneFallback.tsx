/**
 * Neutral placeholder for the avatar area while the 3D scene loads
 * (or when WebGL is unavailable). Deliberately abstract: it must never
 * read as a different character.
 */
export function SceneFallback() {
  return (
    <div className="flex h-full w-full items-center justify-center" aria-hidden="true">
      <div className="relative flex h-36 w-36 items-center justify-center">
        <div className="absolute inset-0 rounded-full bg-primary/20 blur-3xl animate-pulse" />
        <div className="absolute inset-4 rounded-full border border-primary/25" />
        <div className="absolute inset-9 rounded-full border border-secondary/20" />
        <span className="relative font-heading text-2xl font-bold gradient-text">HC</span>
      </div>
    </div>
  )
}
