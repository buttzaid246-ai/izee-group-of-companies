import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Mail, Sparkles, X, Upload, CheckCircle, AlertCircle, User, Briefcase, Loader2, ChevronDown } from 'lucide-react'
import emailjs from '@emailjs/browser'

const EMAILJS_SERVICE_ID  = 'service_kq00hmb'
const EMAILJS_TEMPLATE_ID = 'template_dixsbcc'
const EMAILJS_PUBLIC_KEY  = 'sfkBQvG_v1k6kVVMA'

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

export default function CareersCTA() {
  const section = useInView(0.15)
  const [modalOpen, setModalOpen] = useState(false)

  // Form state
  const [name,     setName]     = useState('')
  const [email,    setEmail]    = useState('')
  const [position, setPosition] = useState('')
  const [cvFile,   setCvFile]   = useState<File | null>(null)
  const [dragOver, setDragOver] = useState(false)
  const [status,   setStatus]   = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const fileRef = useRef<HTMLInputElement>(null)

  // Lock body scroll when modal open
  useEffect(() => {
    document.body.style.overflow = modalOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [modalOpen])

  const closeModal = () => {
    if (status === 'sending') return
    setModalOpen(false)
    setTimeout(() => {
      setName(''); setEmail(''); setPosition(''); setCvFile(null); setStatus('idle')
    }, 300)
  }

  const handleFile = (file: File | undefined) => {
    if (!file) return
    const allowed = [
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'image/jpeg', 'image/png',
    ]
    if (!allowed.includes(file.type) && !file.name.match(/\.(pdf|doc|docx|jpg|jpeg|png)$/i)) {
      alert('Supported formats: PDF, DOC, DOCX, JPG, PNG'); return
    }
    if (file.size > 20 * 1024 * 1024) {
      alert('File size must be under 20MB'); return
    }

    setCvFile(file)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault(); setDragOver(false)
    handleFile(e.dataTransfer.files[0])
  }

  const handleSubmit = async () => {
    if (!name.trim() || !email.trim() || !cvFile) return
    if (status === 'sending') return
    setStatus('sending')

    try {
      // Step 1 — Upload CV to Uploadcare
      const formData = new FormData()
      formData.append('UPLOADCARE_PUB_KEY', 'b8b43b850cb7c6bc9d44')
      formData.append('UPLOADCARE_STORE', '1')
      formData.append('file', cvFile)

      const controller = new AbortController()
      const timeoutId = setTimeout(() => controller.abort(), 90000)

      let cvUrl = ''
      try {
        const uploadRes = await fetch(
          'https://upload.uploadcare.com/base/',
          { method: 'POST', body: formData, signal: controller.signal }
        )
        clearTimeout(timeoutId)
        const uploadData = await uploadRes.json()
        console.log('Uploadcare response:', uploadData)

        if (uploadData.file) {
          cvUrl = `https://ucarecdn.com/${uploadData.file}/${cvFile.name}`
        } else {
          cvUrl = `Upload failed: ${JSON.stringify(uploadData)}`
        }
      } catch (uploadErr) {
        clearTimeout(timeoutId)
        console.error('Uploadcare error:', uploadErr)
        cvUrl = 'File upload failed — please email CV directly to hello@izeegroup.com'
      }

      // Step 2 — Send email regardless of upload result
      const result = await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name:  name.trim(),
          from_email: email.trim(),
          subject:    `CV Application — ${position.trim() || 'General Application'}`,
          message:    `New CV submission from IZee Group website.\n\nName: ${name.trim()}\nEmail: ${email.trim()}\nPosition: ${position.trim() || 'General Application'}\nCV File: ${cvFile.name}\n\nCV Link:\n${cvUrl}\n\nFollow up: ${email.trim()}`,
        },
        EMAILJS_PUBLIC_KEY
      )

      if (result.status === 200) {
        setStatus('success')
      } else {
        setStatus('error')
      }
    } catch (err) {
      console.error('Submission error:', err)
      setStatus('error')
    }
  }

  const isValid = name.trim() && email.trim() && position && cvFile

  return (
    <>
      <section className="relative bg-white overflow-hidden py-16 lg:py-20">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full bg-[#1A2B6B]/4 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] rounded-full bg-[#1B8A4E]/4 blur-3xl pointer-events-none" />
        <div className="absolute inset-0 pointer-events-none" style={{
          backgroundImage: `linear-gradient(rgba(26,43,107,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(26,43,107,0.03) 1px, transparent 1px)`,
          backgroundSize: '40px 40px',
        }} />

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            ref={section.ref}
            style={{
              opacity: section.inView ? 1 : 0,
              transform: section.inView ? 'translateY(0)' : 'translateY(32px)',
              transition: 'opacity 0.7s ease, transform 0.7s ease',
            }}
            className="relative bg-[#F5F7FF] border border-[#1A2B6B]/10 rounded-3xl p-10 sm:p-14 text-center overflow-hidden"
          >
            {/* Corner accents */}
            <div className="absolute -top-10 -right-10 w-32 h-32 rounded-full bg-[#1A2B6B]/6 pointer-events-none" />
            <div className="absolute -bottom-8 -left-8 w-24 h-24 rounded-full bg-[#1B8A4E]/8 pointer-events-none" />

            {/* Animated top gradient bar */}
            <div
              className="absolute top-0 left-0 h-[3px] bg-gradient-to-r from-[#1A2B6B] via-[#1565C0] to-[#1B8A4E]"
              style={{
                width: section.inView ? '100%' : '0%',
                transition: 'width 1.2s ease 0.3s',
              }}
            />

            {/* Animated floating dots */}
            {section.inView && (
              <>
                <div className="absolute top-8 left-12 w-2 h-2 rounded-full bg-[#1A2B6B]/20 animate-bounce" style={{ animationDelay: '0s', animationDuration: '3s' }} />
                <div className="absolute top-16 right-16 w-1.5 h-1.5 rounded-full bg-[#1B8A4E]/30 animate-bounce" style={{ animationDelay: '0.8s', animationDuration: '2.5s' }} />
                <div className="absolute bottom-12 left-20 w-2 h-2 rounded-full bg-[#1565C0]/20 animate-bounce" style={{ animationDelay: '1.4s', animationDuration: '3.5s' }} />
              </>
            )}

            <div className="relative">
              {/* Badge */}
              <div
                style={{
                  opacity: section.inView ? 1 : 0,
                  transform: section.inView ? 'scale(1)' : 'scale(0.85)',
                  transition: 'all 0.5s ease 0.2s',
                }}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-[#1A2B6B]/12 shadow-sm mb-6"
              >
                <Sparkles size={12} className="text-[#1B8A4E]" />
                <span className="text-xs font-semibold tracking-widest text-[#1A2B6B] uppercase">We're Hiring</span>
              </div>

              {/* Heading */}
              <h2
                className="font-display text-4xl sm:text-5xl font-bold text-[#0A0F1E] mb-4 leading-tight"
                style={{
                  opacity: section.inView ? 1 : 0,
                  transform: section.inView ? 'translateY(0)' : 'translateY(20px)',
                  transition: 'all 0.6s ease 0.35s',
                }}
              >
                Want to be part of{' '}
                <span className="text-[#1A2B6B]">IZee Group?</span>
              </h2>

              <p
                className="text-[#555] text-lg leading-relaxed mb-4 max-w-xl mx-auto"
                style={{
                  opacity: section.inView ? 1 : 0,
                  transform: section.inView ? 'translateY(0)' : 'translateY(20px)',
                  transition: 'all 0.6s ease 0.45s',
                }}
              >
                We're always looking for talented developers, designers, and AI engineers who want to do real work on real projects.
              </p>
              <p
                className="text-[#8896B3] text-base mb-10 max-w-lg mx-auto"
                style={{
                  opacity: section.inView ? 1 : 0,
                  transform: section.inView ? 'translateY(0)' : 'translateY(20px)',
                  transition: 'all 0.6s ease 0.52s',
                }}
              >
                No open positions listed? Send your CV anyway — if you're good, we'll find a way to work together.
              </p>

              {/* CTA Buttons */}
              <div
                className="flex flex-wrap items-center justify-center gap-4"
                style={{
                  opacity: section.inView ? 1 : 0,
                  transform: section.inView ? 'translateY(0)' : 'translateY(20px)',
                  transition: 'all 0.6s ease 0.6s',
                }}
              >
                <button
                  onClick={() => setModalOpen(true)}
                  className="inline-flex items-center gap-2 px-7 py-4 rounded-xl bg-[#1A2B6B] text-white text-sm font-semibold hover:bg-[#1B8A4E] transition-all duration-200 hover:shadow-xl hover:shadow-[#1A2B6B]/20 group"
                >
                  <Mail size={15} />
                  Send Your CV
                  <ArrowRight size={14} strokeWidth={2.5} className="transition-transform duration-200 group-hover:translate-x-0.5" />
                </button>
                <a
                  href="/contact"
                  className="inline-flex items-center gap-2 px-7 py-4 rounded-xl bg-white text-[#1A2B6B] text-sm font-semibold border border-[#1A2B6B]/20 hover:border-[#1A2B6B]/50 transition-all duration-200 group"
                >
                  Talk to Us
                  <ArrowRight size={14} strokeWidth={2.5} className="transition-transform duration-200 group-hover:translate-x-0.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Modal Overlay ─── */}
      <div
        className="fixed inset-0 z-50 flex items-center justify-center px-4"
        style={{
          opacity: modalOpen ? 1 : 0,
          pointerEvents: modalOpen ? 'all' : 'none',
          transition: 'opacity 0.25s ease',
        }}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-[#0A0F1E]/60 backdrop-blur-sm"
          onClick={closeModal}
        />

        {/* Modal Card */}
        <div
          className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl overflow-hidden"
          style={{
            transform: modalOpen ? 'scale(1) translateY(0)' : 'scale(0.94) translateY(24px)',
            transition: 'transform 0.3s cubic-bezier(0.34,1.56,0.64,1)',
          }}
        >
          {/* Top gradient bar */}
          <div className="h-[3px] w-full bg-gradient-to-r from-[#1A2B6B] via-[#1565C0] to-[#1B8A4E]" />

          <div className="p-7 sm:p-9">
            {/* Header */}
            <div className="flex items-start justify-between mb-6">
              <div>
                <h3 className="text-xl font-bold text-[#0F1B4C] mb-1">Apply to IZee Group</h3>
                <p className="text-sm text-[#64748B]">Fill in your details and attach your CV below.</p>
              </div>
              <button
                onClick={closeModal}
                className="w-9 h-9 rounded-xl bg-[#F1F5F9] hover:bg-[#E2E8F0] flex items-center justify-center transition-colors duration-150 flex-shrink-0 ml-4"
              >
                <X size={16} className="text-[#64748B]" />
              </button>
            </div>

            {/* ─── Success State ─── */}
            {status === 'success' ? (
              <div className="py-10 flex flex-col items-center text-center gap-4">
                <div className="w-16 h-16 rounded-full bg-[#F0FDF4] border border-[#16A34A]/20 flex items-center justify-center">
                  <CheckCircle size={32} className="text-[#16A34A]" />
                </div>
                <h4 className="text-lg font-bold text-[#0F1B4C]">Application Received!</h4>
                <p className="text-sm text-[#64748B] max-w-xs">
                  Thanks for applying! We've received your CV and will be in touch if there's a good fit.
                </p>
                <button
                  onClick={closeModal}
                  className="mt-2 px-6 py-2.5 rounded-xl bg-[#1A2B6B] text-white text-sm font-semibold hover:bg-[#1B8A4E] transition-colors duration-200"
                >
                  Close
                </button>
              </div>
            ) : (
              <div className="flex flex-col gap-4">
                {/* Error banner */}
                {status === 'error' && (
                  <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-red-50 border border-red-200 text-sm text-red-600">
                    <AlertCircle size={16} className="flex-shrink-0" />
                    Something went wrong. Please try again or email us directly.
                  </div>
                )}

                {/* Name */}
                <div>
                  <label className="block text-xs font-semibold text-[#374151] mb-1.5">Full Name *</label>
                  <div className="relative">
                    <User size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9CA3AF]" />
                    <input
                      type="text"
                      value={name}
                      onChange={e => setName(e.target.value)}
                      placeholder="Muhammad Ali"
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-[#E2E8F0] text-sm text-[#0F1B4C] placeholder-[#9CA3AF] outline-none focus:border-[#1A2B6B] focus:ring-2 focus:ring-[#1A2B6B]/10 transition-all"
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className="block text-xs font-semibold text-[#374151] mb-1.5">Email Address *</label>
                  <div className="relative">
                    <Mail size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9CA3AF]" />
                    <input
                      type="email"
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-[#E2E8F0] text-sm text-[#0F1B4C] placeholder-[#9CA3AF] outline-none focus:border-[#1A2B6B] focus:ring-2 focus:ring-[#1A2B6B]/10 transition-all"
                    />
                  </div>
                </div>

                {/* Position Dropdown */}
                <div>
                  <label className="block text-xs font-semibold text-[#374151] mb-1.5">
                    Position / Role <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Briefcase size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9CA3AF] z-10 pointer-events-none" />
                    <button
                      type="button"
                      onClick={() => setDropdownOpen(prev => !prev)}
                      className={`w-full pl-10 pr-10 py-3 rounded-xl border text-sm text-left transition-all outline-none bg-white hover:border-[#1A2B6B]/50 ${
                        position
                          ? 'text-[#0F1B4C] border-[#1A2B6B] ring-2 ring-[#1A2B6B]/10'
                          : 'text-[#9CA3AF] border-[#E2E8F0]'
                      }`}
                    >
                      {position || 'Select a position…'}
                    </button>
                    <ChevronDown
                      size={15}
                      className={`absolute right-3.5 top-1/2 -translate-y-1/2 text-[#9CA3AF] pointer-events-none transition-transform duration-200 ${dropdownOpen ? 'rotate-180' : ''}`}
                    />
                    {dropdownOpen && (
                      <div className="absolute z-50 top-full mt-1.5 w-full bg-white border border-[#E2E8F0] rounded-2xl shadow-xl overflow-hidden">
                        <div className="max-h-52 overflow-y-auto py-1">
                          {[
                            'Software Developer',
                            'WordPress Developer',
                            'Mobile App Developer',
                            'Full Stack Developer',
                            'Frontend Developer',
                            'Backend Developer',
                            'UI/UX Designer',
                            'Graphic Designer',
                            'Digital Marketing Specialist',
                            'SEO Specialist',
                            'AI Agent Developer',
                            'Machine Learning Engineer',
                            'DevOps Engineer',
                            'Project Manager',
                            'Content Writer',
                          ].map((skill) => (
                            <button
                              key={skill}
                              type="button"
                              onClick={() => { setPosition(skill); setDropdownOpen(false) }}
                              className={`w-full text-left px-4 py-2.5 text-sm transition-colors duration-150 ${
                                position === skill
                                  ? 'bg-[#1A2B6B] text-white font-semibold'
                                  : 'text-[#374151] hover:bg-[#F5F7FF] hover:text-[#1A2B6B]'
                              }`}
                            >
                              {skill}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* CV Upload */}
                <div>
                  <label className="block text-xs font-semibold text-[#374151] mb-1.5">Upload CV *</label>
                  <div
                    onClick={() => fileRef.current?.click()}
                    onDragOver={e => { e.preventDefault(); setDragOver(true) }}
                    onDragLeave={() => setDragOver(false)}
                    onDrop={handleDrop}
                    className={`relative border-2 border-dashed rounded-2xl p-5 text-center cursor-pointer transition-all duration-200 ${
                      dragOver
                        ? 'border-[#1A2B6B] bg-[#EFF6FF]'
                        : cvFile
                        ? 'border-[#16A34A]/40 bg-[#F0FDF4]'
                        : 'border-[#E2E8F0] hover:border-[#1A2B6B]/40 hover:bg-[#F8FAFF]'
                    }`}
                  >
                    <input
                      ref={fileRef}
                      type="file"
                      accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                      className="hidden"
                      onChange={e => handleFile(e.target.files?.[0])}
                    />
                    {cvFile ? (
                      <div className="flex items-center justify-center gap-3">
                        <CheckCircle size={20} className="text-[#16A34A] flex-shrink-0" />
                        <div className="text-left">
                          <p className="text-sm font-semibold text-[#16A34A]">{cvFile.name}</p>
                          <p className="text-xs text-[#64748B]">{(cvFile.size / 1024).toFixed(1)} KB — click to change</p>
                        </div>
                      </div>
                    ) : (
                      <>
                        <Upload size={22} className="text-[#9CA3AF] mx-auto mb-2" />
                        <p className="text-sm font-medium text-[#374151]">
                          {dragOver ? 'Drop it here!' : 'Drag & drop or click to upload'}
                        </p>
                        <p className="text-xs text-[#9CA3AF] mt-1">PDF, DOC, DOCX, JPG, PNG · max 20MB</p>
                      </>
                    )}
                  </div>
                </div>

                {/* Submit */}
                <button
                  onClick={handleSubmit}
                  disabled={!isValid || status === 'sending'}
                  className={`w-full flex items-center justify-center gap-2 py-3.5 rounded-xl text-sm font-semibold transition-all duration-200 mt-1 ${
                    isValid && status !== 'sending'
                      ? 'bg-[#1A2B6B] text-white hover:bg-[#1B8A4E] hover:shadow-lg cursor-pointer'
                      : 'bg-[#E2E8F0] text-[#9CA3AF] cursor-not-allowed'
                  }`}
                >
                  {status === 'sending' ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      Uploading & Sending…
                    </>
                  ) : (
                    <>
                      <Mail size={15} />
                      Submit Application
                    </>
                  )}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  )
}