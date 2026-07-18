import { createContext, useCallback, useContext, useRef, useState } from 'react'
import Button from '../components/Button'

const ConfirmContext = createContext(null)

/**
 * Reemplaza window.confirm(...) por un popup propio, con el mismo look del
 * resto de la app (en vez del diálogo feo del navegador). confirm(mensaje)
 * devuelve una Promise<boolean> — se usa igual que window.confirm:
 *   if (!(await confirmar('¿Eliminar X?'))) return
 */
export function ConfirmProvider({ children }) {
  const [dialogo, setDialogo] = useState(null)
  const resolverRef = useRef(null)

  const confirmar = useCallback((mensaje) => {
    return new Promise((resolve) => {
      resolverRef.current = resolve
      setDialogo({ mensaje })
    })
  }, [])

  const responder = (resultado) => {
    setDialogo(null)
    resolverRef.current?.(resultado)
    resolverRef.current = null
  }

  return (
    <ConfirmContext.Provider value={confirmar}>
      {children}
      {dialogo && (
        <div className="modal-overlay" onClick={() => responder(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <p className="confirm-dialog-message">{dialogo.mensaje}</p>
            <div className="module-form-actions">
              <Button variant="secondary" onClick={() => responder(false)}>
                Cancelar
              </Button>
              <Button variant="danger" onClick={() => responder(true)}>
                Aceptar
              </Button>
            </div>
          </div>
        </div>
      )}
    </ConfirmContext.Provider>
  )
}

export function useConfirm() {
  const context = useContext(ConfirmContext)
  if (!context) {
    throw new Error('useConfirm debe usarse dentro de un ConfirmProvider')
  }
  return context
}
