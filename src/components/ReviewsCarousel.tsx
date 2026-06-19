import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Quote, Star, User } from 'lucide-react'

interface ReviewItem {
  name: string
  company: string
  rating: number
  text: string
}

const reviews: ReviewItem[] = [
  { name: 'Ahmed Raza', company: 'Retail Chain Owner', rating: 5, text: 'They built our entire inventory system from scratch and it just works. Fast, reliable, and the team actually listens to what you need.' },
  { name: 'Sara Khan', company: 'Fintech Startup Founder', rating: 5, text: 'Professional from day one. Clear communication, on-time delivery, and the AI integration they built saved us hours of manual work every week.' },
  { name: 'Bilal Hussain', company: 'E-commerce Director', rating: 4, text: 'Great experience overall. The website redesign boosted our conversions noticeably. Would definitely work with them again.' },
  { name: 'Hira Malik', company: 'Restaurant Chain Manager', rating: 5, text: 'Their branding work completely transformed how customers see us. Highly recommend the design team.' },
]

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

function StarRow({ rating }: { rating: number }) {
  const c1 = rating >= 1 ? 'text-izgreen fill-izgreen' : 'text-white/20'
  const c2 = rating >= 2 ? 'text-izgreen fill-izgreen' : 'text-white/20'
  const c3 = rating >= 3 ? 'text-izgreen fill-izgreen' : 'text-white/20'
  const c4 = rating >= 4 ? 'text-izgreen fill-izgreen' : 'text-white/20'
  const c5 = rating >= 5 ? 'text-izgreen fill-izgreen' : 'text-white/20'
  return (
    <div className="flex gap-0.5 mb-3">
      <Star size={14} className={c1} />
      <Star size={14} className={c2} />
      <Star size={14} className={c3} />
      <Star size={14} className={c4} />
      <Star size={14} className={c5} />
    </div>
  )
}

export default function ReviewsCarousel() {
  const { ref, inView } = useInView()
  const [index, setIndex] = useState(0)
  const total = reviews.length
  const current = reviews[index]

  const goNext = () => setIndex((index + 1) % total)
  const goPrev = () => setIndex((index - 1 + total) % total)

  const cardClass = inView
    ? 'relative rounded-2xl bg-white/[0.06] border border-white/15 p-8 md:p-10 animate-[slideFade_0.45s_ease] transition-all duration-700 opacity-100 translate-y-0'
    : 'relative rounded-2xl bg-white/[0.06] border border-white/15 p-8 md:p-10 animate-[slideFade_0.45s_ease] transition-all duration-700 opacity-0 translate-y-8'

  const headerClass = inView
    ? 'flex items-center justify-between mb-8 transition-all duration-700 opacity-100 translate-y-0'
    : 'flex items-center justify-between mb-8 transition-all duration-700 opacity-0 translate-y-6'

  const prevBtnClass = 'w-10 h-10 rounded-full flex items-center justify-center border border-white/20 text-white hover:border-izgreen hover:text-izgreen transition-colors'
  const nextBtnClass = 'w-10 h-10 rounded-full flex items-center justify-center bg-izgreen text-white hover:bg-izgreen/85 transition-colors'

  return (
    <section ref={ref} className="relative bg-navy py-20 lg:py-24 overflow-hidden">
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

      <div className="relative max-w-3xl mx-auto px-6">
        <div className={headerClass}>
          <h2 className="font-display font-bold text-2xl md:text-3xl text-white">
            What Clients Say
          </h2>
          <div className="flex items-center gap-2">
            <button onClick={goPrev} className={prevBtnClass}>
              <ChevronLeft size={18} />
            </button>
            <button onClick={goNext} className={nextBtnClass}>
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        <div key={index} className={cardClass}>
          <Quote size={32} className="text-izgreen/40 mb-4" />
          <StarRow rating={current.rating} />
          <p className="text-white/85 text-lg leading-relaxed mb-6">{current.text}</p>
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-full bg-white/10 flex items-center justify-center">
              <User size={20} className="text-white/60" />
            </div>
            <div>
              <p className="text-white font-semibold">{current.name}</p>
              <p className="text-white/50 text-sm">{current.company}</p>
            </div>
          </div>
        </div>

        <div className="flex justify-center gap-2 mt-6">
          <button
            onClick={() => setIndex(0)}
            className={index === 0 ? 'h-1.5 rounded-full transition-all w-6 bg-izgreen' : 'h-1.5 rounded-full transition-all w-1.5 bg-white/20'}
          />
          <button
            onClick={() => setIndex(1)}
            className={index === 1 ? 'h-1.5 rounded-full transition-all w-6 bg-izgreen' : 'h-1.5 rounded-full transition-all w-1.5 bg-white/20'}
          />
          <button
            onClick={() => setIndex(2)}
            className={index === 2 ? 'h-1.5 rounded-full transition-all w-6 bg-izgreen' : 'h-1.5 rounded-full transition-all w-1.5 bg-white/20'}
          />
          <button
            onClick={() => setIndex(3)}
            className={index === 3 ? 'h-1.5 rounded-full transition-all w-6 bg-izgreen' : 'h-1.5 rounded-full transition-all w-1.5 bg-white/20'}
          />
        </div>
      </div>

      <style>{`
        @keyframes slideFade {
          from { opacity: 0; transform: translateX(16px); }
          to { opacity: 1; transform: translateX(0); }
        }
      `}</style>
    </section>
  )
}