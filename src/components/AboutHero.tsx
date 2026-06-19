import { ArrowRight, Home } from 'lucide-react'

export default function AboutHero() {
  return (
    <section className="relative bg-white overflow-hidden pt-24 pb-16 lg:pt-28 lg:pb-20">

      {/* Top accent line */}
      <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#1A2B6B] via-[#1565C0] to-[#1B8A4E]" />

      {/* Decorative circles */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full border border-[#1A2B6B]/6 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full border border-[#1A2B6B]/5 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] rounded-full bg-[#1A2B6B]/3 blur-2xl pointer-events-none" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">

        {/* Breadcrumb */}
        <div className="flex items-center justify-center gap-2 text-xs text-[#8896B3] mb-5">
          <a href="/" className="inline-flex items-center gap-1 hover:text-[#1A2B6B] transition-colors duration-200">
            <Home size={12} strokeWidth={2} />
            Home
          </a>
          <span>/</span>
          <span className="text-[#1A2B6B] font-medium">About Us</span>
        </div>

        {/* Page Heading */}
        <h1 className="font-display text-5xl sm:text-6xl lg:text-[72px] font-bold text-[#0A0F1E] leading-[1.05] tracking-tight mb-5">
          About <span className="text-[#1A2B6B]">Us</span>
        </h1>

        {/* Animated underline */}
        <div className="flex justify-center mb-6">
          <svg width="180" height="10" viewBox="0 0 180 10" fill="none">
            <path
              d="M5 6 Q45 1 90 5 Q135 9 175 4"
              stroke="#1B8A4E"
              strokeWidth="2.5"
              strokeLinecap="round"
              fill="none"
              strokeDasharray="200"
              strokeDashoffset="200"
            >
              <animate
                attributeName="stroke-dashoffset"
                from="200"
                to="0"
                dur="1.2s"
                fill="freeze"
                begin="0.2s"
              />
            </path>
            <path
              d="M5 6 Q45 1 90 5 Q135 9 175 4"
              stroke="#1A2B6B"
              strokeWidth="2.5"
              strokeLinecap="round"
              fill="none"
              strokeDasharray="200"
              strokeDashoffset="200"
              opacity="0.3"
            >
              <animate
                attributeName="stroke-dashoffset"
                from="200"
                to="0"
                dur="1.2s"
                fill="freeze"
                begin="0.5s"
              />
            </path>
          </svg>
        </div>

        {/* Description */}
        <p className="text-[#555] text-xl leading-relaxed mb-4 max-w-2xl mx-auto">
          IZee Group is a Pakistani digital company delivering AI, software, and skills training — built for businesses that want real results, not just deliverables.
        </p>

        <p className="text-[#8896B3] text-base leading-relaxed mb-8 max-w-xl mx-auto">
          Headquartered in Pakistan. Working with clients locally and internationally across industries.
        </p>

        {/* CTA */}
        <a
          href="/contact"
          className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-[#1A2B6B] text-white text-sm font-semibold hover:bg-[#1B8A4E] transition-all duration-200 hover:shadow-xl hover:shadow-[#1A2B6B]/20 group"
        >
          Work With Us
          <ArrowRight size={15} strokeWidth={2.5} className="transition-transform duration-200 group-hover:translate-x-1" />
        </a>

        {/* Stats */}
        <div className="flex flex-wrap justify-center gap-10 mt-12 pt-10 border-t border-[#1A2B6B]/8">
          {[
            { value: '50+', label: 'Projects Delivered' },
            { value: '30+', label: 'Happy Clients' },
            { value: '3+',  label: 'Years in Business' },
            { value: '98%', label: 'Client Satisfaction' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-display text-4xl font-bold text-[#1A2B6B]">{stat.value}</div>
              <div className="text-sm text-[#8896B3] mt-1">{stat.label}</div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}