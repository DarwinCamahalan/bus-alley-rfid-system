/**
 * Card being tapped on the admin reader. Replaces the 461 x 338 GIF the original
 * used: this is drawn, so it stays sharp at any size, matches the 2px lucide
 * stroke the rest of the app uses, and stops moving under prefers-reduced-motion
 * (the keyframes are disabled in globals.css).
 */
export function ScanGraphic({ className }) {
  return (
    <svg viewBox="0 0 168 116" className={className} role="img" aria-label="Tap the card on the reader" focusable="false">
      <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        {/* Reader: post and head */}
        <rect x="112" y="16" width="44" height="66" rx="6" />
        <path d="M134 82v18" />
        <path d="M118 100h32" />
        <circle cx="134" cy="40" r="5" />
        <path d="M134 56v6" opacity="0.5" />

        {/* Signal arcs, lit in turn */}
        <g stroke="var(--primary)">
          <path d="M106 36a16 16 0 0 0 0 24" style={{ animation: 'scan-wave 1.8s ease-in-out infinite' }} />
          <path d="M96 28a28 28 0 0 0 0 40" style={{ animation: 'scan-wave 1.8s ease-in-out .22s infinite' }} />
          <path d="M86 20a40 40 0 0 0 0 56" style={{ animation: 'scan-wave 1.8s ease-in-out .44s infinite' }} />
        </g>

        {/* The card itself, sliding towards the reader */}
        <g style={{ animation: 'scan-tap 1.8s ease-in-out infinite' }}>
          <rect x="12" y="30" width="62" height="40" rx="5" />
          <path d="M22 42h14v10H22z" />
          <path d="M22 60h30" opacity="0.6" />
        </g>
      </g>
    </svg>
  )
}
