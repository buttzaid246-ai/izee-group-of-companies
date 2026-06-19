import { useEffect, useRef, useState } from 'react'
import { Globe, X, ArrowUpRight } from 'lucide-react'

// Local SVG icons — lucide-react has removed brand icons like Facebook and
// LinkedIn in some versions (trademark requests), so these are kept local.
function FacebookIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5 3.66 9.15 8.44 9.94v-7.03H7.9v-2.91h2.54V9.84c0-2.51 1.49-3.9 3.78-3.9 1.1 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.78-1.63 1.57v1.89h2.78l-.44 2.91h-2.34V22c4.78-.79 8.44-4.94 8.44-9.94Z" />
    </svg>
  )
}

function LinkedinIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.38-1.85 3.61 0 4.27 2.38 4.27 5.47v6.27ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45Z" />
    </svg>
  )
}

// Placeholder data — replace name, role, description, and links with real
// details. Drop actual photos into public/team/ and update the image paths
// below (e.g. '/team/owner-1.jpg').
const owners = [
  {
    name: 'Owner Name 1',
    role: 'Co-Founder & CEO',
    image: '/team/owner-1.jpg',
    description:
      'Placeholder bio — replace with a short, real description covering background, what they lead at IZee Group, and relevant experience.',
    facebook: '#',
    linkedin: '#',
    website: '#',
  },
  {
    name: 'Owner Name 2',
    role: 'Co-Founder & CTO',
    image: '/team/owner-2.jpg',
    description:
      'Placeholder bio — replace with a short, real description covering background, what they lead at IZee Group, and relevant experience.',
    facebook: '#',
    linkedin: '#',
    website: '#',
  },
  {
    name: 'Owner Name 3',
    role: 'Co-Founder & COO',
    image: '/team/owner-3.jpg',
    description:
      'Placeholder bio — replace with a short, real description covering background, what they lead at IZee Group, and relevant experience.',
    facebook: '#',
    linkedin: '#',
    website: '#',
  },
  {
    name: 'Owner Name 4',
    role: 'Co-Founder & CMO',
    image: '/team/owner-4.jpg',
    description:
      'Placeholder bio — replace with a short, real description covering background, what they lead at IZee Group, and relevant experience.',
    facebook: '#',
    linkedin: '#',
    website: '#',
  },
]

function getInitials(name: string) {
  return name
    .split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
}

function OwnerAvatar({
  owner,
  className,
}: {
  owner: { name: string; image: string }
  className: string
}) {
  const [errored, setErrored] = useState(false)

  if (errored) {
    return (
      <div
        className={`flex items-center justify-center text-white font-bold bg-gradient-to-br from-[#1565C0] to-[#1B8A4E] ${className}`}
        style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
      >
        {getInitials(owner.name)}
      </div>
    )
  }

  return (
    <img
      src={owner.image}
      alt={owner.name}
      onError={() => setErrored(true)}
      className={`object-cover ${className}`}
    />
  )
}

function useInView(threshold = 0.1) {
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

export default function TeamLeadership() {
  const heading = useInView()
  const grid = useInView(0.05)
  const [selected, setSelected] = useState<number | null>(null)
  const [modalIn, setModalIn] = useState(false)

  useEffect(() => {
    if (selected !== null) {
      setModalIn(false)
      const t = setTimeout(() => setModalIn(true), 10)
      return () => clearTimeout(t)
    }
  }, [selected])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    document.body.style.overflow = selected !== null ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [selected])

  const active = selected !== null ? owners[selected] : null

  return (
    <section className="relative bg-[#1A2B6B] py-24 overflow-hidden">

      {/* Background blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#1565C0]/25 blur-3xl" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-[#1B8A4E]/15 blur-3xl" />
      </div>

      {/* Dot grid */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6">

        {/* Heading */}
        <div
          ref={heading.ref}
          className={`text-center mb-14 transition-all duration-700 ${
            heading.visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/15 bg-white/8 mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#1B8A4E]" />
            <span
              className="text-white/70 text-sm font-medium"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Leadership
            </span>
          </div>
          <h2
            className="text-4xl md:text-5xl font-bold text-white leading-tight mb-4"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            Meet The{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6AB39D] to-[#1565C0]">
              Founders
            </span>
          </h2>
          <p
            className="text-white/50 text-base max-w-xl mx-auto"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Tap a profile to read their full bio and connect with them directly.
          </p>
        </div>

        {/* Grid */}
        <div ref={grid.ref} className="grid grid-cols-2 md:grid-cols-4 gap-7 md:gap-9">
          {owners.map((owner, i) => (
            <button
              key={owner.name}
              onClick={() => setSelected(i)}
              className={`group relative text-center rounded-3xl border border-white/10 bg-white/5 hover:bg-white/10 hover:border-[#6AB39D]/40 p-6 md:p-8 transition-all duration-500 ${
                grid.visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${i * 120}ms` }}
            >
              {/* Avatar */}
              <OwnerAvatar
                owner={owner}
                className="w-20 h-20 md:w-24 md:h-24 rounded-full mb-5 mx-auto group-hover:scale-105 transition-transform duration-300"
              />

              <h3
                className="text-white font-semibold text-lg mb-1"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                {owner.name}
              </h3>
              <p
                className="text-[#6AB39D] text-sm font-medium mb-4"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                {owner.role}
              </p>

              <div
                className="flex items-center justify-center gap-1.5 text-white/40 group-hover:text-white/70 text-sm transition-colors"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                View profile
                <ArrowUpRight
                  size={14}
                  className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                />
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Modal */}
      {active && (
        <div
          className={`fixed inset-0 z-50 flex items-center justify-center px-6 transition-opacity duration-300 ${
            modalIn ? 'opacity-100' : 'opacity-0'
          }`}
          style={{ backgroundColor: 'rgba(10,15,30,0.7)', backdropFilter: 'blur(6px)' }}
          onClick={() => setSelected(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`relative w-full max-w-md rounded-3xl border border-white/10 bg-[#101a3f] p-8 transition-all duration-300 ${
              modalIn ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
            }`}
          >
            {/* Close */}
            <button
              onClick={() => setSelected(null)}
              className="absolute top-5 right-5 w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center text-white/60 hover:text-white transition-colors"
            >
              <X size={16} />
            </button>

            {/* Avatar */}
            <OwnerAvatar owner={active} className="w-20 h-20 rounded-2xl mb-5" />

            <h3
              className="text-white font-bold text-xl mb-1"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              {active.name}
            </h3>
            <p
              className="text-[#6AB39D] text-sm font-medium mb-5"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              {active.role}
            </p>

            <p
              className="text-white/60 text-sm leading-relaxed mb-6"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              {active.description}
            </p>

            {/* Socials */}
            <div className="flex items-center gap-3">
              <a
                href={active.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-white/10 hover:bg-[#1565C0] flex items-center justify-center text-white/60 hover:text-white transition-colors"
              >
                <FacebookIcon size={16} />
              </a>
              <a
                href={active.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-white/10 hover:bg-[#1565C0] flex items-center justify-center text-white/60 hover:text-white transition-colors"
              >
                <LinkedinIcon size={16} />
              </a>
              <a
                href={active.website}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-white/10 hover:bg-[#1B8A4E] flex items-center justify-center text-white/60 hover:text-white transition-colors"
              >
                <Globe size={16} />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}