import { useEffect, useRef, useState } from 'react'
import { Send, CheckCircle2, AlertCircle, User, Mail, Phone, MessageSquare, Sparkles, ArrowRight } from 'lucide-react'
import emailjs from '@emailjs/browser'

const EMAILJS_SERVICE_ID = 'service_kq00hmb'
const EMAILJS_TEMPLATE_ID = 'template_dixsbcc'
const EMAILJS_PUBLIC_KEY = 'sfkBQvG_v1k6kVVMA'

const highlights = [
  { text: 'Reply within 24 hours' },
  { text: 'Free consultation call' },
  { text: 'No commitment required' },
  { text: 'Pakistan-based team' },
]

function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [threshold])
  return { ref, visible }
}

export default function ContactForm() {
  const left = useInView(0.1)
  const right = useInView(0.1)

  const formRef = useRef<HTMLFormElement>(null)
  const [focused, setFocused] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.message) return
    setLoading(true)
    setStatus('idle')
    try {
      await emailjs.sendForm(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        formRef.current!,
        EMAILJS_PUBLIC_KEY
      )
      setStatus('success')
      setForm({ name: '', email: '', phone: '', message: '' })
    } catch {
      setStatus('error')
    } finally {
      setLoading(false)
    }
  }

  const inputBase =
    'w-full bg-white rounded-2xl px-4 text-[#0A0F1E] text-sm outline-none transition-all duration-300 border-2 placeholder:text-[#4A5568]/40'
  const getBorder = (field: string) =>
    focused === field ? 'border-[#1B8A4E]' : 'border-[#6AB39D]/40'

  return (
    <section className="relative bg-[#1A2B6B] py-24 overflow-hidden">

      {/* Background blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#1565C0]/30 blur-3xl" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-[#1B8A4E]/20 blur-3xl" />
      </div>

      {/* Dot grid */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* LEFT — Content */}
          <div
            ref={left.ref}
            className={`transition-all duration-700 ${
              left.visible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
            }`}
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/15 bg-white/8 mb-6">
              <Sparkles size={13} className="text-[#1B8A4E]" />
              <span
                className="text-white/70 text-sm font-medium"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                Start a Conversation
              </span>
            </div>

            {/* Heading */}
            <h2
              className="text-4xl md:text-5xl font-bold text-white leading-tight mb-5"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              Let's Build{' '}
              <span className="relative inline-block">
                Something
                <span
                  className={`absolute -bottom-1 left-0 h-[3px] rounded-full bg-gradient-to-r from-[#1B8A4E] to-[#1565C0] transition-all duration-1000 delay-500 ${
                    left.visible ? 'w-full' : 'w-0'
                  }`}
                />
              </span>
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1B8A4E] to-[#6AB39D]">
                Great Together
              </span>
            </h2>

            {/* Description */}
            <p
              className="text-white/55 text-base leading-relaxed mb-8 max-w-md"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Whether you need a website, a mobile app, AI integration, or digital
              marketing — we're here to help. Tell us about your project and we'll
              get back to you within 24 hours.
            </p>

            {/* Highlights */}
            <div className="flex flex-col gap-3 mb-10">
              {highlights.map((item, i) => (
                <div
                  key={item.text}
                  className={`flex items-center gap-3 transition-all duration-500 ${
                    left.visible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'
                  }`}
                  style={{ transitionDelay: `${300 + i * 100}ms` }}
                >
                  <div className="w-5 h-5 rounded-full bg-[#1B8A4E]/20 flex items-center justify-center flex-shrink-0">
                    <ArrowRight size={11} className="text-[#1B8A4E]" />
                  </div>
                  <span
                    className="text-white/65 text-sm"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    {item.text}
                  </span>
                </div>
              ))}
            </div>

            {/* Divider */}
            <div className="w-16 h-[2px] bg-gradient-to-r from-[#1B8A4E] to-transparent rounded-full" />
          </div>

          {/* RIGHT — Form Card */}
          <div
            ref={right.ref}
            className={`transition-all duration-700 delay-200 ${
              right.visible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
            }`}
          >
            <div className="bg-white rounded-3xl p-8 shadow-2xl shadow-black/30">

              {/* Card header */}
              <div className="mb-7">
                <h3
                  className="text-[#0A0F1E] text-xl font-bold mb-1"
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                  Send Us a Message
                </h3>
                <p
                  className="text-[#4A5568] text-sm"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  Fill out the form below and we'll respond shortly.
                </p>
              </div>

              {status === 'success' ? (
                <div className="flex flex-col items-center justify-center py-12 text-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-[#1B8A4E]/10 flex items-center justify-center">
                    <CheckCircle2 size={32} className="text-[#1B8A4E]" />
                  </div>
                  <h4
                    className="text-[#0A0F1E] text-lg font-bold"
                    style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                  >
                    Message Sent!
                  </h4>
                  <p
                    className="text-[#4A5568] text-sm max-w-xs"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    Thank you for reaching out. We'll get back to you within 24 hours.
                  </p>
                  <button
                    onClick={() => setStatus('idle')}
                    className="mt-2 px-6 py-2.5 rounded-xl bg-[#1A2B6B] text-white text-sm font-semibold hover:bg-[#1565C0] transition-colors"
                    style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                  >
                    Send Another
                  </button>
                </div>
              ) : (
                <form ref={formRef} onSubmit={handleSubmit} className="flex flex-col gap-4">

                  {/* Name */}
                  <div className="relative">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none">
                      <User size={16} className={focused === 'name' ? 'text-[#1B8A4E]' : 'text-[#4A5568]/40'} />
                    </div>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      onFocus={() => setFocused('name')}
                      onBlur={() => setFocused(null)}
                      placeholder="Your Full Name"
                      required
                      className={`${inputBase} ${getBorder('name')} h-[52px] pl-11`}
                      style={{ fontFamily: "'Inter', sans-serif" }}
                    />
                  </div>

                  {/* Email */}
                  <div className="relative">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none">
                      <Mail size={16} className={focused === 'email' ? 'text-[#1B8A4E]' : 'text-[#4A5568]/40'} />
                    </div>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      onFocus={() => setFocused('email')}
                      onBlur={() => setFocused(null)}
                      placeholder="Your Email Address"
                      required
                      className={`${inputBase} ${getBorder('email')} h-[52px] pl-11`}
                      style={{ fontFamily: "'Inter', sans-serif" }}
                    />
                  </div>

                  {/* Phone */}
                  <div className="relative">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none">
                      <Phone size={16} className={focused === 'phone' ? 'text-[#1B8A4E]' : 'text-[#4A5568]/40'} />
                    </div>
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      onFocus={() => setFocused('phone')}
                      onBlur={() => setFocused(null)}
                      placeholder="Phone Number (optional)"
                      className={`${inputBase} ${getBorder('phone')} h-[52px] pl-11`}
                      style={{ fontFamily: "'Inter', sans-serif" }}
                    />
                  </div>

                  {/* Message */}
                  <div className="relative">
                    <div className="absolute left-4 top-4 pointer-events-none">
                      <MessageSquare size={16} className={focused === 'message' ? 'text-[#1B8A4E]' : 'text-[#4A5568]/40'} />
                    </div>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      onFocus={() => setFocused('message')}
                      onBlur={() => setFocused(null)}
                      placeholder="Tell us about your project..."
                      required
                      rows={4}
                      className={`${inputBase} ${getBorder('message')} pt-4 pl-11 resize-none`}
                      style={{ fontFamily: "'Inter', sans-serif" }}
                    />
                  </div>

                  {/* Error */}
                  {status === 'error' && (
                    <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-red-50 border border-red-100">
                      <AlertCircle size={15} className="text-red-500 flex-shrink-0" />
                      <p className="text-red-600 text-xs" style={{ fontFamily: "'Inter', sans-serif" }}>
                        Something went wrong. Please try again or email us directly.
                      </p>
                    </div>
                  )}

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={loading}
                    className="flex items-center justify-center gap-2 h-[52px] rounded-2xl bg-[#1A2B6B] hover:bg-[#1565C0] text-white font-semibold text-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#1A2B6B]/30 disabled:opacity-60 disabled:cursor-not-allowed disabled:translate-y-0"
                    style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                  >
                    {loading ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send size={15} />
                        Send Message
                      </>
                    )}
                  </button>

                </form>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}