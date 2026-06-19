import { useEffect, useRef, useState } from 'react'
import { ChevronRight } from 'lucide-react'

export default function PrivacyHero() {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.2 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={ref}
      className="relative bg-white overflow-hidden pt-16 pb-24 md:pt-24 md:pb-32"
    >
      {/* Subtle background grid texture */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(#1A2B6B 1px, transparent 1px), linear-gradient(90deg, #1A2B6B 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />

      <div className="relative max-w-5xl mx-auto px-6 text-center">
        {/* Breadcrumb */}
        <div
          className={`flex items-center justify-center gap-2 text-sm text-[#1A2B6B]/50 mb-6 transition-all duration-700 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
          }`}
        >
          <span>Home</span>
          <ChevronRight size={14} />
          <span className="text-[#1A2B6B] font-medium">Privacy Policy</span>
        </div>

        {/* Badge */}
        <div
          className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#16A34A]/10 border border-[#16A34A]/20 mb-6 transition-all duration-700 delay-100 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
          }`}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A]" />
          <span className="text-xs font-semibold text-[#15803D] tracking-wide uppercase">
            Your Data, Protected
          </span>
        </div>

        {/* Heading */}
        <h1
          className={`text-4xl md:text-6xl font-bold text-[#0F1B4C] leading-tight mb-4 transition-all duration-700 delay-150 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          Privacy{' '}
          <span className="relative inline-block">
            Policy
            <svg
              className="absolute left-0 -bottom-2 w-full"
              height="10"
              viewBox="0 0 200 10"
              preserveAspectRatio="none"
            >
              <path
                d="M2,7 Q50,2 100,6 T198,4"
                fill="none"
                stroke="#16A34A"
                strokeWidth="3"
                strokeLinecap="round"
                pathLength="1"
                style={{
                  strokeDasharray: 1,
                  strokeDashoffset: visible ? 0 : 1,
                  transition: 'stroke-dashoffset 1s ease-out 0.6s',
                }}
              />
            </svg>
          </span>
        </h1>

        {/* Subtext */}
        <p
          className={`text-base md:text-lg text-[#475569] max-w-2xl mx-auto mb-10 transition-all duration-700 delay-200 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          We respect your privacy and are committed to protecting the personal
          data you share with IZee Group of Companies. Here's how we collect,
          use, and safeguard your information.
        </p>

        {/* Info strip */}
        <div
          className={`flex flex-wrap items-center justify-center gap-x-10 gap-y-4 transition-all duration-700 delay-300 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          {[
            { label: 'Effective Date', value: 'January 1, 2026' },
            { label: 'Applies To', value: 'All Users & Clients' },
            { label: 'Language', value: 'English' },
          ].map((item) => (
            <div key={item.label} className="text-center">
              <div className="text-xs text-[#94A3B8] uppercase tracking-wide mb-1">
                {item.label}
              </div>
              <div className="text-sm font-semibold text-[#0F1B4C]">
                {item.value}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom wave */}
      <svg
        className="absolute bottom-0 left-0 w-full"
        viewBox="0 0 1440 60"
        preserveAspectRatio="none"
        style={{ height: '60px' }}
      >
        <path
          d="M0,30 C360,60 1080,0 1440,30 L1440,60 L0,60 Z"
          fill="#F5F7FF"
        />
      </svg>
    </section>
  )
}