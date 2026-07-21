import { useNavigate } from 'react-router-dom'
import { usePermisos } from '../../hooks/usePermisos'
import './LandingPage.css'

export default function LandingPage() {
  const navigate = useNavigate()
  const { modulos, loading } = usePermisos()

  if (loading) {
    return (
      <main className="landing-page">
        <div className="landing-header">
          <h1>Multimarca</h1>
          <p>Cargando módulos...</p>
        </div>
      </main>
    )
  }

  return (
    <main className="landing-page">
      <div className="landing-header">
        <h1>Multimarca</h1>
        <p>Bienvenido a tu plataforma de gestión</p>
      </div>

      <section className="landing-modules">
        <h2>Módulos disponibles</h2>

        {modulos.length > 0 ? (
          <div className="modules-grid">
            {modulos.map((modulo) => (
              <div
                key={modulo.id}
                className="module-card"
                onClick={() => navigate(`/${modulo.slug}`)}
              >
                <div className="module-icon">
                  {modulo.icono ? (
                    <span>{modulo.icono}</span>
                  ) : (
                    <span>📦</span>
                  )}
                </div>
                <h3>{modulo.nombre}</h3>
                <p>{modulo.descripcion || 'Sin descripción'}</p>
                <button className="module-btn">Acceder →</button>
              </div>
            ))}
          </div>
        ) : (
          <div className="no-modules">
            <p>No tienes acceso a ningún módulo</p>
          </div>
        )}
      </section>
    </main>
  )
}
