import { useEffect, useRef, useState } from 'react'
import { Link, Mail, User, ArrowRight } from 'lucide-react'
import TeamMemberModal, { type TeamMember } from './TeamMemberModal'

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

const team: TeamMember[] = [
  {
    name: 'Placeholder Name',
    role: 'Founder & CEO',
    description: 'Leads the overall vision and client strategy, with a background in software architecture and business growth.',
    image: '/assets/team/member-1.webp',
    linkedin: '#',
    email: '#',
  },
  {
    name: 'Placeholder Name',
    role: 'Lead AI Engineer',
    description: 'Designs and builds the AI agents and automation systems that power client workflows, end to end.',
    image: '/assets/team/member-2.webp',
    linkedin: '#',
    email: '#',
  },
  {
    name: 'Placeholder Name',
    role: 'Head of Design',
    description: 'Shapes the visual identity and user experience across every project, from branding to product UI.',
    image: '/assets/team/member-3.webp',
    linkedin: '#',
    email: '#',
  },
]

function TeamCard({
  member,
  onSelect,
  index,
  inView,
}: {
  member: TeamMember
  onSelect: () => void
  index: number
  inView: boolean
}) {
  const [imageError, setImageError] = useState(false)
  const { name, role, image, linkedin, email } = member

  return (
    <div
      onClick={onSelect}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? 'translateY(0) scale(1)' : 'translateY(50px) scale(0.96)',
        transition: `opacity 0.6s ease ${0.1 + index * 0.13}s, transform 0.6s ease ${0.1 + index * 0.13}s`,
      }}
      className="group relative flex flex-col items-center text-center p-8 rounded-2xl border border-white/10 bg-white/[0.05] overflow-hidden hover:border-white/25 hover:-translate-y-2 hover:shadow-2xl hover:shadow-black/30 transition-all duration-300 cursor-pointer"
    >
      {/* Hover glow background */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-b from-[#1B8A4E]/10 to-transparent rounded-2xl" />

      {/* Top accent line */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-[#4ADE80] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />

      {/* Avatar */}
      <div className="relative w-28 h-28 rounded-full overflow-hidden mb-5 ring-4 ring-white/10 group-hover:ring-[#4ADE80]/40 transition-all duration-300 bg-white/10 flex items-center justify-center">
        {imageError ? (
          <User size={42} className="text-white/40" />
        ) : (
          <img
            src={image}
            alt={name}
            onError={() => setImageError(true)}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        )}
        {/* Ring pulse on hover */}
        <div className="absolute inset-0 rounded-full ring-4 ring-[#4ADE80]/0 group-hover:ring-[#4ADE80]/20 group-hover:scale-110 transition-all duration-500" />
      </div>

      <h3 className="relative text-lg font-semibold text-white mb-1 group-hover:text-[#4ADE80] transition-colors duration-300">
        {name}
      </h3>

      <p className="relative text-sm text-[#4ADE80]/80 font-medium mb-6 group-hover:text-[#4ADE80] transition-colors duration-200">
        {role}
      </p>

      {/* Social icons */}
      <div className="relative flex items-center gap-3 mt-auto">
        <a
          href={linkedin}
          onClick={(e) => e.stopPropagation()}
          aria-label={`${name} on LinkedIn`}
          className="w-9 h-9 rounded-full flex items-center justify-center bg-white/10 text-white hover:bg-[#1B8A4E] hover:scale-110 transition-all duration-200"
        >
          <Link size={15} />
        </a>
        <a
          href={email}
          onClick={(e) => e.stopPropagation()}
          aria-label={`Email ${name}`}
          className="w-9 h-9 rounded-full flex items-center justify-center bg-white/10 text-white hover:bg-[#1B8A4E] hover:scale-110 transition-all duration-200"
        >
          <Mail size={15} />
        </a>
      </div>

      {/* Bottom border */}
      <div className="absolute bottom-0 left-0 h-[2px] w-0 group-hover:w-full bg-[#1B8A4E] transition-all duration-500 rounded-b-2xl" />
    </div>
  )
}

export default function Team() {
  const header = useInView(0.1)
  const cards  = useInView(0.05)
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null)

  return (
    <section className="relative bg-[#1A2B6B] overflow-hidden py-16 lg:py-20">

      <div className="absolute top-0 left-1/3 w-[500px] h-[500px] rounded-full bg-white/[0.03] blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-[#1B8A4E]/10 blur-3xl pointer-events-none" />
      <div
        className="absolute inset-0 pointer-events-none opacity-10"
        style={{
          backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.12) 1px, transparent 1px)',
          backgroundSize: '36px 36px',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div
          ref={header.ref}
          className="max-w-2xl mb-12"
          style={{
            opacity: header.inView ? 1 : 0,
            transform: header.inView ? 'translateY(0)' : 'translateY(28px)',
            transition: 'opacity 0.7s ease, transform 0.7s ease',
          }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/20 mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#4ADE80] animate-pulse" />
            <span className="text-xs font-semibold tracking-widest text-[#4ADE80] uppercase">Our Team</span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-white leading-tight mb-4">
            The people{' '}
            <span className="text-[#4ADE80]">building it</span>{' '}
            with you
          </h2>
          <p className="text-white/65 text-lg leading-relaxed">
            A focused team of engineers, designers, and strategists who care about getting the details right.
          </p>
        </div>

        {/* Cards */}
        <div ref={cards.ref} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {team.map((member, i) => (
            <TeamCard
              key={member.name}
              member={member}
              index={i}
              inView={cards.inView}
              onSelect={() => setSelectedMember(member)}
            />
          ))}
        </div>

        {/* CTA */}
        <div
          className="flex justify-center"
          style={{
            opacity: cards.inView ? 1 : 0,
            transition: 'opacity 0.6s ease 0.5s',
          }}
        >
          <a
            href="/team"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-semibold border-2 border-white/25 text-white hover:bg-white hover:text-[#1A2B6B] hover:border-white transition-all duration-200 group"
          >
            Meet the Full Team
            <ArrowRight size={14} strokeWidth={2.5} className="transition-transform duration-200 group-hover:translate-x-0.5" />
          </a>
        </div>

      </div>

      <TeamMemberModal member={selectedMember} onClose={() => setSelectedMember(null)} />
    </section>
  )
}