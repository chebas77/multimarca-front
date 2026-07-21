import { Navigate, Outlet, Route, Routes } from 'react-router-dom'
import { ThemeProvider } from './context/ThemeContext'
import UsuariosPage from './pages/Usuarios/UsuariosPage'
import NegociosPage from './pages/Negocios/NegociosPage'
import FranquiciasPage from './pages/Franquicias/FranquiciasPage'
import SesionesPage from './pages/Sesiones/SesionesPage'
import GestionModulosPage from './pages/GestionModulos/GestionModulosPage'
import LandingPage from './pages/Landing/LandingPage'
import LoginPage from './pages/Login/LoginPage'
import Sidebar from './components/Sidebar'
import ProtectedRoute from './components/ProtectedRoute'
import './App.css'

function AppLayout() {
  return (
    <div className="app-layout">
      <Sidebar />
      <main>
        <Outlet />
      </main>
    </div>
  )
}

function App() {
  return (
    <ThemeProvider>
      <Routes>
        <Route path="/login" element={<LoginPage />} />

        <Route
          element={
            <ProtectedRoute>
              <AppLayout />
            </ProtectedRoute>
          }
        >
          <Route path="/" element={<LandingPage />} />
          <Route path="/negocios" element={<NegociosPage />} />
          <Route path="/franquicias" element={<FranquiciasPage />} />
          <Route path="/usuarios" element={<UsuariosPage />} />
          <Route path="/sesiones" element={<SesionesPage />} />
          <Route path="/gestion-modulos" element={<GestionModulosPage />} />
        </Route>
      </Routes>
    </ThemeProvider>
  )
}

export default App
