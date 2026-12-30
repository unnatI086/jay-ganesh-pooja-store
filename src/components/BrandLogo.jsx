import { assetUrl } from '../utils/assetUrl'

export default function BrandLogo({ inverted = false, size = 'md' }) {
  const heightClass =
    size === 'sm' ? 'h-9' : size === 'lg' ? 'h-14' : 'h-11 sm:h-12'

  if (inverted) {
    return (
      <span className="inline-flex items-center rounded-xl bg-[#FDEDD4] px-3 py-1.5 shadow-sm ring-1 ring-[#E5C896]/40 select-none">
        <img
          src={assetUrl('/images/settu-logo-clean.png')}
          alt="SETTU RITUALS"
          className={`${heightClass} w-auto object-contain`}
        />
      </span>
    )
  }

  return (
    <span className="inline-flex items-center select-none">
      <img
        src={assetUrl('/images/settu-logo-clean.png')}
        alt="SETTU RITUALS"
        className={`${heightClass} w-auto rounded-md object-contain`}
      />
    </span>
  )
}
