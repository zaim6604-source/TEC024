import { useState } from 'react'
import { SITE, waLink } from '../../data/site'
import { destinations } from '../../data/destinations'
import { useToast } from '../ui/Toast'

const levels = ["Bachelor's", "Master's", 'MBBS', 'PhD', 'Language Course']

const emptyForm = {
  name: '',
  phone: '',
  email: '',
  destination: '',
  level: '',
  message: '',
}

export default function ContactForm() {
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const { showToast } = useToast()

  const update = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    setErrors((prev) => ({ ...prev, [e.target.name]: undefined }))
  }

  const validate = () => {
    const next = {}
    if (!form.name.trim()) next.name = 'Please enter your name.'
    if (!form.phone.trim()) next.phone = 'Please enter your phone number.'
    else if (!/^[+\d][\d\s-]{6,}$/.test(form.phone.trim()))
      next.phone = 'Please enter a valid phone number.'
    if (!form.email.trim()) next.email = 'Please enter your email.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      next.email = 'Please enter a valid email address.'
    if (!form.message.trim()) next.message = 'Please tell us how we can help.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const buildMessage = () =>
    [
      'Hello Travia! I have an enquiry:',
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      `Email: ${form.email}`,
      `Interested Destination: ${form.destination || 'Not specified'}`,
      `Study Level: ${form.level || 'Not specified'}`,
      `Message: ${form.message}`,
    ].join('\n')

  const handleSubmit = () => {
    if (!validate()) {
      showToast('Please fix the highlighted fields.', 'error')
      return
    }
    const msg = buildMessage()
    // Fallback chain: WhatsApp → email.
    const win = window.open(waLink(msg), '_blank', 'noopener,noreferrer')
    if (!win) {
      window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(
        'Website Enquiry',
      )}&body=${encodeURIComponent(msg)}`
    }
    showToast('Thanks! Opening WhatsApp so we can help you right away.')
    setForm(emptyForm)
  }

  const fieldClass = (name) =>
    `w-full rounded-xl border px-4 py-3 font-inter text-ink transition-colors focus-visible:ring-2 focus-visible:ring-cta ${
      errors[name] ? 'border-red-500' : 'border-accent'
    }`

  return (
    <div className="rounded-2xl border border-accent/50 bg-white p-6 shadow-sm md:p-8">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block font-inter text-sm font-medium text-ink">
            Name
          </label>
          <input id="name" name="name" value={form.name} onChange={update} className={fieldClass('name')} placeholder="Full name" />
          {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name}</p>}
        </div>
        <div>
          <label htmlFor="phone" className="mb-1.5 block font-inter text-sm font-medium text-ink">
            Phone
          </label>
          <input id="phone" name="phone" value={form.phone} onChange={update} className={fieldClass('phone')} placeholder="+92 3XX XXXXXXX" />
          {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone}</p>}
        </div>
        <div>
          <label htmlFor="email" className="mb-1.5 block font-inter text-sm font-medium text-ink">
            Email
          </label>
          <input id="email" name="email" type="email" value={form.email} onChange={update} className={fieldClass('email')} placeholder="you@example.com" />
          {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
        </div>
        <div>
          <label htmlFor="destination" className="mb-1.5 block font-inter text-sm font-medium text-ink">
            Interested Destination
          </label>
          <select id="destination" name="destination" value={form.destination} onChange={update} className={fieldClass('destination')}>
            <option value="">Select a destination</option>
            {destinations.map((d) => (
              <option key={d.slug} value={d.name}>
                {d.name}
              </option>
            ))}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="level" className="mb-1.5 block font-inter text-sm font-medium text-ink">
            Study Level
          </label>
          <select id="level" name="level" value={form.level} onChange={update} className={fieldClass('level')}>
            <option value="">Select a study level</option>
            {levels.map((l) => (
              <option key={l} value={l}>
                {l}
              </option>
            ))}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="message" className="mb-1.5 block font-inter text-sm font-medium text-ink">
            Message
          </label>
          <textarea id="message" name="message" rows={4} value={form.message} onChange={update} className={fieldClass('message')} placeholder="Tell us about your study goals..." />
          {errors.message && <p className="mt-1 text-xs text-red-600">{errors.message}</p>}
        </div>
      </div>
      <button
        type="button"
        onClick={handleSubmit}
        className="mt-6 flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-cta px-6 py-3 font-jakarta font-semibold text-white transition-all hover:brightness-110 sm:w-auto sm:px-10"
      >
        <i className="fa-brands fa-whatsapp text-lg" aria-hidden="true" />
        Send via WhatsApp
      </button>
      <p className="mt-3 font-inter text-xs text-ink/50">
        Prefer email? Write to{' '}
        <a href={`mailto:${SITE.email}`} className="font-medium text-primary underline">
          {SITE.email}
        </a>
        .
      </p>
    </div>
  )
}
