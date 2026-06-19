import { useEffect, useRef, useState } from 'react'
import { ArrowRight, MessageCircle, Sparkles } from 'lucide-react'

export default function CTABanner() {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.2 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section className="relative overflow-hidden bg-[#1A2B6B] py-24">

      {/* Animated background blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-20 -left-20 w-80 h-80 rounded-full bg-[#1565C0]/30 blur-3xl animate-pulse" />
        <div className="absolute -bottom-20 -right-20 w-96 h-96 rounded-full bg-[#1B8A4E]/25 blur-3xl animate-pulse delay-700" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full bg-[#1565C0]/10 blur-2xl" />
      </div>

      {/* Dot grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      <div
        ref={ref}
        className="relative z-10 max-w-4xl mx-auto px-6 text-center"
      >

        {/* Top badge */}
        <div
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/20 bg-white/10 backdrop-blur-sm mb-8 transition-all duration-700 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <Sparkles size={14} className="text-[#1B8A4E]" />
          <span className="text-white/80 text-sm font-medium tracking-wide">
            Let's Build Something Great
          </span>
        </div>

        {/* Headline */}
        <h2
          className={`text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6 transition-all duration-700 delay-150 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
          style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
        >
          Ready to Grow Your{' '}
          <span className="relative inline-block">
            Business?
            {/* Animated underline */}
            <span
              className={`absolute -bottom-1 left-0 h-1 bg-gradient-to-r from-[#1B8A4E] to-[#1565C0] rounded-full transition-all duration-1000 delay-500 ${
                visible ? 'w-full' : 'w-0'
              }`}
            />
          </span>
        </h2>

        {/* Description */}
        <p
          className={`text-white/65 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed transition-all duration-700 delay-300 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          From AI automation to custom software — IZee Group delivers smart digital
          solutions tailored for Pakistani businesses. Let's talk about your goals.
        </p>

        {/* Buttons */}
        <div
          className={`flex flex-col sm:flex-row gap-4 justify-center items-center transition-all duration-700 delay-[450ms] ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          {/* Primary button */}
          <a
            href="/contact"
            className="group flex items-center gap-3 px-8 py-4 rounded-2xl bg-[#1B8A4E] hover:bg-[#15703E] text-white font-semibold text-base transition-all duration-300 shadow-lg shadow-[#1B8A4E]/30 hover:shadow-[#1B8A4E]/50 hover:-translate-y-0.5"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            <MessageCircle size={18} />
            Get in Touch
            <ArrowRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </a>

          {/* Secondary button */}
          <a
            href="/services"
            className="group flex items-center gap-3 px-8 py-4 rounded-2xl border border-white/25 hover:border-white/50 bg-white/10 hover:bg-white/15 backdrop-blur-sm text-white font-semibold text-base transition-all duration-300 hover:-translate-y-0.5"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            View Our Services
            <ArrowRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </a>
        </div>

        {/* Trust strip */}
        <div
          className={`mt-14 pt-10 border-t border-white/10 flex flex-wrap justify-center gap-8 transition-all duration-700 delay-[600ms] ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          {[
            { value: '50+', label: 'Projects Delivered' },
            { value: '30+', label: 'Happy Clients' },
            { value: '98%', label: 'Satisfaction Rate' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p
                className="text-2xl font-bold text-white"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                {stat.value}
              </p>
              <p
                className="text-white/50 text-sm mt-0.5"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}