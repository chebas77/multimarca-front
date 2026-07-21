import { useNavigate } from 'react-router-dom'
import { usePermisos } from '../hooks/usePermisos'
import api from '../lib/api'
import './Sidebar.css'

export default function Sidebar() {
  const navigate = useNavigate()
  const { modulos, loading } = usePermisos()

  const handleLogout = async () => {
    try {
      await api.post('/auth/logout')
    } catch (err) {
      console.error('Error al cerrar sesión:', err)
    } finally {
      localStorage.removeItem('token')
      localStorage.removeItem('usuario')
      navigate('/login')
    }
  }

  return (
    <aside className="sidebar">
      <div className="sidebar-brand" onClick={() => navigate('/')} style={{ cursor: 'pointer' }}>
        <h1>Multimarca</h1>
      </div>

      <nav className="sidebar-nav">
        {/* Módulos según permisos */}
        {!loading && modulos.length > 0 && (
          <div className="sidebar-section">
            <p className="sidebar-section-title">Módulos</p>
            {modulos.map((modulo) => (
              <button
                key={modulo.id}
                onClick={() => navigate(`/${modulo.slug}`)}
                className="sidebar-link"
              >
                {modulo.nombre}
              </button>
            ))}
          </div>
        )}

        {/* Secciones de administración */}
        <div className="sidebar-section">
          <p className="sidebar-section-title">Administración</p>
          <button
            onClick={() => navigate('/sesiones')}
            className="sidebar-link"
          >
            Sesiones
          </button>
          <button
            onClick={() => navigate('/gestion-modulos')}
            className="sidebar-link"
          >
            Gestión de módulos
          </button>
        </div>
      </nav>

      <div className="sidebar-footer">
        <button className="sidebar-logout-btn" onClick={handleLogout}>
          Cerrar sesión
        </button>
      </div>
    </aside>
  )
}
