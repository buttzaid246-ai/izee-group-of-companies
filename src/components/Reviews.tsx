import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Quote, Star, User, ArrowRight } from 'lucide-react'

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

const reviews = [
  {
    name: 'Placeholder Client',
    company: 'Retail Chain Owner',
    rating: 5,
    text: 'They built our entire inventory system from scratch and it just works. Support has been responsive every time we needed a change.',
    image: '/assets/reviews/client-1.webp',
  },
  {
    name: 'Placeholder Client',
    company: 'E-commerce Founder',
    rating: 5,
    text: 'The AI support agent they set up handles most of our customer queries now. Response times dropped and our team can focus on harder issues.',
    image: '/assets/reviews/client-2.webp',
  },
  {
    name: 'Placeholder Client',
    company: 'Startup Founder',
    rating: 4,
    text: 'Solid branding work and a clean WordPress site, delivered on time. Communication was clear throughout the whole project.',
    image: '/assets/reviews/client-3.webp',
  },
  {
    name: 'Placeholder Client',
    company: 'Service Business Owner',
    rating: 5,
    text: 'Our booking app has made a real difference for how customers reach us. The mobile experience is smooth on both iOS and Android.',
    image: '/assets/reviews/client-4.webp',
  },
]

function ReviewAvatar({ image, name }: { image: string; name: string }) {
  const [imageError, setImageError] = useState(false)
  return (
    <div className="w-14 h-14 rounded-full overflow-hidden ring-2 ring-[#1A2B6B]/15 bg-[#EDF1FF] flex items-center justify-center flex-shrink-0">
      {imageError ? (
        <User size={22} className="text-[#1A2B6B]/40" />
      ) : (
        <img src={image} alt={name} onError={() => setImageError(true)} className="w-full h-full object-cover" />
      )}
    </div>
  )
}

export default function Reviews() {
  const [index, setIndex]         = useState(0)
  const [animating, setAnimating] = useState(false)
  const [direction, setDirection] = useState<'left' | 'right'>('right')
  const header = useInView(0.1)
  const body   = useInView(0.1)
  const cta    = useInView(0.1)

  const goTo = (i: number, dir: 'left' | 'right' = 'right') => {
    if (animating) return
    setDirection(dir)
    setAnimating(true)
    setTimeout(() => {
      setIndex(((i % reviews.length) + reviews.length) % reviews.length)
      setAnimating(false)
    }, 280)
  }

  const current = reviews[index]

  return (
    <section className="relative bg-[#F5F7FF] overflow-hidden py-16 lg:py-20">

      <div className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full bg-[#1A2B6B]/4 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] rounded-full bg-[#1B8A4E]/4 blur-3xl pointer-events-none" />
      <div className="absolute inset-0 pointer-events-none" style={{
        backgroundImage: `linear-gradient(rgba(26,43,107,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(26,43,107,0.03) 1px, transparent 1px)`,
        backgroundSize: '40px 40px',
      }} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div ref={header.ref} className="text-center mb-14" style={{
          opacity: header.inView ? 1 : 0,
          transform: header.inView ? 'translateY(0)' : 'translateY(24px)',
          transition: 'opacity 0.7s ease, transform 0.7s ease',
        }}>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-[#1A2B6B]/12 shadow-sm mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#1B8A4E] animate-pulse" />
            <span className="text-xs font-semibold tracking-widest text-[#1A2B6B] uppercase">Reviews</span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-[#0A0F1E] mb-4">
            What our <span className="text-[#1A2B6B]">clients</span> say
          </h2>
          <p className="text-[#555] text-lg max-w-xl mx-auto leading-relaxed">
            Real feedback from the people we've built software, AI, and design solutions for.
          </p>
        </div>

        {/* Desktop grid */}
        <div ref={body.ref} className="hidden lg:grid grid-cols-4 gap-5 mb-10">
          {reviews.map((r, i) => (
            <div
              key={i}
              onClick={() => setIndex(i)}
              style={{
                opacity: body.inView ? 1 : 0,
                transform: body.inView ? 'translateY(0)' : 'translateY(36px)',
                transition: `opacity 0.6s ease ${0.1 + i * 0.1}s, transform 0.6s ease ${0.1 + i * 0.1}s`,
              }}
              className={`group relative flex flex-col p-6 rounded-2xl border cursor-pointer overflow-hidden transition-all duration-300 ${
                i === index
                  ? 'bg-[#1A2B6B] border-[#1A2B6B] shadow-xl shadow-[#1A2B6B]/20 -translate-y-1'
                  : 'bg-white border-[#1A2B6B]/10 hover:border-[#1A2B6B]/25 hover:shadow-md hover:-translate-y-0.5'
              }`}
            >
              <div className={`absolute top-0 left-0 right-0 h-[2px] transition-all duration-300 ${i === index ? 'bg-[#4ADE80]' : 'bg-transparent group-hover:bg-[#1A2B6B]/20'}`} />
              <Quote size={22} className={`mb-3 transition-colors duration-300 ${i === index ? 'text-[#4ADE80]/40' : 'text-[#1A2B6B]/15'}`} strokeWidth={1.5} />
              <p className={`text-sm leading-relaxed mb-5 flex-1 transition-colors duration-300 ${i === index ? 'text-white/85' : 'text-[#555]'}`}>
                "{r.text}"
              </p>
              <div className="flex items-center gap-3">
                <ReviewAvatar image={r.image} name={r.name} />
                <div>
                  <p className={`text-sm font-semibold transition-colors duration-300 ${i === index ? 'text-white' : 'text-[#0A0F1E]'}`}>{r.name}</p>
                  <p className={`text-xs transition-colors duration-300 ${i === index ? 'text-[#4ADE80]' : 'text-[#8896B3]'}`}>{r.company}</p>
                </div>
              </div>
              <div className="flex items-center gap-0.5 mt-3">
                {Array.from({ length: 5 }).map((_, s) => (
                  <Star key={s} size={12} className={s < r.rating ? (i === index ? 'text-[#4ADE80] fill-[#4ADE80]' : 'text-[#1B8A4E] fill-[#1B8A4E]') : 'text-[#1A2B6B]/15 fill-[#1A2B6B]/15'} />
                ))}
              </div>
              <div className="absolute bottom-0 left-0 h-[2px] w-0 group-hover:w-full bg-[#1B8A4E] transition-all duration-500 rounded-b-2xl" />
            </div>
          ))}
        </div>

        {/* Mobile carousel */}
        <div className="lg:hidden max-w-xl mx-auto mb-10">
          <div className="relative overflow-hidden rounded-2xl">
            <div style={{
              opacity: animating ? 0 : 1,
              transform: animating ? `translateX(${direction === 'right' ? '-20px' : '20px'})` : 'translateX(0)',
              transition: 'opacity 0.28s ease, transform 0.28s ease',
            }} className="bg-white border border-[#1A2B6B]/10 rounded-2xl p-7 shadow-lg">
              <Quote size={32} className="text-[#1A2B6B]/10 mb-4" strokeWidth={1.5} />
              <p className="text-base text-[#0A0F1E] leading-relaxed mb-6 min-h-[80px]">"{current.text}"</p>
              <div className="flex items-center justify-between flex-wrap gap-3">
                <div className="flex items-center gap-3">
                  <ReviewAvatar image={current.image} name={current.name} />
                  <div>
                    <p className="font-semibold text-[#0A0F1E] text-sm">{current.name}</p>
                    <p className="text-xs text-[#8896B3]">{current.company}</p>
                  </div>
                </div>
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={14} className={i < current.rating ? 'text-[#1B8A4E] fill-[#1B8A4E]' : 'text-[#1A2B6B]/15 fill-[#1A2B6B]/15'} />
                  ))}
                </div>
              </div>
            </div>
          </div>
          <div className="flex items-center justify-center gap-4 mt-6">
            <button onClick={() => goTo(index - 1, 'left')} className="w-10 h-10 rounded-full flex items-center justify-center bg-white border border-[#1A2B6B]/10 text-[#1A2B6B] shadow-sm hover:bg-[#1A2B6B] hover:text-white transition-all duration-200">
              <ChevronLeft size={18} />
            </button>
            <div className="flex items-center gap-2">
              {reviews.map((_, i) => (
                <button key={i} onClick={() => goTo(i)} className={`h-2 rounded-full transition-all duration-300 ${i === index ? 'w-6 bg-[#1A2B6B]' : 'w-2 bg-[#1A2B6B]/20 hover:bg-[#1A2B6B]/40'}`} />
              ))}
            </div>
            <button onClick={() => goTo(index + 1, 'right')} className="w-10 h-10 rounded-full flex items-center justify-center bg-white border border-[#1A2B6B]/10 text-[#1A2B6B] shadow-sm hover:bg-[#1A2B6B] hover:text-white transition-all duration-200">
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* View All Reviews CTA */}
        <div ref={cta.ref} className="flex justify-center" style={{
          opacity: cta.inView ? 1 : 0,
          transform: cta.inView ? 'translateY(0)' : 'translateY(16px)',
          transition: 'opacity 0.6s ease 0.3s, transform 0.6s ease 0.3s',
        }}>
          <a
            href="/reviews"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#1A2B6B] text-white text-sm font-semibold hover:bg-[#1B8A4E] transition-all duration-200 hover:shadow-lg hover:shadow-[#1A2B6B]/20 group"
          >
            View All Reviews
            <ArrowRight size={15} strokeWidth={2.5} className="transition-transform duration-200 group-hover:translate-x-0.5" />
          </a>
        </div>

      </div>
    </section>
  )
}