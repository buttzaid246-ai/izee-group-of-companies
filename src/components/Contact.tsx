import { useState, useEffect } from 'react'
import emailjs from '@emailjs/browser'
import { Mail, User, MessageSquare, Send, CheckCircle2, AlertCircle, Tag, Phone, MapPin } from 'lucide-react'

/**
 * ── EmailJS setup (one-time, free) ──────────────────────────────────────
 * 1. Create a free account at https://www.emailjs.com
 * 2. Add an "Email Service" (e.g. your Gmail) — this is where replies land,
 *    it's set on the EmailJS dashboard, not in this code.
 * 3. Create an "Email Template" with variables: {{from_name}}, {{from_email}},
 *    {{subject}}, {{message}} — these match the form fields below.
 * 4. Paste your Service ID, Template ID, and Public Key below.
 * 5. npm install @emailjs/browser
 * ─────────────────────────────────────────────────────────────────────── */
const EMAILJS_SERVICE_ID = 'service_kq00hmb'
const EMAILJS_TEMPLATE_ID = 'template_dixsbcc'
const EMAILJS_PUBLIC_KEY = 'sfkBQvG_v1k6kVVMA'

type Status = 'idle' | 'sending' | 'success' | 'error'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState<Status>('idle')
  const [errorDetail, setErrorDetail] = useState('')

  // Initialize EmailJS once when the component mounts
  useEffect(() => {
    emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY })
  }, [])

  const handleChange = (field: keyof typeof form) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('sending')
    setErrorDetail('')

    try {
      await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
        from_name: form.name,
        from_email: form.email,
        subject: form.subject,
        message: form.message,
      })
      setStatus('success')
      setForm({ name: '', email: '', subject: '', message: '' })
    } catch (err: any) {
      console.error('EmailJS send failed:', err)
      setErrorDetail(err?.text || err?.message || 'Unknown error')
      setStatus('error')
    }
  }

  return (
    <section className="relative bg-[#EAEDF6] py-20 lg:py-28 overflow-hidden">

      {/* Subtle background accents, consistent with the rest of the page */}
      <div className="absolute top-0 left-1/4 w-[450px] h-[450px] rounded-full bg-[#1A2B6B]/[0.05] blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-[#1B8A4E]/[0.07] blur-3xl pointer-events-none" />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Split card: dark info panel (left) + form panel (right) */}
        <div className="grid lg:grid-cols-2 rounded-2xl overflow-hidden shadow-xl shadow-[#1A2B6B]/10 border border-[#1A2B6B]/8">

          {/* Left — info panel */}
          <div className="relative bg-gradient-to-br from-[#1A2B6B] to-[#0A0F1E] p-8 sm:p-10 lg:p-12 flex flex-col justify-center overflow-hidden">

            {/* Decorative glow */}
            <div className="absolute -top-10 -right-10 w-56 h-56 rounded-full bg-[#1B8A4E]/15 blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-40 h-40 rounded-full bg-white/5 blur-2xl pointer-events-none" />

            <div className="relative">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/8 border border-white/15 mb-5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#1B8A4E]" />
                <span className="text-xs font-semibold tracking-wider text-white/90 uppercase">
                  Get In Touch
                </span>
              </div>

              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white leading-tight mb-4">
                Let's talk about your project
              </h2>
              <p className="text-white/70 text-base leading-relaxed mb-9">
                Tell us a bit about what you need and we'll get back to you shortly —
                whether it's a new build, a redesign, or just an idea you're testing.
              </p>

              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-white/8 border border-white/15 flex items-center justify-center flex-shrink-0">
                    <Mail size={15} className="text-white/80" />
                  </div>
                  <span className="text-sm text-white/80">hello@izeegroup.com</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-white/8 border border-white/15 flex items-center justify-center flex-shrink-0">
                    <Phone size={15} className="text-white/80" />
                  </div>
                  <span className="text-sm text-white/80">+92 300 0000000</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-white/8 border border-white/15 flex items-center justify-center flex-shrink-0">
                    <MapPin size={15} className="text-white/80" />
                  </div>
                  <span className="text-sm text-white/80">Lahore, Pakistan</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right — form panel */}
          <div className="bg-white p-8 sm:p-10 lg:p-12">
            <form onSubmit={handleSubmit} className="space-y-5">

              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-[#15224F] mb-1.5">
                    Name
                  </label>
                  <div className="relative">
                    <User size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#1A2B6B]/40" />
                    <input
                      id="name"
                      type="text"
                      required
                      value={form.name}
                      onChange={handleChange('name')}
                      placeholder="Your full name"
                      className="w-full pl-10 pr-4 py-3 rounded-lg border border-[#1A2B6B]/15 text-[#15224F] placeholder:text-[#9aa3c0] focus:outline-none focus:ring-2 focus:ring-[#1A2B6B]/30 focus:border-[#1A2B6B] transition-all duration-200"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-[#15224F] mb-1.5">
                    Email
                  </label>
                  <div className="relative">
                    <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#1A2B6B]/40" />
                    <input
                      id="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={handleChange('email')}
                      placeholder="you@example.com"
                      className="w-full pl-10 pr-4 py-3 rounded-lg border border-[#1A2B6B]/15 text-[#15224F] placeholder:text-[#9aa3c0] focus:outline-none focus:ring-2 focus:ring-[#1A2B6B]/30 focus:border-[#1A2B6B] transition-all duration-200"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-semibold text-[#15224F] mb-1.5">
                  Subject
                </label>
                <div className="relative">
                  <Tag size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#1A2B6B]/40" />
                  <input
                    id="subject"
                    type="text"
                    required
                    value={form.subject}
                    onChange={handleChange('subject')}
                    placeholder="What's this about?"
                    className="w-full pl-10 pr-4 py-3 rounded-lg border border-[#1A2B6B]/15 text-[#15224F] placeholder:text-[#9aa3c0] focus:outline-none focus:ring-2 focus:ring-[#1A2B6B]/30 focus:border-[#1A2B6B] transition-all duration-200"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-[#15224F] mb-1.5">
                  Description
                </label>
                <div className="relative">
                  <MessageSquare size={16} className="absolute left-3.5 top-3.5 text-[#1A2B6B]/40" />
                  <textarea
                    id="message"
                    required
                    rows={5}
                    value={form.message}
                    onChange={handleChange('message')}
                    placeholder="Tell us a bit more about what you need..."
                    className="w-full pl-10 pr-4 py-3 rounded-lg border border-[#1A2B6B]/15 text-[#15224F] placeholder:text-[#9aa3c0] focus:outline-none focus:ring-2 focus:ring-[#1A2B6B]/30 focus:border-[#1A2B6B] transition-all duration-200 resize-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={status === 'sending'}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#1A2B6B] text-white text-sm font-semibold hover:bg-[#15224F] disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-200 group"
              >
                {status === 'sending' ? (
                  'Sending...'
                ) : (
                  <>
                    Send Message
                    <Send size={15} strokeWidth={2.5} className="transition-transform duration-200 group-hover:translate-x-0.5" />
                  </>
                )}
              </button>

              {status === 'success' && (
                <div className="flex items-center gap-2 text-sm font-medium text-[#1B8A4E] bg-[#1B8A4E]/8 border border-[#1B8A4E]/20 rounded-lg px-4 py-3">
                  <CheckCircle2 size={16} />
                  Message sent — we'll be in touch soon.
                </div>
              )}

              {status === 'error' && (
                <div className="flex items-center gap-2 text-sm font-medium text-red-700 bg-red-50 border border-red-200 rounded-lg px-4 py-3">
                  <AlertCircle size={16} />
                  {errorDetail ? `Failed: ${errorDetail}` : 'Something went wrong. Please try again or email us directly.'}
                </div>
              )}

            </form>
          </div>

        </div>

      </div>
    </section>
  )
}