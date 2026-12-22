import { CheckCircle2, Info, X } from 'lucide-react'
import { useCart } from '../context/CartContext'

export default function Toast() {
  const { toast, dismissToast, openCart } = useCart()
  if (!toast) return null

  const isSuccess = toast.type === 'success'

  return (
    <div className="pointer-events-none fixed bottom-5 left-1/2 z-50 -translate-x-1/2 px-4 sm:left-auto sm:right-6 sm:translate-x-0">
      <div
        role="status"
        className="animate-toast-in pointer-events-auto flex items-center gap-3 rounded-2xl border border-[#D97706]/30 bg-[#3B261C] px-4 py-3 text-sm text-[#FFFBF5] shadow-xl shadow-[#3B261C]/25"
      >
        {isSuccess ? (
          <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-[#F59E0B]" />
        ) : (
          <Info className="h-4.5 w-4.5 shrink-0 text-[#FCD34D]" />
        )}
        <span className="max-w-[230px] leading-snug sm:max-w-xs">{toast.message}</span>
        {isSuccess && (
          <button
            type="button"
            onClick={() => {
              dismissToast()
              openCart()
            }}
            className="shrink-0 rounded-full bg-[#D97706] px-2.5 py-1 text-[11px] font-semibold text-white transition hover:bg-[#B45309]"
          >
            View
          </button>
        )}
        <button
          type="button"
          onClick={dismissToast}
          aria-label="Dismiss notification"
          className="text-[#D6BEA8] transition hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  )
}
