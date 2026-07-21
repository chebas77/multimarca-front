import { useEffect, useState } from 'react'
import api from '../lib/api'

export function usePermisos() {
  const [modulos, setModulos] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    cargarPermisos()
  }, [])

  const cargarPermisos = async () => {
    try {
      setLoading(true)
      setError(null)
      const { data } = await api.get('/rbac/mis-permisos')
      // Manejar nueva estructura ApiResponse
      const modulos = data.data?.modulos || data.modulos || []
      setModulos(modulos)
    } catch (err) {
      console.error('Error al cargar permisos:', err)
      setError(err)
      setModulos([])
    } finally {
      setLoading(false)
    }
  }

  // Verificar si el usuario puede hacer una acción en un módulo
  const puede = (moduloId, accionSlug) => {
    const modulo = modulos.find((m) => m.id === moduloId)
    if (!modulo) return false

    const acciones = modulo.acciones || []
    return acciones.some((a) => a.slug === accionSlug)
  }

  // Verificar si el usuario tiene acceso a un módulo
  const puedeAccederModulo = (moduloId) => {
    return modulos.some((m) => m.id === moduloId)
  }

  return {
    modulos,
    loading,
    error,
    puede,
    puedeAccederModulo,
    recargar: cargarPermisos,
  }
}
