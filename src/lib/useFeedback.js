import { useEffect, useState } from 'react'

/**
 * Mensaje de éxito que se autolimpia solo después de un rato — para no dejar
 * un "Franquicia creada correctamente" pegado en pantalla para siempre.
 */
export function useFeedback(timeoutMs = 4000) {
  const [message, setMessage] = useState(null)

  useEffect(() => {
    if (!message) return undefined
    const timer = setTimeout(() => setMessage(null), timeoutMs)
    return () => clearTimeout(timer)
  }, [message, timeoutMs])

  return [message, setMessage]
}
