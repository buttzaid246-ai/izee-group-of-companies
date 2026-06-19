import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Code2, Bot, Sparkles, GraduationCap, Smartphone,
  Monitor, Palette, LayoutTemplate, Server, ArrowRight,
} from 'lucide-react'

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

export default function ProjectsHero() {
  const { ref, inView } = useInView()

  const pillClass =
    'flex items-center gap-2 px-4 py-2 rounded-full border border-navy/10 bg-offwhite text-navy text-sm font-medium hover:border-izgreen hover:bg-izgreen/5 hover:-translate-y-0.5 transition-all'

  return (
    <section
      ref={ref}
      className="relative bg-white overflow-hidden pt-20 pb-16 lg:pt-24 lg:pb-20"
    >
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="w-[600px] h-[600px] rounded-full border border-navy/5" />
        <div className="absolute w-[420px] h-[420px] rounded-full border border-izgreen/10" />
        <div className="absolute w-[260px] h-[260px] rounded-full border border-izblue/10" />
      </div>

      <div className="relative max-w-5xl mx-auto px-6 text-center">
        <div
          className={`flex items-center justify-center gap-2 text-sm text-steel mb-6 transition-all duration-700 ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-3'
          }`}
        >
          <Link to="/" className="hover:text-navy transition-colors">
            Home
          </Link>
          <span>/</span>
          <span className="text-navy font-medium">Projects</span>
        </div>

        <h1
          className={`font-display font-bold text-4xl md:text-6xl text-navy mb-2 transition-all duration-700 delay-100 ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          Our Work
        </h1>

        <div className="flex justify-center mb-6">
          <svg width="180" height="14" viewBox="0 0 180 14" className="overflow-visible">
            <path
              d="M2 10 Q 45 2 90 8 T 178 6"
              stroke="#1B8A4E"
              strokeWidth="4"
              fill="none"
              strokeLinecap="round"
              strokeDasharray="220"
              strokeDashoffset={inView ? 0 : 220}
              style={{ transition: 'stroke-dashoffset 1.1s ease 0.4s' }}
            />
          </svg>
        </div>

        <p
          className={`text-steel text-lg max-w-2xl mx-auto mb-10 transition-all duration-700 delay-200 ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          A look at real projects we have delivered across software, AI, design,
          and digital strategy, built for businesses that wanted results, not just promises.
        </p>

        <div
          className={`flex flex-wrap justify-center gap-3 transition-all duration-700 delay-300 ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <a href="#software-development" className={pillClass}>
            <Code2 size={15} className="text-izgreen" />
            Software Development
          </a>
          <a href="#ai-agents" className={pillClass}>
            <Bot size={15} className="text-izgreen" />
            AI Agents
          </a>
          <a href="#ai-automation" className={pillClass}>
            <Sparkles size={15} className="text-izgreen" />
            AI Automation
          </a>
          <a href="#mobile-apps" className={pillClass}>
            <Smartphone size={15} className="text-izgreen" />
            Mobile Apps
          </a>
          <a href="#web-development" className={pillClass}>
            <Monitor size={15} className="text-izgreen" />
            Web Development
          </a>
          <a href="#ui-ux-design" className={pillClass}>
            <Palette size={15} className="text-izgreen" />
            UI/UX Design
          </a>
          <a href="#branding" className={pillClass}>
            <LayoutTemplate size={15} className="text-izgreen" />
            Branding
          </a>
          <a href="#cloud-devops" className={pillClass}>
            <Server size={15} className="text-izgreen" />
            Cloud and DevOps
          </a>
          <a href="#training" className={pillClass}>
            <GraduationCap size={15} className="text-izgreen" />
            Training
          </a>
        </div>

        <div
          className={`mt-10 transition-all duration-700 delay-500 ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <Link
            to="/services"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-navy text-white font-semibold hover:bg-izgreen transition-colors group"
          >
            See Our Services
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  )
}