import { useEffect, useRef, useState } from 'react'
import { Clock } from 'lucide-react'

const socials = [
  {
    label: 'Instagram',
    handle: '@izeegroup',
    href: 'https://instagram.com/izeegroup',
    color: '#E1306C',
    bg: '#E1306C15',
    svg: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
        <circle cx="12" cy="12" r="4"/>
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
      </svg>
    ),
  },
  {
    label: 'Facebook',
    handle: 'IZee Group',
    href: 'https://facebook.com/izeegroup',
    color: '#1877F2',
    bg: '#1877F215',
    svg: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    handle: 'IZee Group of Companies',
    href: 'https://linkedin.com/company/izeegroup',
    color: '#0A66C2',
    bg: '#0A66C215',
    svg: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
        <rect x="2" y="9" width="4" height="12"/>
        <circle cx="4" cy="4" r="2"/>
      </svg>
    ),
  },
  {
    label: 'YouTube',
    handle: 'IZee Group',
    href: 'https://youtube.com/@izeegroup',
    color: '#FF0000',
    bg: '#FF000015',
    svg: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/>
        <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="white"/>
      </svg>
    ),
  },
]

function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [threshold])
  return { ref, visible }
}

export default function OfficeInfo() {
  const heading = useInView(0.1)
  const cards = useInView(0.1)

  return (
    <section className="relative bg-[#F5F7FF] py-24 overflow-hidden">

      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-72 h-72 rounded-full bg-[#1B8A4E]/5 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-72 h-72 rounded-full bg-[#1565C0]/5 blur-3xl" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6">

        {/* Heading */}
        <div
          ref={heading.ref}
          className={`text-center mb-14 transition-all duration-700 ${
            heading.visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1B8A4E]/10 border border-[#1B8A4E]/20 mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#1B8A4E]" />
            <span
              className="text-[#1B8A4E] text-sm font-semibold tracking-wide uppercase"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              Find Us
            </span>
          </div>
          <h2
            className="text-4xl md:text-5xl font-bold text-[#0A0F1E] leading-tight mb-4"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            We're Always{' '}
            <span className="relative inline-block">
              Available
              <span
                className={`absolute -bottom-1 left-0 h-[3px] rounded-full bg-gradient-to-r from-[#1B8A4E] to-[#1565C0] transition-all duration-1000 delay-300 ${
                  heading.visible ? 'w-full' : 'w-0'
                }`}
              />
            </span>
          </h2>
          <p
            className="text-[#4A5568] text-lg max-w-xl mx-auto"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Reach out through any channel — our team is ready to help you Monday
            through Saturday, around the clock.
          </p>
        </div>

        <div
          ref={cards.ref}
          className="grid md:grid-cols-2 gap-6"
        >

          {/* Working Hours Card */}
          <div
            className={`bg-[#1A2B6B] rounded-3xl p-8 transition-all duration-700 ${
              cards.visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
            style={{ transitionDelay: '0ms' }}
          >
            <div className="w-11 h-11 rounded-xl bg-white/10 flex items-center justify-center mb-5">
              <Clock size={20} className="text-white" />
            </div>
            <h3
              className="text-white font-bold text-lg mb-1"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              Working Hours
            </h3>
            <p
              className="text-white/50 text-sm mb-6"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              We're open almost always
            </p>

            <div className="flex flex-col gap-3 mb-6">
              {[
                { day: 'Monday – Saturday', hours: '24 Hours', active: true },
                { day: 'Sunday', hours: 'Emergency Only', active: false },
              ].map((item) => (
                <div
                  key={item.day}
                  className="flex items-center justify-between py-3 px-4 rounded-xl border border-white/10"
                  style={{ backgroundColor: 'rgba(255,255,255,0.05)' }}
                >
                  <span
                    className="text-white/70 text-sm"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    {item.day}
                  </span>
                  <span
                    className={`text-sm font-semibold px-3 py-1 rounded-full ${
                      item.active ? 'text-[#6AB39D]' : 'text-white/40'
                    }`}
                    style={{
                      backgroundColor: item.active ? 'rgba(27,138,78,0.2)' : 'rgba(255,255,255,0.1)',
                      fontFamily: "'Plus Jakarta Sans', sans-serif",
                    }}
                  >
                    {item.hours}
                  </span>
                </div>
              ))}
            </div>

            <div
              className="flex items-center gap-2 px-4 py-3 rounded-xl border border-[#1B8A4E]/20"
              style={{ backgroundColor: 'rgba(27,138,78,0.12)' }}
            >
              <span className="relative flex h-2.5 w-2.5 flex-shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#1B8A4E] opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#1B8A4E]" />
              </span>
              <span
                className="text-[#6AB39D] text-xs font-medium"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                Currently Available — Reply within 24hrs
              </span>
            </div>
          </div>

          {/* Social Media Card */}
          <div
            className={`bg-white rounded-3xl p-8 border border-gray-100 transition-all duration-700 ${
              cards.visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
            style={{ transitionDelay: '150ms' }}
          >
            <h3
              className="text-[#0A0F1E] font-bold text-lg mb-1"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              Follow Us
            </h3>
            <p
              className="text-[#4A5568] text-sm mb-6"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Stay connected on social media
            </p>

            <div className="flex flex-col gap-3">
              {socials.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-2xl border border-gray-100 hover:border-gray-200 hover:shadow-sm transition-all duration-300 group"
                  style={{ backgroundColor: item.bg }}
                >
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:scale-110"
                    style={{ backgroundColor: `${item.color}25`, color: item.color }}
                  >
                    {item.svg}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p
                      className="text-[#0A0F1E] font-semibold text-sm"
                      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                    >
                      {item.label}
                    </p>
                    <p
                      className="text-[#4A5568] text-xs truncate"
                      style={{ fontFamily: "'Inter', sans-serif" }}
                    >
                      {item.handle}
                    </p>
                  </div>
                  <div
                    className="w-7 h-7 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300"
                    style={{ backgroundColor: `${item.color}15` }}
                  >
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                      <path d="M2 8L8 2M8 2H3M8 2V7" stroke={item.color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                </a>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}