import { useState } from 'react'
import './ModuleCard.css'

export default function ModuleCard({ module, endpoints, loading }) {
  const [isOpen, setIsOpen] = useState(false)

  const methodColors = {
    GET: 'method-get',
    POST: 'method-post',
    PUT: 'method-put',
    DELETE: 'method-delete',
    PATCH: 'method-post',
  }

  return (
    <div className="module-card">
      <div className="module-header" onClick={() => setIsOpen(!isOpen)}>
        <div className="module-info">
          <div className="module-title">
            <span className="module-icon">{module.icono || '📦'}</span>
            {module.nombre}
          </div>
          <div className="module-desc">{module.descripcion || 'Sin descripción'}</div>
        </div>
        <div className={`chevron ${isOpen ? 'open' : ''}`}>▼</div>
      </div>

      {isOpen && (
        <div className="module-endpoints">
          {loading ? (
            <div className="endpoints-loading">Cargando endpoints...</div>
          ) : endpoints && endpoints.length > 0 ? (
            <div className="endpoints-grid">
              {endpoints.map((endpoint) => (
                <div key={`${endpoint.id}`} className="endpoint-badge">
                  <span className={`method-badge ${methodColors[endpoint.metodo]}`}>
                    {endpoint.metodo}
                  </span>
                  <span className="endpoint-path">{endpoint.path}</span>
                </div>
              ))}
            </div>
          ) : (
            <div className="endpoints-empty">No hay endpoints asociados</div>
          )}
        </div>
      )}
    </div>
  )
}
