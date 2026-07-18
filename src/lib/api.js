import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Token vencido/inválido: limpia la sesión y manda a login. Complementa a
// ProtectedRoute, que solo bloquea si NO hay token, no si dejó de ser válido.
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token')
      localStorage.removeItem('usuario')
      if (window.location.pathname !== '/login') {
        window.location.href = '/login'
      }
    }
    return Promise.reject(error)
  },
)

/**
 * Normaliza cualquier error de axios a { status, message } para que los
 * componentes no tengan que repetir `err.response?.data?.error ?? '...'`
 * y para que <ErrorBanner> pueda elegir color según el status.
 * status === null significa que la request ni siquiera llegó a responder
 * (caída de red) — se trata igual que un error de servidor, nunca como 404.
 */
export function parseApiError(err, fallback = 'Ocurrió un error inesperado') {
  return {
    status: err.response?.status ?? null,
    message: err.response?.data?.error ?? fallback,
  }
}

export default api
