import { useCallback, useEffect, useState } from 'react'
import api, { parseApiError } from './api'

/**
 * Hook genérico de CRUD sobre un recurso REST (basePath tipo '/franquicias').
 * No sabe nada del dominio — cada página decide qué campos manda/muestra.
 */
export function useCrud(basePath) {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const reload = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const { data } = await api.get(basePath)
      // Manejar ApiResponse: los datos están en data.data si es un objeto con estructura ApiResponse
      // Si data es directamente un array, es una respuesta vieja
      const items = Array.isArray(data) ? data : data.data || []
      setItems(items)
    } catch (err) {
      setError(parseApiError(err, 'No se pudo cargar la información'))
    } finally {
      setLoading(false)
    }
  }, [basePath])

  useEffect(() => {
    reload()
  }, [reload])

  const create = async (payload) => {
    await api.post(basePath, payload)
    await reload()
  }

  const update = async (id, payload) => {
    await api.put(`${basePath}/${id}`, payload)
    await reload()
  }

  const remove = async (id) => {
    await api.delete(`${basePath}/${id}`)
    await reload()
  }

  return { items, loading, error, reload, create, update, remove }
}
