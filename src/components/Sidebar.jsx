import { useNavigate, useLocation } from 'react-router-dom'
import { usePermisos } from '../hooks/usePermisos'
import { useTheme } from '../context/ThemeContext'
import api from '../lib/api'
import './Sidebar.css'

export default function Sidebar() {
  const navigate = useNavigate()
  const location = useLocation()
  const { modulos, loading } = usePermisos()
  const { isDark, toggleTheme } = useTheme()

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

  const isActive = (path) => {
    return location.pathname === path || location.pathname.startsWith(path + '/')
  }

  return (
    <aside className="sidebar">
      {/* Marca/Logo */}
      <div className="sidebar-brand" onClick={() => navigate('/')} style={{ cursor: 'pointer' }}>
        <div className="sidebar-logo">
          <div className="logo-icon">V</div>
          <div className="logo-text">
            <h1>Vault</h1>
            <p>Gestor de Franquicias</p>
          </div>
        </div>
      </div>

      {/* Navegación principal */}
      <nav className="sidebar-nav">
        {/* Módulos según permisos */}
        {!loading && modulos.length > 0 && (
          <div className="sidebar-section">
            <p className="sidebar-section-title">Módulos</p>
            {modulos.map((modulo) => (
              <button
                key={modulo.id}
                onClick={() => navigate(`/${modulo.slug}`)}
                className={`sidebar-link ${isActive(`/${modulo.slug}`) ? 'active' : ''}`}
              >
                <span className="sidebar-icon">📦</span>
                <span className="sidebar-label">{modulo.nombre}</span>
              </button>
            ))}
          </div>
        )}

        {/* Secciones de administración */}
        <div className="sidebar-section">
          <p className="sidebar-section-title">Administración</p>
          <button
            onClick={() => navigate('/sesiones')}
            className={`sidebar-link ${isActive('/sesiones') ? 'active' : ''}`}
          >
            <span className="sidebar-icon">⏱️</span>
            <span className="sidebar-label">Sesiones</span>
          </button>
          <button
            onClick={() => navigate('/gestion-modulos')}
            className={`sidebar-link ${isActive('/gestion-modulos') ? 'active' : ''}`}
          >
            <span className="sidebar-icon">⚙️</span>
            <span className="sidebar-label">Gestión de módulos</span>
          </button>
        </div>
      </nav>

      {/* Footer con botones */}
      <div className="sidebar-footer">
        <button className="sidebar-theme-btn" onClick={toggleTheme} title="Cambiar tema">
          <span className="theme-icon">{isDark ? '☀️' : '🌙'}</span>
          <span className="theme-label">{isDark ? 'Claro' : 'Oscuro'}</span>
        </button>
        <button className="sidebar-logout-btn" onClick={handleLogout}>
          <span className="logout-icon">🚪</span>
          <span className="logout-label">Cerrar sesión</span>
        </button>
      </div>
    </aside>
  )
}
