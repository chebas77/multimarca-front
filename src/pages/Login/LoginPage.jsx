import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../../lib/api'
import Input from '../../components/Input'
import Button from '../../components/Button'
import './LoginPage.css'

export default function LoginPage() {
  const navigate = useNavigate()
  const [dni, setDni] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      const { data } = await api.post('/auth/login', { dni, password })
      // data es ApiResponse: { success, statusCode, message, data: { token, usuario } }
      const { token, usuario } = data.data
      localStorage.setItem('token', token)
      localStorage.setItem('usuario', JSON.stringify(usuario))
      navigate('/')
    } catch {
      // el toast global ya mostró el error (interceptor de axios, src/lib/api.js)
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="login-page">
      <div className="login-container">
        <div className="login-logo">
          <h1>Multimarca</h1>
          <p>Sistema de gestión multi-negocio</p>
        </div>
        <div className="login-card">
          <h2>Inicia sesión</h2>
          <form className="login-form" onSubmit={handleSubmit}>
            <Input
              label="DNI"
              type="text"
              value={dni}
              onChange={(e) => setDni(e.target.value)}
              required
              placeholder="Ej: 74374941"
            />
            <Input
              label="Contraseña"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="Tu contraseña"
            />
            <Button
              type="submit"
              disabled={loading}
              loading={loading}
              className="login-submit"
            >
              {loading ? 'Ingresando...' : 'Ingresar'}
            </Button>
          </form>
          <div className="login-footer">
            <p>© 2026 Multimarca. Todos los derechos reservados.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
