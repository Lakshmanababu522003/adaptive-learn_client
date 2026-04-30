import { useEffect, useState } from 'react'
import { CheckCircle2, AlertCircle, Info } from 'lucide-react'
import { subscribeToToasts, ToastPayload } from '@/utils/toast'

export const ToastViewport = () => {
  const [toasts, setToasts] = useState<ToastPayload[]>([])

  useEffect(() => {
    return subscribeToToasts((toast) => {
      setToasts((prev) => [...prev, toast])
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((item) => item.id !== toast.id))
      }, toast.durationMs)
    })
  }, [])

  return (
    <div className="pointer-events-none fixed right-4 top-4 z-[9999] flex w-full max-w-sm flex-col gap-2">
      {toasts.map((toast) => {
        const tone =
          toast.type === 'success'
            ? 'border-emerald-100 bg-emerald-50 text-emerald-700'
            : toast.type === 'error'
              ? 'border-red-100 bg-red-50 text-red-700'
              : 'border-blue-100 bg-blue-50 text-blue-700'

        return (
          <div
            key={toast.id}
            className={`pointer-events-auto animate-in slide-in-from-top-2 zoom-in-95 flex items-start gap-2 rounded-xl border px-4 py-3 text-xs font-bold shadow-lg ${tone}`}
          >
            {toast.type === 'success' ? (
              <CheckCircle2 size={16} className="mt-0.5 shrink-0" />
            ) : toast.type === 'error' ? (
              <AlertCircle size={16} className="mt-0.5 shrink-0" />
            ) : (
              <Info size={16} className="mt-0.5 shrink-0" />
            )}
            <span>{toast.message}</span>
          </div>
        )
      })}
    </div>
  )
}
