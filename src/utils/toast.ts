export type ToastType = 'success' | 'error' | 'info'

export interface ToastPayload {
  id: string
  type: ToastType
  message: string
  durationMs: number
}

type ToastSubscriber = (toast: ToastPayload) => void

const subscribers = new Set<ToastSubscriber>()

const emit = (payload: Omit<ToastPayload, 'id' | 'durationMs'> & { durationMs?: number }) => {
  const toast: ToastPayload = {
    ...payload,
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    durationMs: payload.durationMs ?? 2800,
  }
  subscribers.forEach((listener) => listener(toast))
}

export const subscribeToToasts = (listener: ToastSubscriber) => {
  subscribers.add(listener)
  return () => subscribers.delete(listener)
}

export const notify = {
  success: (message: string, durationMs?: number) => emit({ type: 'success', message, durationMs }),
  error: (message: string, durationMs?: number) => emit({ type: 'error', message, durationMs }),
  info: (message: string, durationMs?: number) => emit({ type: 'info', message, durationMs }),
}
