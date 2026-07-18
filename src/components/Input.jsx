export default function Input({ label, ...props }) {
  return (
    <label className="input-field">
      {label && <span>{label}</span>}
      <input {...props} />
    </label>
  )
}
