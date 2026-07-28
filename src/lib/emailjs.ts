import emailjs from '@emailjs/browser'

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
const AUTO_REPLY_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_AUTO_REPLY_TEMPLATE_ID
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

export interface EmailFormData {
  name: string
  email: string
  subject: string
  message: string
}

export function sendEmail(data: EmailFormData, token?: string) {
  return emailjs.send(
    SERVICE_ID,
    TEMPLATE_ID,
    {
      from_name: data.name,
      from_email: data.email,
      subject: data.subject,
      message: data.message,
      ...(token ? { 'cf-turnstile-response': token } : {}),
    },
    PUBLIC_KEY,
  )
}

export function sendAutoReply(data: EmailFormData) {
  return emailjs.send(
    SERVICE_ID,
    AUTO_REPLY_TEMPLATE_ID,
    {
      to_name: data.name,
      to_email: data.email,
      subject: data.subject,
      message: data.message,
    },
    PUBLIC_KEY,
  )
}
