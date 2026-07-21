import './Button.css'

export default function Button({ children, variant = 'primary', size = 'md', loading = false, ...props }) {
  return (
    <button
      type="button"
      className={`btn btn-${variant} btn-${size}`}
      disabled={loading || props.disabled}
      {...props}
    >
      {loading && <span className="btn-spinner"></span>}
      {children}
    </button>
  )
}
