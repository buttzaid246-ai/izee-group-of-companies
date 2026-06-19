import { useState, useEffect, useRef } from 'react'
import { ArrowUpRight, ArrowRight, ChevronLeft, ChevronRight, Code2, Bot, Smartphone, Palette } from 'lucide-react'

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

const projects = [
  { category: 'Software Development', icon: Code2, title: 'Retail Inventory Management System', description: 'A custom dashboard for a multi-location retail chain to track stock, sales, and supplier orders in real time.', gradient: 'from-[#1A2B6B] to-[#1565C0]' },
  { category: 'AI Agents', icon: Bot, title: 'AI Customer Support Agent', description: 'A trained support agent handling tier-1 customer queries for an e-commerce client, cutting response time significantly.', gradient: 'from-[#1B8A4E] to-[#0F6B38]' },
  { category: 'Mobile App Development', icon: Smartphone, title: 'On-Demand Service Booking App', description: 'A cross-platform mobile app connecting customers with local service providers, built for iOS and Android.', gradient: 'from-[#1565C0] to-[#1A2B6B]' },
  { category: 'Web App Development', icon: Code2, title: 'Client Project Tracking Portal', description: 'A web portal giving agency clients real-time visibility into project status, deliverables, and timelines.', gradient: 'from-[#1A2B6B] to-[#0A0F1E]' },
  { category: 'Graphic Designing', icon: Palette, title: 'Full Brand Identity for a Startup', description: 'Logo, color system, and marketing collateral designed from the ground up for a new tech startup launch.', gradient: 'from-[#1B8A4E] to-[#1565C0]' },
  { category: 'AI Solutions', icon: Bot, title: 'Automated Data Reporting Pipeline', description: 'An automation system that pulls, processes, and emails weekly business reports without manual input.', gradient: 'from-[#0F6B38] to-[#1B8A4E]' },
  { category: 'Web App Development', icon: Code2, title: 'E-Commerce Storefront Redesign', description: 'A full storefront rebuild for an online retailer, improving page speed and checkout conversion rates.', gradient: 'from-[#1565C0] to-[#0F6B38]' },
  { category: 'AI Agents', icon: Bot, title: 'AI Lead Qualification Chatbot', description: 'A conversational agent that engages inbound leads, qualifies them, and books sales calls automatically.', gradient: 'from-[#1A2B6B] to-[#1B8A4E]' },
]

const BATCH_SIZE = 3
const BATCH_PAUSE_MS = 1500
const AUTOPLAY_MS = 2000

export default function Projects() {
  const [index, setIndex]       = useState(0)
  const [translateX, setTranslateX] = useState(0)
  const [hovered, setHovered]   = useState<number | null>(null)
  const total         = projects.length
  const autoplayRef   = useRef<ReturnType<typeof setInterval> | null>(null)
  const batchPauseRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const cyclesRef     = useRef(0)
  const isHoveringRef = useRef(false)
  const viewportRef   = useRef<HTMLDivElement>(null)
  const trackRef      = useRef<HTMLDivElement>(null)
  const cardRefs      = useRef<(HTMLDivElement | null)[]>([])
  const translateXRef = useRef(0)
  const maxScrollRef  = useRef(0)
  const header        = useInView(0.1)
  const footer        = useInView(0.1)

  const goTo = (i: number) => setIndex(((i % total) + total) % total)
  const prev = () => goTo(index - 1)
  const getNextIndex = (cur: number) => translateXRef.current >= maxScrollRef.current - 1 ? 0 : (cur + 1) % total
  const next = () => setIndex((i) => getNextIndex(i))

  useEffect(() => {
    const update = () => {
      const vp = viewportRef.current
      const tr = trackRef.current
      if (!vp || !tr) return
      const vpW = vp.offsetWidth
      const trW = tr.scrollWidth
      const maxScroll = Math.max(0, trW - vpW)
      const offsets = cardRefs.current.map((el) => el?.offsetLeft ?? 0)
      let overflowStart = offsets.findIndex((o) => o > maxScroll)
      if (overflowStart === -1) overflowStart = total
      let position
      if (index < overflowStart) {
        position = offsets[index] ?? 0
      } else {
        const lower = overflowStart > 0 ? offsets[overflowStart - 1] : 0
        const count = total - overflowStart
        const rank  = index - overflowStart + 1
        position = lower + (maxScroll - lower) * (rank / count)
      }
      maxScrollRef.current  = maxScroll
      translateXRef.current = position
      setTranslateX(position)
    }
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [index, total])

  const clearAutoplay    = () => { if (autoplayRef.current)   { clearInterval(autoplayRef.current);  autoplayRef.current   = null } }
  const clearBatchPause  = () => { if (batchPauseRef.current) { clearTimeout(batchPauseRef.current); batchPauseRef.current = null } }

  const startAutoplay = () => {
    clearAutoplay(); clearBatchPause()
    autoplayRef.current = setInterval(() => {
      cyclesRef.current += 1
      setIndex((i) => getNextIndex(i))
      if (cyclesRef.current >= BATCH_SIZE) {
        clearAutoplay(); cyclesRef.current = 0
        batchPauseRef.current = setTimeout(() => { if (!isHoveringRef.current) startAutoplay() }, BATCH_PAUSE_MS)
      }
    }, AUTOPLAY_MS)
  }

  useEffect(() => { startAutoplay(); return () => { clearAutoplay(); clearBatchPause() } }, [total])

  return (
    <section className="relative bg-[#F5F7FF] overflow-hidden py-16 lg:py-20">

      <div className="absolute top-0 right-1/4 w-[450px] h-[450px] rounded-full bg-[#1A2B6B]/[0.04] blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-[#1B8A4E]/[0.06] blur-3xl pointer-events-none" />
      <div className="absolute inset-0 pointer-events-none" style={{
        backgroundImage: `linear-gradient(rgba(26,43,107,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(26,43,107,0.03) 1px, transparent 1px)`,
        backgroundSize: '40px 40px',
      }} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div ref={header.ref} className="max-w-2xl mb-14" style={{
          opacity: header.inView ? 1 : 0,
          transform: header.inView ? 'translateY(0)' : 'translateY(28px)',
          transition: 'opacity 0.7s ease, transform 0.7s ease',
        }}>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-[#1A2B6B]/12 shadow-sm mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#1B8A4E] animate-pulse" />
            <span className="text-xs font-semibold tracking-widest text-[#1A2B6B] uppercase">Our Work</span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-[#0A0F1E] leading-tight mb-4">
            Projects that <span className="text-[#1A2B6B]">speak</span> for themselves
          </h2>
          <p className="text-[#555] text-lg leading-relaxed">
            A look at the kind of work we deliver — across software, AI, mobile, and design.
          </p>
        </div>

        {/* Carousel */}
        <div
          ref={viewportRef}
          className="relative mb-8 overflow-hidden"
          onMouseEnter={() => { isHoveringRef.current = true; clearAutoplay(); clearBatchPause() }}
          onMouseLeave={() => { isHoveringRef.current = false; cyclesRef.current = 0; startAutoplay() }}
        >
          <div
            ref={trackRef}
            className="flex gap-5 transition-transform duration-500 ease-out"
            style={{ transform: `translateX(-${translateX}px)` }}
          >
            {projects.map((project, i) => {
              const { category, icon: Icon, title, description, gradient } = project
              const isHov = hovered === i

              return (
                <div
                  key={title}
                  ref={(el) => { cardRefs.current[i] = el }}
                  className="flex-shrink-0 w-[300px] sm:w-[340px]"
                  onMouseEnter={() => setHovered(i)}
                  onMouseLeave={() => setHovered(null)}
                >
                  <div
                    style={{
                      transform: isHov ? 'translateY(-6px)' : 'translateY(0)',
                      boxShadow: isHov ? '0 20px 40px rgba(26,43,107,0.15)' : '0 2px 8px rgba(26,43,107,0.06)',
                      transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                    }}
                    className="group rounded-2xl border border-[#1A2B6B]/8 bg-white overflow-hidden"
                  >
                    {/* Card image area */}
                    <div className={`relative h-44 sm:h-48 bg-gradient-to-br ${gradient} overflow-hidden`}>
                      <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />

                      {/* Animated shimmer on hover */}
                      <div
                        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
                        style={{
                          transform: isHov ? 'translateX(100%)' : 'translateX(-100%)',
                          transition: isHov ? 'transform 0.6s ease' : 'none',
                        }}
                      />

                      <div className="absolute inset-0 flex items-center justify-center">
                        <div
                          className="w-16 h-16 rounded-2xl bg-white/15 backdrop-blur-sm border border-white/20 flex items-center justify-center"
                          style={{
                            transform: isHov ? 'scale(1.12) rotate(3deg)' : 'scale(1) rotate(0deg)',
                            transition: 'transform 0.35s ease',
                          }}
                        >
                          <Icon size={28} className="text-white" strokeWidth={1.5} />
                        </div>
                      </div>

                      <span className="absolute top-4 left-4 text-[11px] font-semibold uppercase tracking-wide text-white bg-white/15 backdrop-blur-sm border border-white/20 px-2.5 py-1 rounded-full">
                        {category}
                      </span>

                      {/* Active dot */}
                      {i === index && (
                        <span className="absolute top-4 right-4 w-2 h-2 rounded-full bg-[#4ADE80] shadow-lg shadow-[#4ADE80]/50 animate-pulse" />
                      )}
                    </div>

                    <div className="p-6 relative overflow-hidden">
                      {/* Hover bg tint */}
                      <div
                        className="absolute inset-0 bg-gradient-to-br from-[#1A2B6B]/3 to-transparent"
                        style={{ opacity: isHov ? 1 : 0, transition: 'opacity 0.3s ease' }}
                      />

                      <h3 className="relative text-base font-semibold text-[#0A0F1E] mb-2 leading-snug"
                        style={{ color: isHov ? '#1A2B6B' : '#0A0F1E', transition: 'color 0.2s ease' }}
                      >
                        {title}
                      </h3>

                      <p className="relative text-sm text-[#666] leading-relaxed mb-5">{description}</p>

                      <a href="#" className="relative inline-flex items-center gap-1.5 text-sm font-semibold transition-colors duration-200"
                        style={{ color: isHov ? '#1B8A4E' : '#1A2B6B' }}
                      >
                        View Project
                        <ArrowUpRight size={14} strokeWidth={2.5}
                          style={{
                            transform: isHov ? 'translate(2px, -2px)' : 'translate(0,0)',
                            transition: 'transform 0.2s ease',
                          }}
                        />
                      </a>

                      {/* Bottom slide border */}
                      <div
                        className="absolute bottom-0 left-0 h-[2px] bg-[#1B8A4E]"
                        style={{
                          width: isHov ? '100%' : '0%',
                          transition: 'width 0.4s ease',
                        }}
                      />
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Arrows */}
          <button onClick={prev} aria-label="Previous" className="absolute -left-2 sm:left-2 top-1/3 -translate-y-1/2 z-20 w-11 h-11 rounded-full flex items-center justify-center bg-white border border-[#1A2B6B]/10 text-[#1A2B6B] shadow-md hover:bg-[#1A2B6B] hover:text-white transition-all duration-200">
            <ChevronLeft size={20} />
          </button>
          <button onClick={next} aria-label="Next" className="absolute -right-2 sm:right-2 top-1/3 -translate-y-1/2 z-20 w-11 h-11 rounded-full flex items-center justify-center bg-white border border-[#1A2B6B]/10 text-[#1A2B6B] shadow-md hover:bg-[#1A2B6B] hover:text-white transition-all duration-200">
            <ChevronRight size={20} />
          </button>
        </div>

        {/* Dots */}
        <div className="flex items-center justify-center gap-2 mb-10">
          {projects.map((_, i) => (
            <button key={i} onClick={() => goTo(i)}
              className={`h-2 rounded-full transition-all duration-300 ${i === index ? 'w-8 bg-[#1A2B6B]' : 'w-2 bg-[#1A2B6B]/20 hover:bg-[#1A2B6B]/40'}`}
            />
          ))}
        </div>

        {/* CTA */}
        <div ref={footer.ref} className="flex justify-center" style={{
          opacity: footer.inView ? 1 : 0,
          transform: footer.inView ? 'translateY(0)' : 'translateY(16px)',
          transition: 'opacity 0.6s ease 0.2s, transform 0.6s ease 0.2s',
        }}>
          <a href="/projects" className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-white text-[#1A2B6B] text-sm font-semibold border border-[#1A2B6B]/20 hover:border-[#1A2B6B] hover:bg-[#1A2B6B] hover:text-white transition-all duration-200 group">
            View All Projects
            <ArrowRight size={15} strokeWidth={2.5} className="transition-transform duration-200 group-hover:translate-x-0.5" />
          </a>
        </div>

      </div>
    </section>
  )
}