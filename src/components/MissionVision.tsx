import { useEffect, useRef, useState } from 'react'
import { Target, Eye, Shield, Zap, Heart, Users } from 'lucide-react'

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

const values = [
  {
    icon: Shield,
    title: 'Integrity',
    desc: 'Honest timelines, transparent pricing. We say what we do and do what we say.',
    color: '#1A2B6B',
  },
  {
    icon: Zap,
    title: 'Speed & Quality',
    desc: 'Fast delivery without cutting corners. Every project ships on time and built to last.',
    color: '#1565C0',
  },
  {
    icon: Heart,
    title: 'Client First',
    desc: 'Your success is the metric we measure ourselves by — not just project completion.',
    color: '#1B8A4E',
  },
  {
    icon: Users,
    title: 'Local Roots, Global Standards',
    desc: 'Built in Pakistan, delivering work that stands up against international competition.',
    color: '#1A2B6B',
  },
]

export default function MissionVision() {
  const hero    = useInView(0.1)
  const cards   = useInView(0.1)
  const values1 = useInView(0.1)

  return (
    <section className="relative bg-white overflow-hidden py-16 lg:py-24">

      {/* Animated grid background */}
      <div className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(rgba(26,43,107,0.04) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(26,43,107,0.04) 1px, transparent 1px)`,
          backgroundSize: '40px 40px',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section label — animated in */}
        <div
          ref={hero.ref}
          className="text-center mb-14"
          style={{
            opacity: hero.inView ? 1 : 0,
            transform: hero.inView ? 'translateY(0)' : 'translateY(24px)',
            transition: 'opacity 0.7s ease, transform 0.7s ease',
          }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#F5F7FF] border border-[#1A2B6B]/12 shadow-sm mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#1B8A4E] animate-pulse" />
            <span className="text-xs font-semibold tracking-widest text-[#1A2B6B] uppercase">Mission & Vision</span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-[#0A0F1E] leading-tight">
            Why IZee <span className="text-[#1A2B6B]">Exists</span>
          </h2>
        </div>

        {/* Mission + Vision cards */}
        <div ref={cards.ref} className="grid md:grid-cols-2 gap-6 mb-16 pb-4">

          {/* Mission */}
          <div
            style={{
              opacity: cards.inView ? 1 : 0,
              transform: cards.inView ? 'translateX(0)' : 'translateX(-40px)',
              transition: 'opacity 0.7s ease 0.1s, transform 0.7s ease 0.1s',
            }}
            className="group relative bg-[#F5F7FF] rounded-3xl p-8 border border-[#1A2B6B]/8 overflow-hidden hover:shadow-xl hover:shadow-[#1A2B6B]/8 transition-shadow duration-500"
          >
            {/* Animated corner accent */}
            <div className="absolute -top-10 -right-10 w-32 h-32 rounded-full bg-[#1A2B6B]/6 group-hover:scale-150 transition-transform duration-700" />
            <div className="absolute -bottom-6 -left-6 w-20 h-20 rounded-full bg-[#1565C0]/5 group-hover:scale-150 transition-transform duration-700" />

            <div className="relative">
              <div className="w-14 h-14 rounded-2xl bg-[#1A2B6B] flex items-center justify-center mb-6 group-hover:rotate-6 transition-transform duration-300">
                <Target size={26} className="text-white" />
              </div>

              <span className="inline-block text-xs font-bold tracking-widest text-[#1565C0] uppercase mb-3">
                Our Mission
              </span>

              <h3 className="font-display text-2xl font-bold text-[#0A0F1E] mb-4 leading-snug">
                Deliver digital work that actually moves businesses forward
              </h3>

              <p className="text-[#555] text-base leading-relaxed">
                We build custom software, AI tools, and digital services focused on measurable impact — not just deliverables. Every project has a clear goal and a clear result.
              </p>

              {/* Animated bottom border */}
              <div className="mt-6 h-[2px] bg-[#1A2B6B]/10 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#1A2B6B] rounded-full"
                  style={{
                    width: cards.inView ? '100%' : '0%',
                    transition: 'width 1.2s ease 0.6s',
                  }}
                />
              </div>
            </div>
          </div>

          {/* Vision */}
          <div
            style={{
              opacity: cards.inView ? 1 : 0,
              transform: cards.inView ? 'translateX(0)' : 'translateX(40px)',
              transition: 'opacity 0.7s ease 0.25s, transform 0.7s ease 0.25s',
            }}
            className="group relative bg-[#1A2B6B] rounded-3xl p-8 overflow-hidden hover:shadow-xl hover:shadow-[#1A2B6B]/30 transition-shadow duration-500"
          >
            <div className="absolute -top-10 -right-10 w-32 h-32 rounded-full bg-white/5 group-hover:scale-150 transition-transform duration-700" />
            <div className="absolute -bottom-6 -left-6 w-20 h-20 rounded-full bg-[#1B8A4E]/15 group-hover:scale-150 transition-transform duration-700" />

            <div className="relative">
              <div className="w-14 h-14 rounded-2xl bg-white/15 border border-white/20 flex items-center justify-center mb-6 group-hover:rotate-6 transition-transform duration-300">
                <Eye size={26} className="text-white" />
              </div>

              <span className="inline-block text-xs font-bold tracking-widest text-[#4ADE80] uppercase mb-3">
                Our Vision
              </span>

              <h3 className="font-display text-2xl font-bold text-white mb-4 leading-snug">
                Become Pakistan's most trusted digital and AI group
              </h3>

              <p className="text-white/70 text-base leading-relaxed">
                From digital services today to real estate and education tomorrow — IZee is building a diversified company that creates lasting value for clients, communities, and the country.
              </p>

              <div className="mt-6 h-[2px] bg-white/10 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#4ADE80] rounded-full"
                  style={{
                    width: cards.inView ? '100%' : '0%',
                    transition: 'width 1.2s ease 0.8s',
                  }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Core Values */}
        <div ref={values1.ref} className="pt-6">
          <div
            className="text-center mb-10"
            style={{
              opacity: values1.inView ? 1 : 0,
              transform: values1.inView ? 'translateY(0)' : 'translateY(20px)',
              transition: 'opacity 0.6s ease, transform 0.6s ease',
            }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#F5F7FF] border border-[#1A2B6B]/12 shadow-sm mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#1B8A4E]" />
              <span className="text-xs font-semibold tracking-widest text-[#1A2B6B] uppercase">Core Values</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0A0F1E]">
              What we stand for
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {values.map(({ icon: Icon, title, desc, color }, i) => (
              <div
                key={title}
                style={{
                  opacity: values1.inView ? 1 : 0,
                  transform: values1.inView ? 'translateY(0)' : 'translateY(32px)',
                  transition: `opacity 0.6s ease ${0.1 + i * 0.1}s, transform 0.6s ease ${0.1 + i * 0.1}s`,
                }}
                className="group relative bg-[#F5F7FF] rounded-2xl p-6 border border-[#1A2B6B]/8 hover:bg-white hover:shadow-lg hover:shadow-[#1A2B6B]/8 hover:-translate-y-1.5 transition-all duration-300 overflow-hidden"
              >
                {/* Hover fill effect */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"
                  style={{ background: `linear-gradient(135deg, ${color}06, transparent)` }}
                />

                <div
                  className="relative w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-110"
                  style={{ background: `${color}12` }}
                >
                  <Icon size={22} style={{ color }} className="group-hover:scale-110 transition-transform duration-300" />
                </div>

                <h3 className="relative text-[#0A0F1E] font-semibold text-base mb-2">{title}</h3>
                <p className="relative text-[#8896B3] text-sm leading-relaxed">{desc}</p>

                {/* Bottom accent */}
                <div
                  className="absolute bottom-0 left-0 h-[2px] w-0 group-hover:w-full transition-all duration-500 rounded-b-2xl"
                  style={{ background: color }}
                />
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}