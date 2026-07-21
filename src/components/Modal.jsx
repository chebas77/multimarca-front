import './Modal.css'

export default function Modal({ open, onClose, children, title }) {
  if (!open) return null

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        {title && <h2>{title}</h2>}
        {children}
        <button className="modal-close-btn" onClick={onClose} aria-label="Cerrar">
          ✕
        </button>
      </div>
    </div>
  )
}
