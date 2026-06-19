import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Home, Code2, Bot, Sparkles, GraduationCap, Smartphone, Monitor, Palette, LayoutTemplate, Server } from 'lucide-react'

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

const serviceIcons = [
  { icon: Code2,          label: 'Software Dev' },
  { icon: Bot,            label: 'AI Agents' },
  { icon: Sparkles,       label: 'AI Solutions' },
  { icon: GraduationCap,  label: 'Skills Training' },
  { icon: Smartphone,     label: 'Mobile Apps' },
  { icon: Monitor,        label: 'Web Apps' },
  { icon: Palette,        label: 'Graphic Design' },
  { icon: LayoutTemplate, label: 'WordPress' },
  { icon: Server,         label: 'Domain & Hosting' },
]

export default function ServicesHero() {
  const header = useInView(0.1)
  const icons  = useInView(0.1)

  return (
    <section className="relative bg-white overflow-hidden pt-24 pb-16 lg:pt-28 lg:pb-20">

      {/* Top gradient accent */}
      <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#1A2B6B] via-[#1565C0] to-[#1B8A4E]" />

      {/* Decorative circles */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full border border-[#1A2B6B]/5 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full border border-[#1A2B6B]/5 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] rounded-full bg-[#1A2B6B]/3 blur-2xl pointer-events-none" />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">

        {/* Breadcrumb */}
        <div className="flex items-center justify-center gap-2 text-xs text-[#8896B3] mb-6">
          <a href="/" className="inline-flex items-center gap-1 hover:text-[#1A2B6B] transition-colors duration-200">
            <Home size={12} strokeWidth={2} />
            Home
          </a>
          <span>/</span>
          <span className="text-[#1A2B6B] font-medium">Services</span>
        </div>

        {/* Header */}
        <div
          ref={header.ref}
          style={{
            opacity: header.inView ? 1 : 0,
            transform: header.inView ? 'translateY(0)' : 'translateY(28px)',
            transition: 'opacity 0.7s ease, transform 0.7s ease',
          }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#F5F7FF] border border-[#1A2B6B]/12 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#1B8A4E] animate-pulse" />
            <span className="text-xs font-semibold tracking-widest text-[#1A2B6B] uppercase">What We Offer</span>
          </div>

          <h1 className="font-display text-5xl sm:text-6xl lg:text-[72px] font-bold text-[#0A0F1E] leading-[1.05] tracking-tight mb-6">
            Our <span className="text-[#1A2B6B]">Services</span>
          </h1>

          {/* Animated underline */}
          <div className="flex justify-center mb-6">
            <svg width="180" height="10" viewBox="0 0 180 10" fill="none">
              <path d="M5 6 Q45 1 90 5 Q135 9 175 4" stroke="#1B8A4E" strokeWidth="2.5" strokeLinecap="round" fill="none" strokeDasharray="200" strokeDashoffset="200">
                <animate attributeName="stroke-dashoffset" from="200" to="0" dur="1.2s" fill="freeze" begin="0.3s" />
              </path>
              <path d="M5 6 Q45 1 90 5 Q135 9 175 4" stroke="#1A2B6B" strokeWidth="2.5" strokeLinecap="round" fill="none" strokeDasharray="200" strokeDashoffset="200" opacity="0.3">
                <animate attributeName="stroke-dashoffset" from="200" to="0" dur="1.2s" fill="freeze" begin="0.6s" />
              </path>
            </svg>
          </div>

          <p className="text-[#555] text-xl leading-relaxed mb-4 max-w-2xl mx-auto">
            From custom software to AI automation — every service we offer is built around your business goals, not a generic package.
          </p>
          <p className="text-[#8896B3] text-base leading-relaxed mb-10 max-w-xl mx-auto">
            Click any service below to learn more and request it directly.
          </p>

          <a
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-[#1A2B6B] text-white text-sm font-semibold hover:bg-[#1B8A4E] transition-all duration-200 hover:shadow-xl hover:shadow-[#1A2B6B]/20 group"
          >
            Talk to Us First
            <ArrowRight size={15} strokeWidth={2.5} className="transition-transform duration-200 group-hover:translate-x-1" />
          </a>
        </div>

        {/* Service icon pills */}
        <div
          ref={icons.ref}
          className="flex flex-wrap justify-center gap-3 mt-14 pt-10 border-t border-[#1A2B6B]/8"
        >
          {serviceIcons.map(({ icon: Icon, label }, i) => (
            <div
              key={label}
              style={{
                opacity: icons.inView ? 1 : 0,
                transform: icons.inView ? 'translateY(0)' : 'translateY(16px)',
                transition: `opacity 0.5s ease ${0.05 + i * 0.06}s, transform 0.5s ease ${0.05 + i * 0.06}s`,
              }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#1A2B6B]/10 shadow-sm text-sm text-[#1A2B6B] font-medium hover:border-[#1A2B6B]/30 hover:shadow-md hover:bg-[#F5F7FF] transition-all duration-200 cursor-default"
            >
              <Icon size={14} className="text-[#1B8A4E]" strokeWidth={2} />
              {label}
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}