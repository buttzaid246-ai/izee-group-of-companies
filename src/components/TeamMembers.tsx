import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, User, Link2, Mail } from 'lucide-react'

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

// ← Yahan apne real team members add karo
const members = [
  { name: 'Member Name', role: 'Full Stack Developer', bio: 'Builds scalable web apps and APIs that power client products end to end.', image: '/assets/team/member-1.webp', linkedin: '#', email: '#' },
  { name: 'Member Name', role: 'AI Engineer',          bio: 'Designs and deploys AI agents and automation pipelines for business workflows.', image: '/assets/team/member-2.webp', linkedin: '#', email: '#' },
  { name: 'Member Name', role: 'UI/UX Designer',       bio: 'Creates clean, user-focused interfaces across web and mobile products.',     image: '/assets/team/member-3.webp', linkedin: '#', email: '#' },
  { name: 'Member Name', role: 'Mobile Developer',     bio: 'Builds cross-platform iOS and Android apps with smooth native performance.', image: '/assets/team/member-4.webp', linkedin: '#', email: '#' },
  { name: 'Member Name', role: 'Digital Marketer',     bio: 'Runs SEO, paid campaigns, and content strategy for client growth.',          image: '/assets/team/member-5.webp', linkedin: '#', email: '#' },
  { name: 'Member Name', role: 'WordPress Developer',  bio: 'Builds custom WordPress themes and plugins tailored to client needs.',       image: '/assets/team/member-6.webp', linkedin: '#', email: '#' },
]

const PER_PAGE = 3

export default function TeamMembers() {
  const header              = useInView(0.1)
  const [page, setPage]     = useState(0)
  const [visible, setVisible]   = useState(true)
  const [animDir, setAnimDir]   = useState<'left'|'right'>('right')
  const totalPages = Math.ceil(members.length / PER_PAGE)

  const goTo = (next: number, dir: 'left'|'right') => {
    if (!visible) return
    setAnimDir(dir)
    setVisible(false)
    setTimeout(() => {
      setPage(((next % totalPages) + totalPages) % totalPages)
      setVisible(true)
    }, 280)
  }

  const pageMembers = members.slice(page * PER_PAGE, page * PER_PAGE + PER_PAGE)

  return (
    <section className="relative bg-[#F5F7FF] overflow-hidden py-16 lg:py-20">

      <div className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full bg-[#1A2B6B]/4 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] rounded-full bg-[#1B8A4E]/4 blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div ref={header.ref} className="text-center mb-14" style={{
          opacity: header.inView ? 1 : 0,
          transform: header.inView ? 'translateY(0)' : 'translateY(24px)',
          transition: 'opacity 0.7s ease, transform 0.7s ease',
        }}>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-[#1A2B6B]/12 shadow-sm mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#1B8A4E] animate-pulse" />
            <span className="text-xs font-semibold tracking-widest text-[#1A2B6B] uppercase">Our Team</span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-[#0A0F1E] mb-4">
            The people <span className="text-[#1A2B6B]">behind the work</span>
          </h2>
          <p className="text-[#555] text-lg max-w-xl mx-auto leading-relaxed">
            Engineers, designers, and specialists who make every project happen.
          </p>
        </div>

        {/* Cards */}
        <div
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateX(0)' : `translateX(${animDir === 'right' ? '40px' : '-40px'})`,
            transition: 'opacity 0.28s ease, transform 0.28s ease',
          }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-6 min-h-[280px]"
        >
          {pageMembers.map((m, i) => {
            const [imgErr, setImgErr] = useState(false)
            return (
              <div
                key={m.name + i}
                style={{
                  opacity: visible ? 1 : 0,
                  transform: visible ? 'translateY(0)' : 'translateY(20px)',
                  transition: `opacity 0.4s ease ${i * 0.08}s, transform 0.4s ease ${i * 0.08}s`,
                }}
                className="group relative bg-white rounded-2xl border border-[#1A2B6B]/8 p-6 overflow-hidden hover:shadow-xl hover:shadow-[#1A2B6B]/8 hover:-translate-y-1.5 transition-all duration-300"
              >
                {/* Top accent line */}
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#1A2B6B] to-[#1B8A4E] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />

                {/* Avatar */}
                <div className="w-20 h-20 rounded-2xl overflow-hidden bg-[#EDF1FF] flex items-center justify-center mb-4 ring-2 ring-[#1A2B6B]/8 group-hover:ring-[#1B8A4E]/30 transition-all duration-300">
                  {imgErr ? (
                    <User size={32} className="text-[#1A2B6B]/30" />
                  ) : (
                    <img src={m.image} alt={m.name} onError={() => setImgErr(true)} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  )}
                </div>

                <h3 className="font-semibold text-[#0A0F1E] text-base mb-0.5 group-hover:text-[#1A2B6B] transition-colors duration-200">{m.name}</h3>
                <p className="text-xs font-semibold text-[#1B8A4E] uppercase tracking-wider mb-3">{m.role}</p>
                <p className="text-sm text-[#8896B3] leading-relaxed mb-5">{m.bio}</p>

                {/* Social icons */}
                <div className="flex items-center gap-2">
                  <a href={m.linkedin} onClick={e => e.stopPropagation()}
                    className="w-8 h-8 rounded-lg flex items-center justify-center bg-[#F5F7FF] text-[#1A2B6B] hover:bg-[#1A2B6B] hover:text-white transition-all duration-200">
                    <Link2 size={14} />
                  </a>
                  <a href={`mailto:${m.email}`} onClick={e => e.stopPropagation()}
                    className="w-8 h-8 rounded-lg flex items-center justify-center bg-[#F5F7FF] text-[#1A2B6B] hover:bg-[#1B8A4E] hover:text-white transition-all duration-200">
                    <Mail size={14} />
                  </a>
                </div>

                {/* Bottom border */}
                <div className="absolute bottom-0 left-0 h-[2px] w-0 group-hover:w-full bg-[#1B8A4E] transition-all duration-500" />
              </div>
            )
          })}
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between mt-10">
          <div className="flex items-center gap-2">
            {Array.from({ length: totalPages }).map((_, i) => (
              <button key={i} onClick={() => goTo(i, i > page ? 'right' : 'left')}
                className={`h-2 rounded-full transition-all duration-300 ${i === page ? 'w-8 bg-[#1A2B6B]' : 'w-2 bg-[#1A2B6B]/20 hover:bg-[#1A2B6B]/40'}`}
              />
            ))}
          </div>
          <div className="flex items-center gap-3">
            <span className="text-[#8896B3] text-sm hidden sm:block">
              {page * PER_PAGE + 1}–{Math.min((page + 1) * PER_PAGE, members.length)} of {members.length}
            </span>
            <button onClick={() => goTo(page - 1, 'left')}
              className="w-10 h-10 rounded-full flex items-center justify-center border border-[#1A2B6B]/15 text-[#1A2B6B]/50 hover:text-[#1A2B6B] hover:border-[#1A2B6B]/40 hover:bg-white transition-all duration-200">
              <ChevronLeft size={18} />
            </button>
            <button onClick={() => goTo(page + 1, 'right')}
              className="w-10 h-10 rounded-full flex items-center justify-center bg-[#1A2B6B] text-white hover:bg-[#1B8A4E] transition-all duration-200 shadow-lg shadow-[#1A2B6B]/20">
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

      </div>
    </section>
  )
}