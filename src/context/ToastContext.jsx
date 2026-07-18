import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'
import { registrarManejadorDeToasts } from '../lib/toastBridge'

const ToastContext = createContext(null)

let siguienteId = 1

const ICONO_POR_VARIANTE = { success: '✓', warning: '!', error: '✕' }

/**
 * Popup modal (overlay + cuadro centrado, grande) para TODAS las respuestas
 * de la API — éxito y error — sin que cada página tenga que gestionarlo a
 * mano. api.js llama a emitToast(...) directo desde sus interceptores de
 * axios; este provider solo se registra como el manejador real. Se cierra
 * solo a los 4s, o al hacer click (en la X o en el fondo).
 */
export function ToastProvider({ children }) {
  const [toast, setToast] = useState(null)
  const timerRef = useRef(null)

  const cerrarToast = useCallback(() => {
    setToast(null)
    clearTimeout(timerRef.current)
  }, [])

  const mostrarToast = useCallback((message, variant = 'success') => {
    clearTimeout(timerRef.current)
    setToast({ id: siguienteId++, message, variant })
    timerRef.current = setTimeout(() => setToast(null), 4000)
  }, [])

  useEffect(() => {
    registrarManejadorDeToasts(mostrarToast)
    return () => registrarManejadorDeToasts(null)
  }, [mostrarToast])

  return (
    <ToastContext.Provider value={{ mostrarToast }}>
      {children}
      {toast && (
        <div className="toast-overlay" onClick={cerrarToast}>
          <div
            key={toast.id}
            className={`toast-modal toast-modal-${toast.variant}`}
            onClick={(e) => e.stopPropagation()}
          >
            <span className="toast-modal-icon">{ICONO_POR_VARIANTE[toast.variant]}</span>
            <p className="toast-modal-message">{toast.message}</p>
            <button type="button" className="toast-modal-close" onClick={cerrarToast} aria-label="Cerrar">
              ×
            </button>
          </div>
        </div>
      )}
    </ToastContext.Provider>
  )
}

export function useToast() {
  const context = useContext(ToastContext)
  if (!context) {
    throw new Error('useToast debe usarse dentro de un ToastProvider')
  }
  return context
}
