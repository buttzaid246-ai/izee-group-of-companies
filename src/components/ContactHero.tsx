import { useEffect, useState } from 'react'
import { MapPin, Mail, Phone } from 'lucide-react'

const contactInfo = [
  {
    icon: MapPin,
    label: 'Our Location',
    value: 'Lahore, Pakistan',
    color: '#1B8A4E',
  },
  {
    icon: Mail,
    label: 'Email Us',
    value: 'hello@izeegroup.com',
    color: '#1565C0',
  },
  {
    icon: Phone,
    label: 'Call Us',
    value: '+92 300 000 0000',
    color: '#1B8A4E',
  },
]

export default function ContactHero() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 100)
    return () => clearTimeout(timer)
  }, [])

  return (
    <section className="relative bg-white overflow-hidden pt-20 pb-0">

      {/* Subtle light blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-20 -left-20 w-80 h-80 rounded-full bg-[#1B8A4E]/6 blur-3xl" />
        <div className="absolute -top-10 -right-10 w-72 h-72 rounded-full bg-[#1565C0]/6 blur-3xl" />
      </div>

      {/* Dot grid */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: 'radial-gradient(circle, #1A2B6B 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      {/* Top gradient line */}
      <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#1A2B6B] via-[#1565C0] to-[#1B8A4E]" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">

        {/* Breadcrumb */}
        <div
          className={`flex items-center justify-center gap-2 mb-8 transition-all duration-600 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <a
            href="/"
            className="text-[#4A5568]/60 text-sm hover:text-[#1A2B6B] transition-colors"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Home
          </a>
          <span className="text-[#4A5568]/30 text-sm">/</span>
          <span
            className="text-[#1B8A4E] text-sm font-medium"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Contact Us
          </span>
        </div>

        {/* Badge */}
        <div
          className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#1B8A4E]/20 bg-[#1B8A4E]/8 mb-6 transition-all duration-700 delay-100 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#1B8A4E] animate-pulse" />
          <span
            className="text-[#1B8A4E] text-sm font-medium tracking-wide"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            We'd love to hear from you
          </span>
        </div>

        {/* Main heading */}
        <h1
          className={`text-5xl md:text-6xl lg:text-7xl font-bold text-[#0A0F1E] leading-tight mb-6 transition-all duration-700 delay-200 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
          style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
        >
          Get in{' '}
          <span className="relative inline-block">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1B8A4E] to-[#1565C0]">
              Touch
            </span>
            <span
              className={`absolute -bottom-1 left-0 h-[3px] rounded-full bg-gradient-to-r from-[#1B8A4E] to-[#1565C0] transition-all duration-1000 delay-700 ${
                visible ? 'w-full' : 'w-0'
              }`}
            />
          </span>
        </h1>

        {/* Subtext */}
        <p
          className={`text-[#4A5568] text-lg md:text-xl max-w-2xl mx-auto mb-14 leading-relaxed transition-all duration-700 delay-300 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          Have a project in mind? Want to grow your business digitally?
          We're just a message away — let's make it happen.
        </p>

        {/* Contact info cards */}
        <div
          className={`grid grid-cols-1 md:grid-cols-3 gap-4 mb-0 transition-all duration-700 delay-[450ms] ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {contactInfo.map((item, i) => {
            const Icon = item.icon
            return (
              <div
                key={item.label}
                className="group flex flex-col items-center gap-3 px-6 py-6 rounded-2xl border border-gray-100 bg-[#F5F7FF] hover:bg-white hover:border-gray-200 hover:shadow-md transition-all duration-300"
                style={{ transitionDelay: `${500 + i * 80}ms` }}
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                  style={{ backgroundColor: `${item.color}15` }}
                >
                  <Icon size={20} style={{ color: item.color }} />
                </div>
                <div>
                  <p
                    className="text-[#4A5568]/60 text-xs uppercase tracking-widest mb-1"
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
              </div>
            )
          })}
        </div>

        {/* Bottom wave */}
        <div className="relative mt-16 h-16 overflow-hidden">
          <svg
            viewBox="0 0 1440 64"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="absolute bottom-0 w-full"
            preserveAspectRatio="none"
          >
            <path
              d="M0 64 C360 0 1080 0 1440 64 L1440 64 L0 64 Z"
              fill="#F5F7FF"
            />
          </svg>
        </div>

      </div>
    </section>
  )
}