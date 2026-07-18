import { NavLink, Navigate, Outlet, Route, Routes } from 'react-router-dom'
import UsuariosPage from './pages/Usuarios/UsuariosPage'
import NegociosPage from './pages/Negocios/NegociosPage'
import FranquiciasPage from './pages/Franquicias/FranquiciasPage'
import LoginPage from './pages/Login/LoginPage'
import ProtectedRoute from './components/ProtectedRoute'
import './App.css'

function AppLayout() {
  return (
    <div className="app-layout">
      <nav className="app-nav">
        <span className="app-brand">Multimarca</span>
        <NavLink to="/negocios">Negocios</NavLink>
        <NavLink to="/franquicias">Franquicias</NavLink>
        <NavLink to="/usuarios">Usuarios</NavLink>
      </nav>

      <main>
        <Outlet />
      </main>
    </div>
  )
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<LoginPage />} />

      <Route
        element={
          <ProtectedRoute>
            <AppLayout />
          </ProtectedRoute>
        }
      >
        <Route path="/negocios" element={<NegociosPage />} />
        <Route path="/franquicias" element={<FranquiciasPage />} />
        <Route path="/usuarios" element={<UsuariosPage />} />
      </Route>
    </Routes>
  )
}

export default App
