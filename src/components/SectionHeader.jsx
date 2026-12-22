export default function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  className = '',
}) {
  const isCenter = align === 'center'

  return (
    <div className={`${isCenter ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'} ${className}`}>
      {eyebrow && (
        <div
          className={`mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#D97706] ${
            isCenter ? 'justify-center' : ''
          }`}
        >
          <span className="h-px w-6 bg-[#D97706]/60" />
          <span>{eyebrow}</span>
          <span className="h-px w-6 bg-[#D97706]/60" />
        </div>
      )}
      <h2 className="font-serif text-3xl font-semibold tracking-tight text-[#7C2D12] sm:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-base leading-relaxed text-[#6E5547] sm:text-[17px]">
          {subtitle}
        </p>
      )}
    </div>
  )
}
