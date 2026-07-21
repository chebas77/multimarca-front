import './Input.css'

export default function Input({ label, error, helper, type = 'text', ...props }) {
  const inputClass = error ? 'input-error' : props.className
  return (
    <label className="input-field">
      {label && <span>{label}</span>}
      {type === 'textarea' ? (
        <textarea {...props} className={inputClass} />
      ) : (
        <input type={type} {...props} className={inputClass} />
      )}
      {error && <span className="input-error-text">⚠ {error}</span>}
      {helper && !error && <span className="input-helper">{helper}</span>}
    </label>
  )
}
