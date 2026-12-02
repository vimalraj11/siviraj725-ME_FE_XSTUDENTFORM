export default function FormField({ label, name, type = 'text', placeholder, value, error, onChange }) {
  return (
    <label className="field">
      <span className="field-label">{label}</span>
      <input
        type={type}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className={error ? 'input-error' : ''}
        aria-invalid={Boolean(error)}
      />
      {error && <span className="field-error">{error}</span>}
    </label>
  )
}
