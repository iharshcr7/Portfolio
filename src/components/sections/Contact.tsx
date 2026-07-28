import { useState, type FormEvent } from 'react'
import { motion } from 'framer-motion'
import { Send, Mail, MapPin, Phone, Loader2 } from 'lucide-react'
import { FiGithub, FiLinkedin, FiCode } from 'react-icons/fi'
import { Turnstile } from '@marsidev/react-turnstile'
import toast from 'react-hot-toast'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { socialLinks } from '@/data/socials'
import { contactInfo } from '@/data/contact'
import { ScrollReveal, StaggerReveal } from '@/animations/scrollReveal'
import { staggerItem } from '@/animations/variants'
import { sendEmail, sendAutoReply, type EmailFormData } from '@/lib/emailjs'
import { validateField, validateForm, type FormErrors } from '@/lib/validators'

const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  github: FiGithub,
  linkedin: FiLinkedin,
  code: FiCode,
  mail: Mail,
}

const TURNSTILE_KEY = import.meta.env.VITE_TURNSTILE_SITE_KEY

export default function Contact() {
  const [form, setForm] = useState<EmailFormData>({
    name: '', email: '', subject: '', message: '',
  })
  const [errors, setErrors] = useState<FormErrors>({})
  const [sending, setSending] = useState(false)
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null)
  const [sent, setSent] = useState(false)

  const updateField = (field: keyof EmailFormData, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setErrors({})

    const validationErrors = validateForm(form)
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    if (!turnstileToken && TURNSTILE_KEY) {
      toast.error('Verification failed. Please try again.')
      return
    }

    setSending(true)

    try {
      await sendEmail(form, turnstileToken ?? undefined)
      sendAutoReply(form).catch(() => {})

      setSent(true)
      toast.success('Message sent successfully!')
      setForm({ name: '', email: '', subject: '', message: '' })
      setTurnstileToken(null)
      setTimeout(() => setSent(false), 3000)
    } catch {
      toast.error('Failed to send message. Please try again.')
    } finally {
      setSending(false)
    }
  }

  return (
    <section id="contact" className="relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/4 rounded-full blur-[150px]" />
      </div>

      <div className="container-max section-padding">
        <ScrollReveal>
          <SectionHeading
            title="Get in Touch"
            subtitle="Have a project in mind? Let's build something great together."
          />
        </ScrollReveal>

        <div className="max-w-5xl mx-auto grid lg:grid-cols-5 gap-8">
          <StaggerReveal className="lg:col-span-3">
            <motion.div variants={staggerItem}>
              <Card className="p-6 md:p-8">
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-muted mb-2">
                        Name
                      </label>
                      <input
                        id="name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => updateField('name', e.target.value)}
                        onBlur={(e) => {
                          const err = validateField('name', e.target.value)
                          setErrors((prev) => ({ ...prev, name: err }))
                        }}
                        className="w-full h-12 px-4 rounded-xl bg-surface border border-border text-foreground text-sm placeholder:text-muted/50 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all duration-200"
                        placeholder="Your name"
                      />
                      {errors.name && (
                        <p className="mt-1 text-xs text-red-400">{errors.name}</p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-muted mb-2">
                        Email
                      </label>
                      <input
                        id="email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => updateField('email', e.target.value)}
                        onBlur={(e) => {
                          const err = validateField('email', e.target.value)
                          setErrors((prev) => ({ ...prev, email: err }))
                        }}
                        className="w-full h-12 px-4 rounded-xl bg-surface border border-border text-foreground text-sm placeholder:text-muted/50 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all duration-200"
                        placeholder="your@email.com"
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-red-400">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-muted mb-2">
                      Subject
                    </label>
                    <input
                      id="subject"
                      type="text"
                      required
                      value={form.subject}
                      onChange={(e) => updateField('subject', e.target.value)}
                      onBlur={(e) => {
                        const err = validateField('subject', e.target.value)
                        setErrors((prev) => ({ ...prev, subject: err }))
                      }}
                      className="w-full h-12 px-4 rounded-xl bg-surface border border-border text-foreground text-sm placeholder:text-muted/50 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all duration-200"
                      placeholder="Project collaboration"
                    />
                    {errors.subject && (
                      <p className="mt-1 text-xs text-red-400">{errors.subject}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-muted mb-2">
                      Message
                    </label>
                    <textarea
                      id="message"
                      rows={5}
                      required
                      value={form.message}
                      onChange={(e) => updateField('message', e.target.value)}
                      onBlur={(e) => {
                        const err = validateField('message', e.target.value)
                        setErrors((prev) => ({ ...prev, message: err }))
                      }}
                      className="w-full px-4 py-3 rounded-xl bg-surface border border-border text-foreground text-sm placeholder:text-muted/50 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all duration-200 resize-none"
                      placeholder="Tell me about your project..."
                    />
                    {errors.message && (
                      <p className="mt-1 text-xs text-red-400">{errors.message}</p>
                    )}
                  </div>

                  {TURNSTILE_KEY && (
                    <div className="fixed -left-[9999px]" aria-hidden="true">
                      <Turnstile
                        siteKey={TURNSTILE_KEY}
                        options={{ theme: 'dark', appearance: 'interaction-only' }}
                        onSuccess={setTurnstileToken}
                        onError={() => setTurnstileToken(null)}
                        onExpire={() => setTurnstileToken(null)}
                      />
                    </div>
                  )}

                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    className="w-full"
                    disabled={sending}
                  >
                    {sending ? (
                      <>
                        <Loader2 size={16} className="animate-spin" />
                        Sending...
                      </>
                    ) : sent ? (
                      <>
                        <Send size={16} className="text-success" />
                        Message Sent!
                      </>
                    ) : (
                      <>
                        <Send size={16} />
                        Send Message
                      </>
                    )}
                  </Button>
                </form>
              </Card>
            </motion.div>
          </StaggerReveal>

          <div className="lg:col-span-2 space-y-4">
            <a
              href={`mailto:${contactInfo.email}`}
              className="flex items-center gap-3 p-4 rounded-xl bg-surface/50 border border-border/50 hover:bg-surface-hover transition-colors duration-200"
            >
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <Mail size={18} className="text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted">Email</p>
                <p className="text-sm font-medium">{contactInfo.email}</p>
              </div>
            </a>

            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contactInfo.location)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-4 rounded-xl bg-surface/50 border border-border/50 hover:bg-surface-hover transition-colors duration-200"
            >
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <MapPin size={18} className="text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted">Location</p>
                <p className="text-sm font-medium">{contactInfo.location}</p>
              </div>
            </a>

            <a
              href={`tel:${contactInfo.phone}`}
              className="flex items-center gap-3 p-4 rounded-xl bg-surface/50 border border-border/50 hover:bg-surface-hover transition-colors duration-200"
            >
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <Phone size={18} className="text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted">Phone</p>
                <p className="text-sm font-medium">{contactInfo.phone}</p>
              </div>
            </a>

            <div className="pt-4">
              <p className="text-sm text-muted mb-4">Follow me</p>
              <div className="flex gap-3">
                {socialLinks.map((link) => {
                  const Icon = iconMap[link.icon]
                  if (!Icon) return null
                  return (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-lg bg-surface/50 border border-border/50 flex items-center justify-center text-muted hover:text-foreground hover:bg-surface-hover transition-all duration-200"
                      aria-label={link.label}
                    >
                      <Icon size={18} />
                    </a>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
