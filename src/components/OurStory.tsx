import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Rocket, Users, Globe, Lightbulb } from 'lucide-react'

function useInView(threshold = 0.15) {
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

const milestones = [
  {
    icon: Lightbulb,
    year: '2021',
    title: 'The Idea',
    desc: 'IZee started with a clear goal — give Pakistani businesses practical digital solutions at honest prices, with real accountability.',
  },
  {
    icon: Rocket,
    year: '2022',
    title: 'First Launch',
    desc: 'Delivered our first web and software projects, building early trust through results rather than promises.',
  },
  {
    icon: Users,
    year: '2023',
    title: 'Team & Skills',
    desc: 'Expanded into AI solutions and digital skills training — helping individuals and businesses build real, job-ready capabilities.',
  },
  {
    icon: Globe,
    year: '2024+',
    title: 'Growing Forward',
    desc: 'Now serving clients locally and internationally, with real estate and education verticals coming next.',
  },
]

export default function OurStory() {
  const header   = useInView(0.1)
  const textCol  = useInView(0.1)
  const cards    = useInView(0.1)

  return (
    <section className="relative bg-[#1A2B6B] overflow-hidden py-16 lg:py-20">

      {/* Background accents */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-white/[0.03] blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-[#1B8A4E]/10 blur-3xl pointer-events-none" />

      {/* Animated dot grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-20"
        style={{
          backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.15) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header row */}
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-20 items-start mb-12">

          {/* Left — heading */}
          <div
            ref={header.ref}
            style={{
              opacity: header.inView ? 1 : 0,
              transform: header.inView ? 'translateY(0)' : 'translateY(30px)',
              transition: 'opacity 0.7s ease, transform 0.7s ease',
            }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/20 mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#4ADE80] animate-pulse" />
              <span className="text-xs font-semibold tracking-widest text-[#4ADE80] uppercase">Our Story</span>
            </div>

            <h2 className="font-display text-4xl sm:text-5xl font-bold text-white leading-[1.1] mb-8">
              Where We{' '}
              <span className="text-[#4ADE80]">Started</span>{' '}
              and Where{' '}
              We're{' '}
              <span className="text-[#4ADE80]">Going</span>
            </h2>

            <a
              href="/"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#1B8A4E] hover:bg-[#166a3c] text-white text-sm font-semibold transition-all duration-200 hover:shadow-lg hover:shadow-black/20 group"
            >
              Join the Journey
              <ArrowRight size={14} strokeWidth={2.5} className="transition-transform duration-200 group-hover:translate-x-1" />
            </a>
          </div>

          {/* Right — text */}
          <div
            ref={textCol.ref}
            className="flex flex-col gap-5 lg:pt-2"
            style={{
              opacity: textCol.inView ? 1 : 0,
              transform: textCol.inView ? 'translateX(0)' : 'translateX(30px)',
              transition: 'opacity 0.7s ease 0.2s, transform 0.7s ease 0.2s',
            }}
          >
            <p className="text-white text-base leading-[1.9]">
              IZee Group was built out of a real need — businesses in Pakistan were paying too much for too little. Generic templates, overpriced retainers, and zero accountability.
            </p>
            <p className="text-white/60 text-base leading-[1.9]">
              We decided to do it differently. Every project we take is treated as our own — with clear goals, honest timelines, and results you can measure. That approach has kept our clients coming back, and brought new ones through word of mouth alone.
            </p>
          </div>

        </div>

        {/* Divider */}
        <div className="relative w-full h-[1px] bg-white/10 mb-10 overflow-hidden">
          <div
            className="absolute top-0 left-0 h-full bg-gradient-to-r from-[#1B8A4E] to-[#4ADE80]"
            style={{
              width: header.inView ? '100%' : '0%',
              transition: 'width 1.4s ease 0.3s',
            }}
          />
        </div>

        {/* Milestone cards */}
        <div ref={cards.ref} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {milestones.map(({ icon: Icon, year, title, desc }, i) => (
            <div
              key={year}
              style={{
                opacity: cards.inView ? 1 : 0,
                transform: cards.inView ? 'translateY(0)' : 'translateY(40px)',
                transition: `opacity 0.6s ease ${0.1 + i * 0.12}s, transform 0.6s ease ${0.1 + i * 0.12}s`,
              }}
              className="relative group p-6 rounded-2xl border border-white/10 bg-white/[0.06] hover:bg-white/[0.1] hover:border-white/25 hover:-translate-y-1.5 transition-all duration-300 overflow-hidden"
            >
              {/* Hover glow */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl bg-gradient-to-br from-[#1B8A4E]/10 to-transparent" />

              {/* Connector line desktop */}
              {i < milestones.length - 1 && (
                <div className="hidden lg:block absolute top-10 -right-2.5 w-5 h-[1px] bg-white/20 z-10" />
              )}

              {/* Icon */}
              <div className="relative w-11 h-11 rounded-xl bg-[#1B8A4E] flex items-center justify-center mb-4 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                <Icon size={20} className="text-white" />
              </div>

              {/* Year */}
              <span className="block text-xs font-bold text-[#4ADE80] tracking-widest uppercase mb-2">
                {year}
              </span>

              <h3 className="text-white font-semibold text-base mb-2">{title}</h3>
              <p className="text-white/60 text-sm leading-relaxed">{desc}</p>

              {/* Bottom slide border on hover */}
              <div className="absolute bottom-0 left-0 h-[2px] w-0 group-hover:w-full bg-[#4ADE80] transition-all duration-500 rounded-b-2xl" />
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}