import { createContext, useContext, useMemo, useState } from 'react'

const NegocioContext = createContext(null)

/**
 * Guarda la sede (negocio) activa y expone un contador de refetch que
 * cambia cada vez que el usuario cambia de sede. Relevante para dueños
 * de franquicia con selector de sede (ver spec sección 7).
 */
export function NegocioProvider({ children }) {
  const [negocioActualId, setNegocioActualId] = useState(null)
  const [negociosDisponibles, setNegociosDisponibles] = useState([])
  const [refetchToken, setRefetchToken] = useState(0)

  const seleccionarNegocio = (negocioId) => {
    setNegocioActualId(negocioId)
    setRefetchToken((token) => token + 1)
  }

  const value = useMemo(
    () => ({
      negocioActualId,
      negociosDisponibles,
      setNegociosDisponibles,
      refetchToken,
      seleccionarNegocio,
    }),
    [negocioActualId, negociosDisponibles, refetchToken],
  )

  return <NegocioContext.Provider value={value}>{children}</NegocioContext.Provider>
}

export function useNegocio() {
  const context = useContext(NegocioContext)
  if (!context) {
    throw new Error('useNegocio debe usarse dentro de un NegocioProvider')
  }
  return context
}
