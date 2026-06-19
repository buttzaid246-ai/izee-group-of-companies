import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Sparkles } from 'lucide-react'

function useInView(threshold = 0.2) {
  const ref = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setInView(true); obs.disconnect() } },
      { threshold }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [threshold])
  return { ref, inView }
}

export default function GetServiceCTA() {
  const { ref, inView } = useInView()

  return (
    <section ref={ref} className="relative bg-izgreen py-20 overflow-hidden">
      <div className="pointer-events-none absolute -top-16 -right-16 w-64 h-64 rounded-full bg-white/10" />
      <div className="pointer-events-none absolute -bottom-20 -left-10 w-72 h-72 rounded-full bg-white/5" />

      <div
        className={`relative max-w-3xl mx-auto px-6 text-center transition-all duration-700 ${
          inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
      >
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 text-white text-sm font-medium mb-5">
          <Sparkles size={14} />
          Liked what you saw?
        </div>
        <h2 className="font-display font-bold text-3xl md:text-4xl text-white mb-4">
          Let's build something like this for you
        </h2>
        <p className="text-white/85 mb-8">
          Every project starts with a conversation. Tell us what you need —
          we'll match it to the right service and get started.
        </p>
        <Link
          to="/services"
          className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg bg-white text-izgreen font-semibold hover:bg-dark hover:text-white transition-colors group"
        >
          Get a Service
          <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </section>
  )
}