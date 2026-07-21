import axios from 'axios'
import { emitToast, variantePara } from './toastBridge'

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

// Mensaje del toast según el método HTTP de una mutación exitosa. /auth/*
// queda afuera: login no es "crear un recurso", tiene su propio flujo.
const MENSAJE_POR_METODO = {
  post: 'Se creó correctamente.',
  put: 'Se actualizó correctamente.',
  delete: 'Se eliminó correctamente.',
}

api.interceptors.response.use(
  (response) => {
    const { method, url } = response.config
    const mensaje = MENSAJE_POR_METODO[method]
    if (mensaje && !url?.startsWith('/auth')) {
      emitToast(mensaje, 'success')
    }
    return response
  },
  (error) => {
    const { status, message } = parseApiError(error)
    emitToast(message, variantePara(status))

    // Token vencido/inválido: limpia la sesión y manda a login. Complementa
    // a ProtectedRoute, que solo bloquea si NO hay token, no si dejó de ser válido.
    if (status === 401) {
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
 * Normaliza cualquier error de axios a { status, message }.
 * status === null significa que la request ni siquiera llegó a responder
 * (caída de red) — se trata igual que un error de servidor, nunca como 404.
 */
export function parseApiError(err, fallback = 'Ocurrió un error inesperado') {
  return {
    status: err.response?.status ?? null,
    message: err.response?.data?.message ?? err.response?.data?.error ?? fallback,
  }
}

export default api
