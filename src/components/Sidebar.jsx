import { NavLink, useNavigate } from 'react-router-dom'
import api from '../lib/api'
import './Sidebar.css'

export default function Sidebar() {
  const navigate = useNavigate()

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
      <div className="sidebar-brand">
        <h1>Multimarca</h1>
      </div>

      <nav className="sidebar-nav">
        <div className="sidebar-section">
          <p className="sidebar-section-title">Módulos</p>
          <NavLink
            to="/negocios"
            className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
          >
            Negocios
          </NavLink>
          <NavLink
            to="/franquicias"
            className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
          >
            Franquicias
          </NavLink>
          <NavLink
            to="/usuarios"
            className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
          >
            Usuarios
          </NavLink>
          <NavLink
            to="/sesiones"
            className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
          >
            Sesiones
          </NavLink>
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
