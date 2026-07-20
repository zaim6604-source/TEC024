import { useState } from 'react'
import { SITE, waLink } from '../../data/site'
import { useToast } from './Toast'

export default function QuickApplyWidget() {
  const [open, setOpen] = useState(false)
  const [form, setForm] = useState({ name: '', phone: '', interest: '' })
  const { showToast } = useToast()

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const submit = () => {
    if (!form.name.trim() || !form.phone.trim()) {
      showToast('Please add your name and phone number.', 'error')
      return
    }
    const msg = `Hello Travia! I'd like a free consultation.\nName: ${form.name}\nPhone: ${form.phone}\nInterested in: ${form.interest || 'Not specified'}`
    window.open(waLink(msg), '_blank', 'noopener,noreferrer')
    showToast('Opening WhatsApp — we will be in touch shortly!')
    setForm({ name: '', phone: '', interest: '' })
    setOpen(false)
  }

  return (
    <div className="fixed bottom-6 right-6 z-40">
      {open && (
        <div className="mb-3 w-72 rounded-2xl border border-accent/60 bg-white p-5 shadow-2xl animate-fade-up">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="font-jakarta text-base font-extrabold text-primary">
              Free Consultation
            </h3>
            <button
              onClick={() => setOpen(false)}
              aria-label="Close quick apply"
              className="text-ink/50 hover:text-ink"
            >
              <i className="fa-solid fa-xmark" aria-hidden="true" />
            </button>
          </div>
          <div className="space-y-3">
            <input
              name="name"
              value={form.name}
              onChange={update}
              placeholder="Your name"
              aria-label="Your name"
              className="w-full rounded-xl border border-accent px-4 py-2.5 text-sm text-ink focus-visible:ring-2 focus-visible:ring-cta"
            />
            <input
              name="phone"
              value={form.phone}
              onChange={update}
              placeholder="Phone / WhatsApp"
              aria-label="Phone or WhatsApp"
              className="w-full rounded-xl border border-accent px-4 py-2.5 text-sm text-ink focus-visible:ring-2 focus-visible:ring-cta"
            />
            <input
              name="interest"
              value={form.interest}
              onChange={update}
              placeholder="Interest (e.g. MBBS in China)"
              aria-label="Area of interest"
              className="w-full rounded-xl border border-accent px-4 py-2.5 text-sm text-ink focus-visible:ring-2 focus-visible:ring-cta"
            />
            <button
              onClick={submit}
              className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-cta px-4 py-3 font-jakarta text-sm font-semibold text-white transition-all hover:brightness-110"
            >
              <i className="fa-brands fa-whatsapp text-base" aria-hidden="true" />
              Send on WhatsApp
            </button>
          </div>
        </div>
      )}

      <button
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-label="Open free consultation form"
        className="group flex h-14 items-center gap-3 rounded-full bg-cta px-4 text-white shadow-lg transition-all duration-300 hover:brightness-110"
      >
        <i className="fa-brands fa-whatsapp text-2xl" aria-hidden="true" />
        <span className="max-w-0 overflow-hidden whitespace-nowrap font-jakarta text-sm font-semibold transition-all duration-300 group-hover:max-w-[160px]">
          Free Consultation
        </span>
      </button>
      <span className="sr-only">WhatsApp {SITE.whatsappNumber}</span>
    </div>
  )
}
