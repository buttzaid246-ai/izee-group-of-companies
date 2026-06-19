import { useEffect, useRef, useState } from 'react'
import { Code2, Bot, Sparkles, GraduationCap, ArrowRight, Smartphone, Monitor, Palette, LayoutTemplate, Server, ChevronLeft, ChevronRight } from 'lucide-react'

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

const services = [
  { icon: Code2,         title: 'Software Development',    description: 'Custom web and mobile applications built from scratch — designed around how your business actually works, not a generic template.',            href: '/services/software-development',    color: '#1565C0' },
  { icon: Bot,           title: 'AI Agents',               description: 'Custom-built AI agents that handle support, sales, and internal workflows — working around the clock without adding headcount.',             href: '/services/ai-agents',               color: '#4ADE80' },
  { icon: Sparkles,      title: 'AI Solutions',            description: 'End-to-end AI integration — chatbots, process automation, and data insights — built into your existing systems.',                           href: '/services/ai-solutions',            color: '#4ADE80' },
  { icon: GraduationCap, title: 'Digital Skills Training', description: 'Hands-on bootcamps and one-on-one teaching in digital and AI skills — practical, job-ready ability, not just theory.',                     href: '/services/skills-training',         color: '#1565C0' },
  { icon: Smartphone,    title: 'Mobile App Development',  description: 'Native and cross-platform mobile apps for iOS and Android, built for performance and a smooth user experience.',                           href: '/services/mobile-app-development',  color: '#4ADE80' },
  { icon: Monitor,       title: 'Web App Development',     description: 'Fast, responsive web applications and dashboards tailored to your workflow — from internal tools to customer-facing platforms.',           href: '/services/web-app-development',     color: '#1565C0' },
  { icon: Palette,       title: 'Graphic Designing',       description: 'Logos, branding, social media creatives, and marketing visuals that keep your brand consistent across every platform.',                    href: '/services/graphic-designing',       color: '#4ADE80' },
  { icon: LayoutTemplate,title: 'WordPress Development',   description: 'Custom WordPress websites and themes — easy content management without compromising on design or speed.',                                   href: '/services/wordpress-development',   color: '#1565C0' },
  { icon: Server,        title: 'Domain & Hosting',        description: 'Domain registration, hosting setup, and ongoing server management so your website stays online, secure, and fast.',                       href: '/services/domain-hosting-management', color: '#4ADE80' },
]

const DESKTOP_PER_PAGE = 3
const MOBILE_PER_PAGE  = 1

export default function Services() {
  const header           = useInView(0.1)
  const body             = useInView(0.05)
  const [page, setPage]  = useState(0)
  const [animDir, setAnimDir]   = useState<'left'|'right'>('right')
  const [visible, setVisible]   = useState(true)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 640)
    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])

  const perPage    = isMobile ? MOBILE_PER_PAGE : DESKTOP_PER_PAGE
  const totalPages = Math.ceil(services.length / perPage)

  const goTo = (next: number, dir: 'left'|'right') => {
    if (!visible) return
    setAnimDir(dir)
    setVisible(false)
    setTimeout(() => {
      setPage(((next % totalPages) + totalPages) % totalPages)
      setVisible(true)
    }, 280)
  }

  const prev = () => goTo(page - 1, 'left')
  const next = () => goTo(page + 1, 'right')

  const pageServices = services.slice(page * perPage, page * perPage + perPage)

  return (
    <section className="relative bg-[#1A2B6B] overflow-hidden py-16 lg:py-20">

      <div className="absolute top-0 left-1/3 w-[500px] h-[500px] rounded-full bg-white/[0.03] blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-[#1B8A4E]/10 blur-3xl pointer-events-none" />
      <div className="absolute inset-0 pointer-events-none opacity-10" style={{
        backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.12) 1px, transparent 1px)',
        backgroundSize: '36px 36px',
      }} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div ref={header.ref} className="max-w-2xl mb-14" style={{
          opacity: header.inView ? 1 : 0,
          transform: header.inView ? 'translateY(0)' : 'translateY(28px)',
          transition: 'opacity 0.7s ease, transform 0.7s ease',
        }}>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/20 mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#4ADE80] animate-pulse" />
            <span className="text-xs font-semibold tracking-widest text-[#4ADE80] uppercase">What We Do</span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-white leading-tight mb-4">
            Everything your business needs to{' '}
            <span className="text-[#4ADE80]">move forward</span>
          </h2>
          <p className="text-white/65 text-lg leading-relaxed">
            From custom software to AI automation — we build the tools that help you work faster and grow with less friction.
          </p>
        </div>

        {/* Cards */}
        <div ref={body.ref}>
          <div
            style={{
              opacity: visible && body.inView ? 1 : 0,
              transform: visible && body.inView
                ? 'translateX(0)'
                : `translateX(${animDir === 'right' ? '40px' : '-40px'})`,
              transition: 'opacity 0.28s ease, transform 0.28s ease',
            }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-5 min-h-[260px]"
          >
            {pageServices.map(({ icon: Icon, title, description, href, color }, i) => (
              <div
                key={title}
                style={{
                  opacity: body.inView ? 1 : 0,
                  transform: body.inView ? 'translateY(0)' : 'translateY(30px)',
                  transition: `opacity 0.5s ease ${i * 0.08}s, transform 0.5s ease ${i * 0.08}s`,
                }}
                className="group relative flex flex-col p-6 rounded-2xl border border-white/10 bg-white/[0.05] overflow-hidden hover:border-white/25 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-black/30 transition-all duration-300"
              >
                {/* Hover bg */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ background: `linear-gradient(135deg, ${color}18, transparent 60%)` }} />

                {/* Top line */}
                <div className="absolute top-0 left-0 right-0 h-[2px] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"
                  style={{ background: color }} />

                {/* Icon */}
                <div className="relative w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-all duration-300 group-hover:scale-110 group-hover:rotate-3"
                  style={{ background: `${color}22`, border: `1px solid ${color}33` }}>
                  <Icon size={22} style={{ color }} />
                </div>

                <h3 className="relative text-base font-semibold text-white mb-2">{title}</h3>

                <p className="relative text-sm text-white/55 leading-relaxed mb-5 flex-1 group-hover:text-white/75 transition-colors duration-200">
                  {description}
                </p>

                {/* View Details button */}
                <a
                  href={href}
                  className="relative inline-flex items-center gap-1.5 text-sm font-semibold px-4 py-2 rounded-lg border transition-all duration-200 w-fit mt-auto group-hover:shadow-lg"
                  style={{
                    color,
                    borderColor: `${color}40`,
                    background: `${color}12`,
                  }}
                  onMouseEnter={e => {
                    const el = e.currentTarget
                    el.style.background = color
                    el.style.color = '#fff'
                    el.style.borderColor = color
                  }}
                  onMouseLeave={e => {
                    const el = e.currentTarget
                    el.style.background = `${color}12`
                    el.style.color = color
                    el.style.borderColor = `${color}40`
                  }}
                >
                  View Details
                  <ArrowRight size={13} strokeWidth={2.5} className="transition-transform duration-200 group-hover:translate-x-0.5" />
                </a>

                {/* Bottom border */}
                <div className="absolute bottom-0 left-0 h-[2px] w-0 group-hover:w-full transition-all duration-500 rounded-b-2xl"
                  style={{ background: color }} />
              </div>
            ))}
          </div>

          {/* Pagination controls */}
          <div className="flex items-center justify-between mt-10">

            {/* Dots */}
            <div className="flex items-center gap-2">
              {Array.from({ length: totalPages }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => goTo(i, i > page ? 'right' : 'left')}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === page ? 'w-8 bg-[#4ADE80]' : 'w-2 bg-white/20 hover:bg-white/40'
                  }`}
                />
              ))}
            </div>

            {/* Page info + arrows */}
            <div className="flex items-center gap-3">
              <span className="text-white/40 text-sm hidden sm:block">
                {page * perPage + 1}–{Math.min((page + 1) * perPage, services.length)} of {services.length}
              </span>
              <button
                onClick={prev}
                className="w-10 h-10 rounded-full flex items-center justify-center border border-white/15 text-white/60 hover:text-white hover:border-white/40 hover:bg-white/5 transition-all duration-200"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                onClick={next}
                className="w-10 h-10 rounded-full flex items-center justify-center bg-[#1B8A4E] text-white hover:bg-[#166a3c] transition-all duration-200 shadow-lg shadow-[#1B8A4E]/20"
              >
                <ChevronRight size={18} />
              </button>
            </div>

          </div>
        </div>

        {/* View All Services CTA */}
        <div className="flex justify-center mt-12">
          <a
            href="/services"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-white text-[#1A2B6B] text-sm font-semibold hover:bg-[#1B8A4E] hover:text-white transition-all duration-200 hover:shadow-xl hover:shadow-[#1B8A4E]/25 group"
          >
            View All Services
            <ArrowRight size={15} strokeWidth={2.5} className="transition-transform duration-200 group-hover:translate-x-0.5" />
          </a>
        </div>

      </div>
    </section>
  )
}