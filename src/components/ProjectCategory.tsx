import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, ArrowUpRight, Eye } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import ProjectModal from './ProjectModal'

export interface ProjectItem {
  title: string
  description: string
  tags: string[]
  image?: string
  clientName?: string
}

interface ProjectCategoryProps {
  id: string
  icon: LucideIcon
  label: string
  dark?: boolean
  projects: ProjectItem[]
}

function useInView(threshold = 0.15) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setInView(true)
          obs.disconnect()
        }
      },
      { threshold }
    )

    obs.observe(el)
    return () => obs.disconnect()
  }, [threshold])

  return { ref, inView }
}

export default function ProjectCategory({ id, icon: Icon, label, dark = false, projects }: ProjectCategoryProps) {
  const { ref, inView } = useInView()
  const [index, setIndex] = useState(0)
  const [selected, setSelected] = useState<ProjectItem | null>(null)

  const total = projects.length
  const current = projects[index]

  const goNext = () => setIndex((index + 1) % total)
  const goPrev = () => setIndex((index - 1 + total) % total)

  const bg = dark ? 'bg-navy' : 'bg-offwhite'
  const textMain = dark ? 'text-white' : 'text-navy'
  const textSub = dark ? 'text-white/60' : 'text-steel'
  const cardBg = dark ? 'bg-white/[0.06] border-white/15' : 'bg-white border-navy/5'
  const arrowBorder = dark ? 'border-white/20 text-white' : 'border-navy/15 text-navy'

  return (
    <section id={id} ref={ref} className={'relative ' + bg + ' py-20 lg:py-24 overflow-hidden'}>
      {dark ? (
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-izblue/20 blur-3xl" />
          <div className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-izgreen/10 blur-3xl" />
          <div
            className="absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)',
              backgroundSize: '28px 28px',
            }}
          />
        </div>
      ) : null}

      <div className="relative max-w-5xl mx-auto px-6">
        {/* Header */}
        <div
          className={`flex items-center justify-between flex-wrap gap-4 mb-10 transition-all duration-700 ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <div className="flex items-center gap-3">
            <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${dark ? 'bg-white/10' : 'bg-navy/5'}`}>
              <Icon size={20} className="text-izgreen" />
            </div>
            <h2 className={`font-display font-bold text-2xl md:text-3xl ${textMain}`}>{label}</h2>
          </div>

          <div className="flex items-center gap-2">
            <span className={`text-sm font-medium mr-2 ${textSub}`}>
              {index + 1} / {total}
            </span>
            <button
              onClick={goPrev}
              className={`w-10 h-10 rounded-full flex items-center justify-center border ${arrowBorder} hover:border-izgreen hover:text-izgreen transition-colors`}
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={goNext}
              className="w-10 h-10 rounded-full flex items-center justify-center bg-izgreen text-white hover:bg-izgreen/85 transition-colors"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* Single sliding card */}
        <div
          key={index}
          onClick={() => setSelected(current)}
          className={`group cursor-pointer rounded-2xl border ${cardBg} overflow-hidden grid md:grid-cols-2 animate-[slideFade_0.45s_ease] transition-all duration-700 ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className={`h-56 md:h-full flex items-center justify-center overflow-hidden ${dark ? 'bg-white/[0.04]' : 'bg-mint'}`}>
            {current.image ? (
              <img
                src={current.image}
                alt={current.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            ) : (
              <Icon size={48} className="text-izgreen/40" />
            )}
          </div>

          <div className="p-6 md:p-8 flex flex-col justify-center">
            <h3 className={`font-display font-bold text-xl md:text-2xl mb-3 ${textMain} group-hover:text-izgreen transition-colors`}>
              {current.title}
            </h3>
            <p className={`text-sm leading-relaxed mb-5 ${textSub}`}>{current.description}</p>
            <div className="flex flex-wrap gap-2 mb-5">
              {current.tags.map((t, idx) => {
                const tagClass = dark ? 'bg-white/10 text-white/70' : 'bg-navy/5 text-navy/70'
                return (
                  <span key={idx} className={'text-xs px-2.5 py-1 rounded-full ' + tagClass}>
                    {t}
                  </span>
                )
              })}
            </div>
            <div className="flex items-center gap-1.5 text-sm font-semibold text-izgreen">
              <Eye size={15} />
              View Full Details
              <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </div>
          </div>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-6">
          <button
            onClick={() => setIndex(0)}
            className={`h-1.5 rounded-full transition-all ${index === 0 ? 'w-6 bg-izgreen' : (dark ? 'w-1.5 bg-white/20' : 'w-1.5 bg-navy/15')}`}
          />
          <button
            onClick={() => setIndex(1)}
            className={`h-1.5 rounded-full transition-all ${index === 1 ? 'w-6 bg-izgreen' : (dark ? 'w-1.5 bg-white/20' : 'w-1.5 bg-navy/15')}`}
          />
          <button
            onClick={() => setIndex(2)}
            className={`h-1.5 rounded-full transition-all ${index === 2 ? 'w-6 bg-izgreen' : (dark ? 'w-1.5 bg-white/20' : 'w-1.5 bg-navy/15')}`}
          />
        </div>
      </div>

      <ProjectModal project={selected} categoryLabel={label} onClose={() => setSelected(null)} />

      <style>{`
        @keyframes slideFade {
          from { opacity: 0; transform: translateX(16px); }
          to { opacity: 1; transform: translateX(0); }
        }
      `}</style>
    </section>
  )
}