import { createContext, useCallback, useContext, useState } from 'react'
import { createPortal } from 'react-dom'

const ToastContext = createContext(null)

export function useToast() {
  const ctx = useContext(ToastContext)
  if (!ctx) throw new Error('useToast must be used within a ToastProvider')
  return ctx
}

let idCounter = 0

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])

  const remove = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }, [])

  const showToast = useCallback(
    (message, variant = 'success') => {
      const id = ++idCounter
      setToasts((prev) => [...prev, { id, message, variant }])
      window.setTimeout(() => remove(id), 4000)
    },
    [remove],
  )

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      {createPortal(
        <div
          className="fixed bottom-4 right-4 z-[120] flex w-[calc(100vw-2rem)] max-w-sm flex-col gap-3"
          aria-live="polite"
          aria-atomic="true"
        >
          {toasts.map((t) => (
            <div
              key={t.id}
              role="status"
              className={`flex items-start gap-3 rounded-2xl p-4 text-white shadow-xl animate-toast-in ${
                t.variant === 'error' ? 'bg-red-600' : 'bg-primary'
              }`}
            >
              <i
                className={`mt-0.5 text-lg ${
                  t.variant === 'error'
                    ? 'fa-solid fa-circle-exclamation'
                    : 'fa-solid fa-circle-check text-cta'
                }`}
                aria-hidden="true"
              />
              <p className="flex-1 font-inter text-sm leading-snug">{t.message}</p>
              <button
                onClick={() => remove(t.id)}
                aria-label="Dismiss notification"
                className="text-white/70 transition-colors hover:text-white"
              >
                <i className="fa-solid fa-xmark" aria-hidden="true" />
              </button>
            </div>
          ))}
        </div>,
        document.body,
      )}
    </ToastContext.Provider>
  )
}
