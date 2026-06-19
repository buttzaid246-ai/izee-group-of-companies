import { useEffect, useState } from 'react'
import { ChevronRight } from 'lucide-react'

export default function TeamHero() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 100)
    return () => clearTimeout(timer)
  }, [])

  return (
    <section className="relative bg-white overflow-hidden pt-20 pb-0">

      {/* Subtle blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-16 -left-16 w-72 h-72 rounded-full bg-[#1B8A4E]/5 blur-3xl" />
        <div className="absolute -top-10 -right-10 w-64 h-64 rounded-full bg-[#1565C0]/5 blur-3xl" />
      </div>

      {/* Line grid */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #1A2B6B 1px, transparent 1px), linear-gradient(to bottom, #1A2B6B 1px, transparent 1px)',
          backgroundSize: '36px 36px',
          maskImage: 'linear-gradient(to bottom, black, transparent)',
          WebkitMaskImage: 'linear-gradient(to bottom, black, transparent)',
        }}
      />

      {/* Top gradient line */}
      <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#1A2B6B] via-[#1565C0] to-[#1B8A4E]" />

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">

        {/* Breadcrumb */}
        <div
          className={`flex items-center justify-center gap-1.5 mb-8 transition-all duration-600 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <a
            href="/"
            className="text-[#4A5568]/50 text-sm hover:text-[#1A2B6B] transition-colors"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Home
          </a>
          <ChevronRight size={13} className="text-[#4A5568]/30" />
          <span
            className="text-[#1B8A4E] text-sm font-medium"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Our Team
          </span>
        </div>

        {/* Badge */}
        <div
          className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#1B8A4E]/20 bg-[#1B8A4E]/8 mb-5 transition-all duration-700 delay-150 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#1B8A4E]" />
          <span
            className="text-[#1B8A4E] text-sm font-medium"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            The People Behind IZee
          </span>
        </div>

        {/* Heading */}
        <h1
          className={`text-5xl md:text-6xl font-bold text-[#0A0F1E] leading-tight mb-5 transition-all duration-700 delay-200 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
          style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
        >
          Meet Our{' '}
          <span className="relative inline-block">
            Team
            <span
              className={`absolute -bottom-1 left-0 h-[3px] rounded-full bg-gradient-to-r from-[#1A2B6B] to-[#1B8A4E] transition-all duration-1000 delay-700 ${
                visible ? 'w-full' : 'w-0'
              }`}
            />
          </span>
        </h1>

        {/* Description */}
        <p
          className={`text-[#4A5568] text-lg max-w-2xl mx-auto mb-10 leading-relaxed transition-all duration-700 delay-300 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          A team of designers, developers, and strategists who turn ideas into
          products. Get to know the people building IZee Group, one project at a time.
        </p>

        {/* Info strip */}
        <div
          className={`inline-flex flex-wrap justify-center gap-6 px-8 py-4 rounded-2xl bg-[#F5F7FF] border border-gray-100 transition-all duration-700 delay-[400ms] ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          {[
            { label: 'Team Members', value: '20+' },
            { label: 'Departments', value: '5' },
            { label: 'Avg. Experience', value: '6+ Years' },
          ].map((item) => (
            <div key={item.label} className="text-center">
              <p
                className="text-[#4A5568]/50 text-xs uppercase tracking-widest mb-0.5"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                {item.label}
              </p>
              <p
                className="text-[#0A0F1E] font-semibold text-sm"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                {item.value}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom wave */}
        <div className="relative mt-14 h-14 overflow-hidden">
          <svg
            viewBox="0 0 1440 56"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="absolute bottom-0 w-full"
            preserveAspectRatio="none"
          >
            <path
              d="M0 56 C360 0 1080 0 1440 56 L1440 56 L0 56 Z"
              fill="#F5F7FF"
            />
          </svg>
        </div>

      </div>
    </section>
  )
}