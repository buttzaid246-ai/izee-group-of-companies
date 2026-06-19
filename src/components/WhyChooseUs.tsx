import { useEffect, useRef, useState } from 'react'
import { ShieldCheck, Zap, HeartHandshake, BarChart3, Globe2, Clock } from 'lucide-react'

const reasons = [
  {
    icon: ShieldCheck,
    title: 'Trusted & Transparent',
    description:
      'We believe in honest communication. No hidden costs, no vague timelines — just clear deliverables and real results.',
    color: '#1B8A4E',
  },
  {
    icon: Zap,
    title: 'Fast Delivery',
    description:
      'We move fast without cutting corners. Most projects are delivered ahead of schedule with full quality intact.',
    color: '#1565C0',
  },
  {
    icon: HeartHandshake,
    title: 'Client-First Approach',
    description:
      'Your success is our success. We work as a partner, not just a vendor — invested in your growth long-term.',
    color: '#1B8A4E',
  },
  {
    icon: BarChart3,
    title: 'Data-Driven Results',
    description:
      'Every decision we make is backed by research and analytics. We build solutions that perform, not just look good.',
    color: '#1565C0',
  },
  {
    icon: Globe2,
    title: 'Local Expertise',
    description:
      'Built for Pakistan. We understand the local market, audience behavior, and business landscape better than anyone.',
    color: '#1B8A4E',
  },
  {
    icon: Clock,
    title: '24/7 Support',
    description:
      'We don\'t disappear after delivery. Our team is available whenever you need help, updates, or new features.',
    color: '#1565C0',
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

export default function WhyChooseUs() {
  const heading = useInView()
  const cards = useInView(0.1)

  return (
    <section className="relative bg-[#F5F7FF] py-24 overflow-hidden">

      {/* Subtle background shapes */}
      <div className="absolute top-0 right-0 w-72 h-72 rounded-full bg-[#1B8A4E]/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-72 h-72 rounded-full bg-[#1565C0]/5 blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6">

        {/* Heading */}
        <div
          ref={heading.ref}
          className={`text-center mb-16 transition-all duration-700 ${
            heading.visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1B8A4E]/10 border border-[#1B8A4E]/20 mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#1B8A4E]" />
            <span
              className="text-[#1B8A4E] text-sm font-semibold tracking-wide uppercase"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              Why IZee Group
            </span>
          </div>

          <h2
            className="text-4xl md:text-5xl font-bold text-[#0A0F1E] leading-tight mb-4"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            What Sets Us{' '}
            <span className="relative inline-block">
              Apart
              <span
                className={`absolute -bottom-1 left-0 h-1 rounded-full bg-gradient-to-r from-[#1B8A4E] to-[#1565C0] transition-all duration-1000 delay-300 ${
                  heading.visible ? 'w-full' : 'w-0'
                }`}
              />
            </span>
          </h2>

          <p
            className="text-[#4A5568] text-lg max-w-2xl mx-auto"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            We combine local understanding with global standards to deliver digital
            solutions that actually work for Pakistani businesses.
          </p>
        </div>

        {/* Cards grid */}
        <div
          ref={cards.ref}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {reasons.map((item, i) => {
            const Icon = item.icon
            return (
              <div
                key={item.title}
                className={`group relative bg-white rounded-2xl p-7 border border-gray-100 hover:border-transparent hover:shadow-xl transition-all duration-500 hover:-translate-y-1 cursor-default ${
                  cards.visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: cards.visible ? `${i * 80}ms` : '0ms' }}
              >
                {/* Top accent line */}
                <div
                  className="absolute top-0 left-6 right-6 h-0.5 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500"
                  style={{ background: `linear-gradient(to right, ${item.color}, transparent)` }}
                />

                {/* Icon */}
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110"
                  style={{ backgroundColor: `${item.color}15` }}
                >
                  <Icon size={22} style={{ color: item.color }} />
                </div>

                {/* Content */}
                <h3
                  className="text-[#0A0F1E] font-bold text-lg mb-2"
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                  {item.title}
                </h3>
                <p
                  className="text-[#4A5568] text-sm leading-relaxed"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  {item.description}
                </p>

                {/* Bottom corner dot */}
                <div
                  className="absolute bottom-5 right-5 w-2 h-2 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300"
                  style={{ backgroundColor: item.color }}
                />
              </div>
            )
          })}
        </div>

        {/* Bottom stat bar */}
        <div
          className={`mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 transition-all duration-700 delay-500 ${
            cards.visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          {[
            { value: '50+', label: 'Projects Done' },
            { value: '30+', label: 'Happy Clients' },
            { value: '3+', label: 'Years Active' },
            { value: '98%', label: 'Satisfaction' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="bg-white rounded-2xl px-6 py-5 text-center border border-gray-100"
            >
              <p
                className="text-3xl font-bold text-[#1A2B6B]"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                {stat.value}
              </p>
              <p
                className="text-[#4A5568] text-sm mt-1"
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