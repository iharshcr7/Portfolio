export interface FormErrors {
  name?: string
  email?: string
  subject?: string
  message?: string
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function validateField(field: string, value: string): string | undefined {
  const v = value.trim()

  switch (field) {
    case 'name':
      if (!v) return 'Name is required'
      if (v.length < 2) return 'Name must be at least 2 characters'
      return undefined

    case 'email':
      if (!v) return 'Email is required'
      if (!EMAIL_RE.test(v)) return 'Please enter a valid email address'
      return undefined

    case 'subject':
      if (!v) return 'Subject is required'
      if (v.length < 3) return 'Subject must be at least 3 characters'
      return undefined

    case 'message':
      if (!v) return 'Message is required'
      if (v.length < 10) return 'Message must be at least 10 characters'
      return undefined

    default:
      return undefined
  }
}

export function validateForm(data: { name: string; email: string; subject: string; message: string }): FormErrors {
  const errors: FormErrors = {}

  for (const field of ['name', 'email', 'subject', 'message'] as const) {
    const error = validateField(field, data[field])
    if (error) {
      errors[field] = error
    }
  }

  return errors
}
