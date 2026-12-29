export function BotanicalCorner({ className = '', color = '#C49A6C' }) {
  return (
    <svg
      viewBox="0 0 180 220"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <g stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        {/* Main graceful stem */}
        <path d="M12 215C28 165 44 128 96 65" />
        {/* Leaves */}
        <path d="M36 160C16 146 10 124 22 106C38 118 46 138 36 160Z" />
        <path d="M22 106L36 160" opacity="0.5" />
        <path d="M54 126C60 100 78 88 98 92C92 114 76 128 54 126Z" />
        <path d="M98 92L54 126" opacity="0.5" />
        <path d="M74 96C62 72 68 48 86 38C94 58 92 80 74 96Z" />
        <path d="M86 38L74 96" opacity="0.5" />
        <path d="M96 65C110 40 132 30 152 38C142 60 122 72 96 65Z" />
        <path d="M152 38L96 65" opacity="0.5" />
        <path d="M28 188C54 176 76 184 86 202C64 206 42 202 28 188Z" />
        <path d="M86 202L28 188" opacity="0.5" />
      </g>
    </svg>
  )
}

export function MandalaCorner({ className = '', color = '#F3DEC0' }) {
  return (
    <svg viewBox="0 0 140 140" fill="none" className={className} aria-hidden="true">
      <g stroke={color} strokeWidth="1.2" opacity="0.45">
        <circle cx="0" cy="140" r="36" />
        <circle cx="0" cy="140" r="58" />
        <circle cx="0" cy="140" r="82" />
        <path d="M0 104C16 110 26 122 36 140" />
        <path d="M0 82C22 92 40 112 58 140" />
        <path d="M0 58C30 74 56 102 82 140" />
        <path d="M18 140C18 122 8 112 0 104" />
        <path d="M36 122C50 108 48 88 30 74" />
        <path d="M54 140C54 114 40 94 20 82" />
      </g>
    </svg>
  )
}
