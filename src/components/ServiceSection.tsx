import { useEffect, useRef, useState } from 'react'
import { ArrowRight, X, Upload, CheckCircle, Loader2, Phone, Mail, Building2, FileText, User } from 'lucide-react'
import emailjs from '@emailjs/browser'

const EMAILJS_SERVICE_ID  = 'service_kq00hmb'
const EMAILJS_TEMPLATE_ID = 'template_dixsbcc'
const EMAILJS_PUBLIC_KEY  = 'sfkBQvG_v1k6kVVMA'
const UPLOADCARE_PUBLIC_KEY = 'b8b43b850cb7c6bc9d44'

function useInView(threshold = 0.1) {
  const ref = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true) },
      { threshold }
    )
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [threshold])
  return { ref, inView }
}

// ─── Upload to Uploadcare ───────────────────────────────────────────────────
async function uploadToUploadcare(file: File): Promise<string> {
  const formData = new FormData()
  formData.append('UPLOADCARE_PUB_KEY', UPLOADCARE_PUBLIC_KEY)
  formData.append('UPLOADCARE_STORE', '1')
  formData.append('file', file)
  const res = await fetch('https://upload.uploadcare.com/base/', { method: 'POST', body: formData })
  if (!res.ok) throw new Error('Upload failed')
  const data = await res.json()
  return `https://ucarecdn.com/${data.file}/`
}

// ─── Form Modal ─────────────────────────────────────────────────────────────
interface FormModalProps {
  serviceName: string
  onClose: () => void
}

function FormModal({ serviceName, onClose }: FormModalProps) {
  const [form, setForm] = useState({
    name: '', email: '', phone: '', company: '', description: '',
  })
  const [file, setFile]           = useState<File | null>(null)
  const [uploading, setUploading] = useState(false)
  const [sending, setSending]     = useState(false)
  const [done, setDone]           = useState(false)
  const [error, setError]         = useState('')
  const fileRef = useRef<HTMLInputElement>(null)

  // Lock body scroll
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [])

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0]
    if (!f) return
    if (f.size > 30 * 1024 * 1024) { setError('File must be under 30MB'); return }
    setError(''); setFile(f)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.description) {
      setError('Name, email and description are required.'); return
    }
    setError('')

    let fileUrl = ''
    if (file) {
      setUploading(true)
      try { fileUrl = await uploadToUploadcare(file) }
      catch { setError('File upload failed. Try again.'); setUploading(false); return }
      setUploading(false)
    }

    setSending(true)
    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          service_name: serviceName,
          from_name:    form.name,
          from_email:   form.email,
          phone:        form.phone  || 'Not provided',
          company:      form.company || 'Not provided',
          description:  form.description,
          file_url:     fileUrl || 'No file attached',
        },
        EMAILJS_PUBLIC_KEY
      )
      setDone(true)
    } catch {
      setError('Failed to send. Please try again.')
    }
    setSending(false)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />

      {/* Modal */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">

        {/* Top accent */}
        <div className="h-[3px] bg-gradient-to-r from-[#1A2B6B] via-[#1565C0] to-[#1B8A4E] rounded-t-2xl" />

        <div className="p-6 sm:p-8">
          {/* Header */}
          <div className="flex items-start justify-between mb-6">
            <div>
              <p className="text-xs font-semibold text-[#1B8A4E] uppercase tracking-widest mb-1">Get Service</p>
              <h2 className="font-display text-xl font-bold text-[#0A0F1E]">{serviceName}</h2>
            </div>
            <button onClick={onClose} className="p-2 rounded-lg text-[#8896B3] hover:text-[#0A0F1E] hover:bg-[#F5F7FF] transition-all duration-200">
              <X size={20} />
            </button>
          </div>

          {done ? (
            /* Success state */
            <div className="text-center py-8">
              <div className="w-16 h-16 rounded-full bg-[#1B8A4E]/10 flex items-center justify-center mx-auto mb-4">
                <CheckCircle size={32} className="text-[#1B8A4E]" />
              </div>
              <h3 className="font-display text-xl font-bold text-[#0A0F1E] mb-2">Request Sent!</h3>
              <p className="text-[#555] text-sm leading-relaxed mb-6">
                We've received your request for <strong>{serviceName}</strong>. We'll get back to you within 24 hours.
              </p>
              <button onClick={onClose} className="px-6 py-3 rounded-lg bg-[#1A2B6B] text-white text-sm font-semibold hover:bg-[#1B8A4E] transition-all duration-200">
                Close
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">

              {/* Name */}
              <div>
                <label className="block text-xs font-semibold text-[#555] uppercase tracking-wider mb-1.5">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <User size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8896B3]" />
                  <input
                    type="text"
                    placeholder="Your name"
                    value={form.name}
                    onChange={e => setForm({ ...form, name: e.target.value })}
                    className="w-full pl-9 pr-4 py-3 rounded-lg border border-[#1A2B6B]/15 text-sm text-[#0A0F1E] placeholder-[#8896B3] focus:outline-none focus:border-[#1A2B6B] focus:ring-2 focus:ring-[#1A2B6B]/10 transition-all duration-200"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="block text-xs font-semibold text-[#555] uppercase tracking-wider mb-1.5">
                  Email <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <Mail size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8896B3]" />
                  <input
                    type="email"
                    placeholder="your@email.com"
                    value={form.email}
                    onChange={e => setForm({ ...form, email: e.target.value })}
                    className="w-full pl-9 pr-4 py-3 rounded-lg border border-[#1A2B6B]/15 text-sm text-[#0A0F1E] placeholder-[#8896B3] focus:outline-none focus:border-[#1A2B6B] focus:ring-2 focus:ring-[#1A2B6B]/10 transition-all duration-200"
                  />
                </div>
              </div>

              {/* Phone + Company */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#555] uppercase tracking-wider mb-1.5">
                    Phone <span className="text-[#8896B3] font-normal normal-case">(optional)</span>
                  </label>
                  <div className="relative">
                    <Phone size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8896B3]" />
                    <input
                      type="tel"
                      placeholder="+92 300 0000000"
                      value={form.phone}
                      onChange={e => setForm({ ...form, phone: e.target.value })}
                      className="w-full pl-9 pr-4 py-3 rounded-lg border border-[#1A2B6B]/15 text-sm text-[#0A0F1E] placeholder-[#8896B3] focus:outline-none focus:border-[#1A2B6B] focus:ring-2 focus:ring-[#1A2B6B]/10 transition-all duration-200"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#555] uppercase tracking-wider mb-1.5">
                    Company <span className="text-[#8896B3] font-normal normal-case">(optional)</span>
                  </label>
                  <div className="relative">
                    <Building2 size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8896B3]" />
                    <input
                      type="text"
                      placeholder="Company name"
                      value={form.company}
                      onChange={e => setForm({ ...form, company: e.target.value })}
                      className="w-full pl-9 pr-4 py-3 rounded-lg border border-[#1A2B6B]/15 text-sm text-[#0A0F1E] placeholder-[#8896B3] focus:outline-none focus:border-[#1A2B6B] focus:ring-2 focus:ring-[#1A2B6B]/10 transition-all duration-200"
                    />
                  </div>
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="block text-xs font-semibold text-[#555] uppercase tracking-wider mb-1.5">
                  Project Description <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <FileText size={15} className="absolute left-3 top-3.5 text-[#8896B3]" />
                  <textarea
                    rows={4}
                    placeholder="Describe what you need — the more detail the better..."
                    value={form.description}
                    onChange={e => setForm({ ...form, description: e.target.value })}
                    className="w-full pl-9 pr-4 py-3 rounded-lg border border-[#1A2B6B]/15 text-sm text-[#0A0F1E] placeholder-[#8896B3] focus:outline-none focus:border-[#1A2B6B] focus:ring-2 focus:ring-[#1A2B6B]/10 transition-all duration-200 resize-none"
                  />
                </div>
              </div>

              {/* File upload */}
              <div>
                <label className="block text-xs font-semibold text-[#555] uppercase tracking-wider mb-1.5">
                  Attach File <span className="text-[#8896B3] font-normal normal-case">(image/video, max 30MB)</span>
                </label>
                <div
                  onClick={() => fileRef.current?.click()}
                  className={`w-full border-2 border-dashed rounded-lg p-4 text-center cursor-pointer transition-all duration-200 ${
                    file
                      ? 'border-[#1B8A4E] bg-[#1B8A4E]/5'
                      : 'border-[#1A2B6B]/15 hover:border-[#1A2B6B]/40 hover:bg-[#F5F7FF]'
                  }`}
                >
                  <input
                    ref={fileRef}
                    type="file"
                    accept="image/*,video/*,.pdf,.doc,.docx"
                    onChange={handleFile}
                    className="hidden"
                  />
                  {file ? (
                    <div className="flex items-center justify-center gap-2">
                      <CheckCircle size={16} className="text-[#1B8A4E]" />
                      <span className="text-sm text-[#1B8A4E] font-medium truncate max-w-[200px]">{file.name}</span>
                      <button type="button" onClick={e => { e.stopPropagation(); setFile(null) }} className="text-[#8896B3] hover:text-red-500 transition-colors">
                        <X size={14} />
                      </button>
                    </div>
                  ) : (
                    <div className="flex items-center justify-center gap-2 text-[#8896B3]">
                      <Upload size={16} />
                      <span className="text-sm">Click to upload file</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Error */}
              {error && (
                <p className="text-red-500 text-sm bg-red-50 border border-red-100 rounded-lg px-4 py-2">{error}</p>
              )}

              {/* Submit */}
              <button
                type="submit"
                disabled={uploading || sending}
                className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-[#1A2B6B] text-white text-sm font-semibold hover:bg-[#1B8A4E] disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-200 hover:shadow-lg hover:shadow-[#1A2B6B]/20"
              >
                {uploading ? (
                  <><Loader2 size={16} className="animate-spin" /> Uploading file...</>
                ) : sending ? (
                  <><Loader2 size={16} className="animate-spin" /> Sending request...</>
                ) : (
                  <><ArrowRight size={15} /> Submit Request</>
                )}
              </button>

            </form>
          )}
        </div>
      </div>
    </div>
  )
}

// ─── Service Section ─────────────────────────────────────────────────────────
interface ServiceSectionProps {
  icon: React.ElementType
  title: string
  description: string
  features: string[]
  image?: string
  reverse?: boolean
  dark?: boolean
}

export default function ServiceSection({
  icon: Icon,
  title,
  description,
  features,
  image,
  reverse = false,
  dark = false,
}: ServiceSectionProps) {
  const section = useInView(0.1)
  const [modalOpen, setModalOpen] = useState(false)

  const bg     = dark ? 'bg-[#1A2B6B]' : 'bg-white'
  const grid   = dark
    ? 'radial-gradient(circle, rgba(255,255,255,0.08) 1px, transparent 1px)'
    : 'linear-gradient(rgba(26,43,107,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(26,43,107,0.03) 1px, transparent 1px)'
  const gridSize = dark ? '32px 32px' : '40px 40px'

  return (
    <>
      <section className={`relative ${bg} overflow-hidden py-16 lg:py-20`}>

        {/* Grid background */}
        <div className="absolute inset-0 pointer-events-none opacity-100" style={{
          backgroundImage: grid,
          backgroundSize: gridSize,
        }} />

        {/* Glow blobs */}
        <div className={`absolute top-0 ${reverse ? 'left-0' : 'right-0'} w-[400px] h-[400px] rounded-full blur-3xl pointer-events-none ${dark ? 'bg-white/[0.03]' : 'bg-[#1A2B6B]/4'}`} />
        <div className={`absolute bottom-0 ${reverse ? 'right-0' : 'left-0'} w-[300px] h-[300px] rounded-full blur-3xl pointer-events-none ${dark ? 'bg-[#1B8A4E]/10' : 'bg-[#1B8A4E]/5'}`} />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            ref={section.ref}
            className={`grid lg:grid-cols-2 gap-12 lg:gap-16 items-center ${reverse ? 'lg:grid-flow-col-dense' : ''}`}
          >

            {/* Text side */}
            <div
              className={reverse ? 'lg:col-start-2' : ''}
              style={{
                opacity: section.inView ? 1 : 0,
                transform: section.inView ? 'translateX(0)' : `translateX(${reverse ? '40px' : '-40px'})`,
                transition: 'opacity 0.7s ease, transform 0.7s ease',
              }}
            >
              {/* Icon + badge */}
              <div className="flex items-center gap-3 mb-5">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${dark ? 'bg-[#1B8A4E]' : 'bg-[#1A2B6B]'}`}>
                  <Icon size={22} className="text-white" />
                </div>
                <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-semibold tracking-widest uppercase ${
                  dark ? 'bg-white/10 border-white/20 text-[#4ADE80]' : 'bg-[#F5F7FF] border-[#1A2B6B]/12 text-[#1A2B6B]'
                }`}>
                  <span className={`w-1.5 h-1.5 rounded-full animate-pulse ${dark ? 'bg-[#4ADE80]' : 'bg-[#1B8A4E]'}`} />
                  Our Service
                </div>
              </div>

              <h2 className={`font-display text-4xl sm:text-5xl font-bold leading-tight mb-4 ${dark ? 'text-white' : 'text-[#0A0F1E]'}`}>
                {title}
              </h2>

              <p className={`text-lg leading-relaxed mb-6 ${dark ? 'text-white/70' : 'text-[#555]'}`}>
                {description}
              </p>

              {/* Features list */}
              <ul className="space-y-2.5 mb-8">
                {features.map((f, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${dark ? 'bg-[#1B8A4E]' : 'bg-[#1A2B6B]'}`}>
                      <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                        <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                    <span className={`text-sm leading-relaxed ${dark ? 'text-white/70' : 'text-[#555]'}`}>{f}</span>
                  </li>
                ))}
              </ul>

              {/* Get Service button */}
              <button
                onClick={() => setModalOpen(true)}
                className={`inline-flex items-center gap-2 px-7 py-4 rounded-xl text-sm font-semibold transition-all duration-200 hover:shadow-xl group ${
                  dark
                    ? 'bg-[#1B8A4E] text-white hover:bg-white hover:text-[#1A2B6B] hover:shadow-black/20'
                    : 'bg-[#1A2B6B] text-white hover:bg-[#1B8A4E] hover:shadow-[#1A2B6B]/20'
                }`}
              >
                Get This Service
                <ArrowRight size={15} strokeWidth={2.5} className="transition-transform duration-200 group-hover:translate-x-0.5" />
              </button>
            </div>

            {/* Image side */}
            <div
              className={reverse ? 'lg:col-start-1 lg:row-start-1' : ''}
              style={{
                opacity: section.inView ? 1 : 0,
                transform: section.inView ? 'translateX(0)' : `translateX(${reverse ? '-40px' : '40px'})`,
                transition: 'opacity 0.7s ease 0.15s, transform 0.7s ease 0.15s',
              }}
            >
              <div className={`relative rounded-2xl overflow-hidden aspect-[4/3] ${dark ? 'bg-white/10 border border-white/10' : 'bg-[#F5F7FF] border border-[#1A2B6B]/8'}`}>
                {image ? (
                  <img src={image} alt={title} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center gap-4">
                    <div className={`w-20 h-20 rounded-2xl flex items-center justify-center ${dark ? 'bg-white/10' : 'bg-[#1A2B6B]/8'}`}>
                      <Icon size={36} className={dark ? 'text-white/40' : 'text-[#1A2B6B]/30'} />
                    </div>
                    <p className={`text-sm ${dark ? 'text-white/30' : 'text-[#1A2B6B]/30'}`}>Image coming soon</p>
                  </div>
                )}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Modal */}
      {modalOpen && <FormModal serviceName={title} onClose={() => setModalOpen(false)} />}
    </>
  )
}