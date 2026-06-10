import type { Toast } from '../types'

type Props = {
  toasts: Toast[]
}

export function ToastStack({ toasts }: Props) {
  return (
    <div className="toast-stack" aria-live="polite">
      {toasts.map((toast) => (
        <div className={`toast toast-${toast.tone}`} key={toast.id}>{toast.message}</div>
      ))}
    </div>
  )
}
