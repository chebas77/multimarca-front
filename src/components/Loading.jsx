import './Loading.css'

export default function Loading({ fullPage = false, label = 'Cargando...' }) {
  if (fullPage) {
    return (
      <div className="loading-fullpage">
        <div className="loading-content">
          <div className="loading-spinner"></div>
          <p className="loading-label">{label}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="loading-container">
      <div className="loading-spinner"></div>
      <p className="loading-label">{label}</p>
    </div>
  )
}
