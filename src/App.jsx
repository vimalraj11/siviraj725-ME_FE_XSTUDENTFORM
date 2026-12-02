import { useState } from 'react'
import FormField from './components/FormField.jsx'
import { validateField, validateForm } from './utils/validate.js'

const EMPTY_FORM = { name: '', username: '', college: '', email: '', password: '', address: '' }

const FIELDS = [
  { name: 'name', label: 'Name', placeholder: 'Enter your full name' },
  { name: 'username', label: 'Username', placeholder: 'lowercase only' },
  { name: 'college', label: 'College', placeholder: 'Enter your college' },
  { name: 'email', label: 'Email', placeholder: 'you@example.com' },
  { name: 'password', label: 'Password', type: 'password', placeholder: 'At least 8 characters' },
  { name: 'address', label: 'Address', placeholder: 'Enter your address' },
]

export default function App() {
  const [formData, setFormData] = useState(EMPTY_FORM)
  const [errors, setErrors] = useState({})
  const [success, setSuccess] = useState(false)

  // Once a field shows an error, re-check it while typing so it disappears as soon as it is valid.
  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
    setSuccess(false)
    if (errors[name]) {
      setErrors({ ...errors, [name]: validateField(name, value) })
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const nextErrors = validateForm(formData)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) return

    setSuccess(true)
    setFormData(EMPTY_FORM)
  }

  return (
    <main className="app card">
      <h1 className="title">Student Registration Form</h1>

      {/* noValidate: all checks are done in React so the exact messages always show. */}
      <form className="form" onSubmit={handleSubmit} noValidate>
        {FIELDS.map((field) => (
          <FormField
            key={field.name}
            {...field}
            value={formData[field.name]}
            error={errors[field.name]}
            onChange={handleChange}
          />
        ))}

        <button type="submit" className="btn btn-primary">
          Register
        </button>
      </form>

      {success && (
        <p className="success" role="status">
          Registration successful!
        </p>
      )}
    </main>
  )
}
