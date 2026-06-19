import { useEffect, useRef, useState } from 'react'
import { ChevronDown, HelpCircle } from 'lucide-react'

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

const faqs = [
  {
    q: 'How long does a typical project take?',
    a: 'It depends on the scope. A simple website takes 1–2 weeks. A custom web or mobile app typically takes 4–8 weeks. AI agents and automation projects range from 2–6 weeks. We give you a clear timeline before starting.',
  },
  {
    q: 'What is your pricing model?',
    a: 'We work on fixed-price projects for defined scopes, and monthly retainers for ongoing work. Every project gets a detailed proposal upfront — no hidden costs, no surprise invoices.',
  },
  {
    q: 'Do you work with clients outside Pakistan?',
    a: 'Yes. We work with clients locally in Pakistan and internationally. All communication and delivery is handled remotely with clear milestones and regular updates.',
  },
  {
    q: 'What happens after the project is delivered?',
    a: 'Every project includes a post-launch support period. After that, we offer maintenance packages so your product stays updated, secure, and running smoothly.',
  },
  {
    q: 'Can I request a service if I am not sure exactly what I need?',
    a: 'Absolutely. Fill in the request form and describe what you are trying to achieve. We will review it and get back to you with questions and suggestions before any work begins.',
  },
  {
    q: 'Do you sign NDAs or confidentiality agreements?',
    a: 'Yes. We sign NDAs on request before any project discussion. Your ideas, data, and business information stay confidential.',
  },
  {
    q: 'What file formats do you accept for uploads?',
    a: 'We accept images (JPG, PNG, WebP), videos (MP4, MOV), and documents (PDF, DOC, DOCX) up to 30MB per file through our request form.',
  },
  {
    q: 'Can you work with an existing codebase or website?',
    a: 'Yes. We regularly take over existing projects, fix bugs, add features, or do full redesigns. Share what you have and we will assess it before giving a proposal.',
  },
]

function FAQItem({ q, a, index, inView }: { q: string; a: string; index: number; inView: boolean }) {
  const [open, setOpen] = useState(false)
  const contentRef = useRef<HTMLDivElement>(null)

  return (
    <div
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? 'translateY(0)' : 'translateY(24px)',
        transition: `opacity 0.5s ease ${0.05 + index * 0.07}s, transform 0.5s ease ${0.05 + index * 0.07}s`,
      }}
      className={`group border rounded-xl overflow-hidden transition-all duration-300 ${
        open
          ? 'border-[#1A2B6B]/25 shadow-md shadow-[#1A2B6B]/8 bg-white'
          : 'border-[#1A2B6B]/10 bg-white hover:border-[#1A2B6B]/20 hover:shadow-sm'
      }`}
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
      >
        <div className="flex items-center gap-3">
          <div className={`w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 transition-all duration-300 ${
            open ? 'bg-[#1A2B6B]' : 'bg-[#F5F7FF] group-hover:bg-[#1A2B6B]/10'
          }`}>
            <HelpCircle size={14} className={open ? 'text-white' : 'text-[#1A2B6B]'} />
          </div>
          <span className={`text-sm font-semibold transition-colors duration-200 ${open ? 'text-[#1A2B6B]' : 'text-[#0A0F1E] group-hover:text-[#1A2B6B]'}`}>
            {q}
          </span>
        </div>
        <div className={`w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 transition-all duration-300 ${
          open ? 'bg-[#1A2B6B] rotate-180' : 'bg-[#F5F7FF] rotate-0 group-hover:bg-[#1A2B6B]/10'
        }`}>
          <ChevronDown size={14} className={open ? 'text-white' : 'text-[#1A2B6B]'} />
        </div>
      </button>

      {/* Answer — animated height */}
      <div
        ref={contentRef}
        style={{
          maxHeight: open ? `${contentRef.current?.scrollHeight ?? 300}px` : '0px',
          transition: 'max-height 0.35s ease',
          overflow: 'hidden',
        }}
      >
        <div className="px-6 pb-5">
          <div className="pl-10">
            <div className="w-full h-[1px] bg-[#1A2B6B]/8 mb-4" />
            <p className="text-sm text-[#555] leading-relaxed">{a}</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function ServicesFAQ() {
  const header = useInView(0.1)
  const list   = useInView(0.05)

  const half1 = faqs.slice(0, Math.ceil(faqs.length / 2))
  const half2 = faqs.slice(Math.ceil(faqs.length / 2))

  return (
    <section className="relative bg-[#F5F7FF] overflow-hidden py-16 lg:py-20">

      <div className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full bg-[#1A2B6B]/4 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] rounded-full bg-[#1B8A4E]/4 blur-3xl pointer-events-none" />
      <div className="absolute inset-0 pointer-events-none" style={{
        backgroundImage: `linear-gradient(rgba(26,43,107,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(26,43,107,0.03) 1px, transparent 1px)`,
        backgroundSize: '40px 40px',
      }} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div
          ref={header.ref}
          className="text-center mb-14"
          style={{
            opacity: header.inView ? 1 : 0,
            transform: header.inView ? 'translateY(0)' : 'translateY(24px)',
            transition: 'opacity 0.7s ease, transform 0.7s ease',
          }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-[#1A2B6B]/12 shadow-sm mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#1B8A4E] animate-pulse" />
            <span className="text-xs font-semibold tracking-widest text-[#1A2B6B] uppercase">FAQ</span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-[#0A0F1E] mb-4">
            Common <span className="text-[#1A2B6B]">Questions</span>
          </h2>
          <p className="text-[#555] text-lg max-w-xl mx-auto leading-relaxed">
            Everything you need to know before getting started with IZee Group.
          </p>
        </div>

        {/* Two column FAQ grid */}
        <div ref={list.ref} className="grid lg:grid-cols-2 gap-4">

          {/* Left column */}
          <div className="flex flex-col gap-4">
            {half1.map((faq, i) => (
              <FAQItem key={i} q={faq.q} a={faq.a} index={i} inView={list.inView} />
            ))}
          </div>

          {/* Right column */}
          <div className="flex flex-col gap-4">
            {half2.map((faq, i) => (
              <FAQItem key={i} q={faq.q} a={faq.a} index={i + half1.length} inView={list.inView} />
            ))}
          </div>

        </div>

        {/* Bottom CTA */}
        <div
          className="text-center mt-14"
          style={{
            opacity: list.inView ? 1 : 0,
            transform: list.inView ? 'translateY(0)' : 'translateY(16px)',
            transition: 'opacity 0.6s ease 0.6s, transform 0.6s ease 0.6s',
          }}
        >
          <p className="text-[#8896B3] text-sm mb-4">Still have questions?</p>
          <a
            href="/contact"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#1A2B6B] text-white text-sm font-semibold hover:bg-[#1B8A4E] transition-all duration-200 hover:shadow-xl hover:shadow-[#1A2B6B]/20 group"
          >
            Ask Us Directly
            <span className="transition-transform duration-200 group-hover:translate-x-0.5">→</span>
          </a>
        </div>

      </div>
    </section>
  )
}