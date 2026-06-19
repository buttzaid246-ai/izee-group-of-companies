import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Star } from 'lucide-react'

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

export default function ReviewsHero() {
  const { ref, inView } = useInView()

  return (
    <section ref={ref} className="relative bg-white overflow-hidden pt-20 pb-16 lg:pt-24 lg:pb-20">
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="w-[600px] h-[600px] rounded-full border border-navy/5" />
        <div className="absolute w-[420px] h-[420px] rounded-full border border-izgreen/10" />
        <div className="absolute w-[260px] h-[260px] rounded-full border border-izblue/10" />
      </div>

      <div className="relative max-w-3xl mx-auto px-6 text-center">
        <div
          className={`flex items-center justify-center gap-2 text-sm text-steel mb-6 transition-all duration-700 ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-3'
          }`}
        >
          <Link to="/" className="hover:text-navy transition-colors">Home</Link>
          <span>/</span>
          <span className="text-navy font-medium">Reviews</span>
        </div>

        <div
          className={`flex justify-center gap-1 mb-5 transition-all duration-700 delay-100 ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <Star size={20} className="text-izgreen fill-izgreen" />
          <Star size={20} className="text-izgreen fill-izgreen" />
          <Star size={20} className="text-izgreen fill-izgreen" />
          <Star size={20} className="text-izgreen fill-izgreen" />
          <Star size={20} className="text-izgreen fill-izgreen" />
        </div>

        <h1
          className={`font-display font-bold text-4xl md:text-6xl text-navy mb-4 transition-all duration-700 delay-150 ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          Client Reviews
        </h1>

        <p
          className={`text-steel text-lg max-w-xl mx-auto transition-all duration-700 delay-300 ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          Real feedback from real clients. Here's what people say about working with IZee Group.
        </p>
      </div>
    </section>
  )
}