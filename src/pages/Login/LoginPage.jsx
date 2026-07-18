import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api, { parseApiError } from '../../lib/api'
import Input from '../../components/Input'
import Button from '../../components/Button'
import ErrorBanner from '../../components/ErrorBanner'

export default function LoginPage() {
  const navigate = useNavigate()
  const [dni, setDni] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(null)
    setLoading(true)

    try {
      const { data } = await api.post('/auth/login', { dni, password })
      localStorage.setItem('token', data.token)
      localStorage.setItem('usuario', JSON.stringify(data.usuario))
      navigate('/negocios')
    } catch (err) {
      setError(parseApiError(err, 'No se pudo iniciar sesión'))
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="login-page">
      <h1>Iniciar sesión</h1>
      <form onSubmit={handleSubmit}>
        <Input
          label="DNI"
          value={dni}
          onChange={(e) => setDni(e.target.value)}
          required
        />
        <Input
          label="Contraseña"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <ErrorBanner error={error} />
        <Button type="submit" disabled={loading}>
          {loading ? 'Ingresando...' : 'Ingresar'}
        </Button>
      </form>
    </section>
  )
}
