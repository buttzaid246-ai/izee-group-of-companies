import { useEffect, useRef, useState } from 'react'
import { Zap, Globe, BookOpen, Users, ArrowRight } from 'lucide-react'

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

const reasons = [
  { icon: Zap,      title: 'Real Projects from Day One',      desc: 'No busywork. Every team member works on live client projects that ship and make an impact.' },
  { icon: BookOpen, title: 'Learn AI on the Job',             desc: 'AI is baked into how we work — you will use it, build with it, and get better at it every week.' },
  { icon: Globe,    title: 'Pakistan-Based, Global Work',     desc: 'We work with clients across industries and geographies — your work reaches beyond borders.' },
  { icon: Users,    title: 'A Team That Actually Supports You', desc: 'Small team means direct access to leadership, fast decisions, and no bureaucracy.' },
]

export default function WhyJoinIZee() {
  const header = useInView(0.1)
  const cards  = useInView(0.1)

  return (
    <section className="relative bg-[#1A2B6B] overflow-hidden py-16 lg:py-20">

      <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-white/[0.03] blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-[#1B8A4E]/10 blur-3xl pointer-events-none" />
      <div className="absolute inset-0 pointer-events-none opacity-10" style={{
        backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.12) 1px, transparent 1px)',
        backgroundSize: '36px 36px',
      }} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div ref={header.ref} className="text-center mb-14" style={{
          opacity: header.inView ? 1 : 0,
          transform: header.inView ? 'translateY(0)' : 'translateY(28px)',
          transition: 'opacity 0.7s ease, transform 0.7s ease',
        }}>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/20 mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#4ADE80] animate-pulse" />
            <span className="text-xs font-semibold tracking-widest text-[#4ADE80] uppercase">Culture & Growth</span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-white leading-tight mb-4">
            Why join <span className="text-[#4ADE80]">IZee Group?</span>
          </h2>
          <p className="text-white/65 text-lg max-w-xl mx-auto leading-relaxed">
            We're building something real — and we want people who want to grow while doing it.
          </p>
        </div>

        {/* Cards */}
        <div ref={cards.ref} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {reasons.map(({ icon: Icon, title, desc }, i) => (
            <div
              key={title}
              style={{
                opacity: cards.inView ? 1 : 0,
                transform: cards.inView ? 'translateY(0)' : 'translateY(40px)',
                transition: `opacity 0.6s ease ${0.1 + i * 0.12}s, transform 0.6s ease ${0.1 + i * 0.12}s`,
              }}
              className="group relative p-6 rounded-2xl border border-white/10 bg-white/[0.05] overflow-hidden hover:bg-white/[0.1] hover:border-white/25 hover:-translate-y-1.5 transition-all duration-300"
            >
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-[#1B8A4E]/10 to-transparent" />
              <div className="absolute top-0 left-0 right-0 h-[2px] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left bg-[#4ADE80]" />

              <div className="relative w-12 h-12 rounded-xl bg-[#1B8A4E] flex items-center justify-center mb-5 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                <Icon size={22} className="text-white" />
              </div>

              <h3 className="relative text-white font-semibold text-base mb-2">{title}</h3>
              <p className="relative text-white/60 text-sm leading-relaxed group-hover:text-white/75 transition-colors duration-200">{desc}</p>

              <div className="absolute bottom-0 left-0 h-[2px] w-0 group-hover:w-full bg-[#4ADE80] transition-all duration-500" />
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}