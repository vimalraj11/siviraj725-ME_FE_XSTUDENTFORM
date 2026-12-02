const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/** Returns the error message for one field, or '' when it is valid. */
export function validateField(name, value) {
  const text = value.trim()
  switch (name) {
    case 'name':
      return text ? '' : 'Name is required'
    case 'username':
      return /[A-Z]/.test(value) ? 'Username must be lowercase only' : ''
    case 'college':
      return text ? '' : 'College is required'
    case 'email':
      return EMAIL_PATTERN.test(text) ? '' : 'Enter a valid email address'
    case 'password':
      return value.length >= 8 ? '' : 'Password must be at least 8 characters'
    case 'address':
      return text ? '' : 'Address is required'
    default:
      return ''
  }
}

/** Returns an object of { field: message } for every invalid field. */
export function validateForm(formData) {
  const errors = {}
  Object.keys(formData).forEach((name) => {
    const message = validateField(name, formData[name])
    if (message) errors[name] = message
  })
  return errors
}
