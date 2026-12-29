export function LotusMark({ className = 'h-9 w-9', stroke = 'currentColor' }) {
  return (
    <svg
      viewBox="0 0 80 56"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Center upright lotus petal */}
      <path
        d="M40 6C32.5 16.5 29.5 27.5 31 38.5C33.8 42.5 36.9 44.5 40 44.5C43.1 44.5 46.2 42.5 49 38.5C50.5 27.5 47.5 16.5 40 6Z"
        stroke={stroke}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Delicate central veins */}
      <path d="M40 16V43" stroke={stroke} strokeWidth="1.2" strokeLinecap="round" opacity="0.55" />
      <path d="M40 24L35 35" stroke={stroke} strokeWidth="1.05" strokeLinecap="round" opacity="0.45" />
      <path d="M40 24L45 35" stroke={stroke} strokeWidth="1.05" strokeLinecap="round" opacity="0.45" />

      {/* Inner left & right petals */}
      <path
        d="M31.2 38.2C24 34 19.2 25.5 19.8 14.5C25.6 17.6 29.9 22.8 32.5 28.5"
        stroke={stroke}
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M48.8 38.2C56 34 60.8 25.5 60.2 14.5C54.4 17.6 50.1 22.8 47.5 28.5"
        stroke={stroke}
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Outer sweeping petals */}
      <path
        d="M32 42.5C21.5 41.2 12.8 34.5 8 24.5C15.5 24.2 21.8 26.8 26.6 31.2"
        stroke={stroke}
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M48 42.5C58.5 41.2 67.2 34.5 72 24.5C64.5 24.2 58.2 26.8 53.4 31.2"
        stroke={stroke}
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Base resting petals */}
      <path
        d="M13 38.5C21 44.5 30.2 47.5 40 47.5C49.8 47.5 59 44.5 67 38.5"
        stroke={stroke}
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M27.5 49.5C31.5 51.2 35.8 52 40 52C44.2 52 48.5 51.2 52.5 49.5"
        stroke={stroke}
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.7"
      />
    </svg>
  )
}

export function SmallLotusDivider({ className = 'h-5 w-7', color = '#963B20' }) {
  return (
    <svg viewBox="0 0 40 24" fill="none" className={className} aria-hidden="true">
      <path d="M20 2C16.8 7 15.8 11.8 16.5 16.5C18 18.2 19 18.8 20 18.8C21 18.8 22 18.2 23.5 16.5C24.2 11.8 23.2 7 20 2Z" fill={color} />
      <path d="M15.8 16.8C11.8 15 9.2 11.2 8.8 6.8C12 8.2 14.3 10.6 15.8 13.8" fill={color} opacity="0.88" />
      <path d="M24.2 16.8C28.2 15 30.8 11.2 31.2 6.8C28 8.2 25.7 10.6 24.2 13.8" fill={color} opacity="0.88" />
      <path d="M15.2 18.6C10.2 18.2 6.2 15.6 3.5 12C7.4 11.6 11 12.8 14 15.2" fill={color} opacity="0.72" />
      <path d="M24.8 18.6C29.8 18.2 33.8 15.6 36.5 12C32.6 11.6 29 12.8 26 15.2" fill={color} opacity="0.72" />
      <path d="M11 21.5C14 22.6 17 23 20 23C23 23 26 22.6 29 21.5" stroke={color} strokeWidth="1.4" strokeLinecap="round" opacity="0.6" />
    </svg>
  )
}

export default function BrandLogo({ inverted = false, size = 'md', stacked = true }) {
  const iconClass =
    size === 'sm' ? 'h-8 w-11' : size === 'lg' ? 'h-12 w-16' : 'h-10 w-14'
  const textClass =
    size === 'sm' ? 'text-[14px]' : size === 'lg' ? 'text-[21px]' : 'text-[17px]'
  const strokeColor = inverted ? '#F3DEC0' : '#7F2E18'

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <LotusMark
        className={`${iconClass} shrink-0 transition-transform duration-300 group-hover:scale-105`}
        stroke={strokeColor}
      />
      {stacked ? (
        <span
          className={`flex flex-col font-serif font-semibold uppercase leading-[1.02] tracking-[0.14em] ${textClass} ${
            inverted ? 'text-[#FDF6EC]' : 'text-[#591C12]'
          }`}
        >
          <span>SETTU</span>
          <span>RITUALS</span>
        </span>
      ) : (
        <span
          className={`font-serif font-semibold uppercase tracking-[0.14em] ${textClass} ${
            inverted ? 'text-[#FDF6EC]' : 'text-[#591C12]'
          }`}
        >
          SETTU RITUALS
        </span>
      )}
    </span>
  )
}
