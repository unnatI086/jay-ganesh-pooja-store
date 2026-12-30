export default function BrandLogo({ inverted = false, size = 'md' }) {
  const iconSize = size === 'sm' ? 'h-8 w-8' : size === 'lg' ? 'h-11 w-11' : 'h-9 w-9'
  const titleSize = size === 'sm' ? 'text-lg' : size === 'lg' ? 'text-2xl' : 'text-[21px]'

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <span
        className={`${iconSize} inline-flex shrink-0 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-105 ${
          inverted
            ? 'bg-[#FFFBF5]/15 ring-1 ring-[#F59E0B]/40'
            : 'bg-[#7C2D12] shadow-sm shadow-[#7C2D12]/25'
        }`}
      >
        <svg
          viewBox="0 0 40 40"
          fill="none"
          className="h-[68%] w-[68%]"
          aria-hidden="true"
        >
          {/* Radiant flame */}
          <path
            d="M20 5.5C17.2 10.2 15.2 13.6 15.2 16.8C15.2 19.6 17.3 21.8 20 21.8C22.7 21.8 24.8 19.6 24.8 16.8C24.8 13.6 22.8 10.2 20 5.5Z"
            fill="#F59E0B"
          />
          <path
            d="M20 11.5C18.7 13.9 17.9 15.4 17.9 16.9C17.9 18.2 18.8 19.2 20 19.2C21.2 19.2 22.1 18.2 22.1 16.9C22.1 15.4 21.3 13.9 20 11.5Z"
            fill="#FEF3C7"
          />
          {/* Traditional brass diya bowl */}
          <path
            d="M7.5 23.5C7.5 29.8 13.1 33.5 20 33.5C26.9 33.5 32.5 29.8 32.5 23.5H7.5Z"
            fill={inverted ? '#FEF3C7' : '#FFFBF5'}
          />
          <path
            d="M14 33.5H26L24.5 36H15.5L14 33.5Z"
            fill="#D97706"
          />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-serif font-bold tracking-tight ${titleSize} ${
            inverted ? 'text-[#FFFBF5]' : 'text-[#7C2D12]'
          }`}
        >
          Jay Ganesh
        </span>
        <span
          className={`mt-0.5 text-[9.5px] font-medium uppercase tracking-[0.22em] ${
            inverted ? 'text-[#FCD34D]/90' : 'text-[#D97706]'
          }`}
        >
          Sacred Samagri
        </span>
      </span>
    </span>
  )
}
