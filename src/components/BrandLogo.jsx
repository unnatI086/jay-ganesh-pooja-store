import { assetUrl } from '../utils/assetUrl'

export default function BrandLogo({ inverted = false, size = 'md' }) {
  const heightClass =
    size === 'sm' ? 'h-9' : size === 'lg' ? 'h-16' : 'h-12 sm:h-13'

  if (inverted) {
    return (
      <span className="inline-flex items-center rounded-xl bg-[#FDECD2] px-3.5 py-2 shadow-sm ring-1 ring-[#E5C896]/45 select-none">
        <img
          src={assetUrl('/images/settu-logo-hd.png')}
          alt="SETTU RITUALS"
          className={`${heightClass} w-auto object-contain`}
        />
      </span>
    )
  }

  return (
    <span className="inline-flex items-center select-none">
      <img
        src={assetUrl('/images/settu-logo-transparent.png')}
        alt="SETTU RITUALS"
        className={`${heightClass} w-auto object-contain`}
      />
    </span>
  )
}
