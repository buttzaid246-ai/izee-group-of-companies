import { useEffect, useState } from 'react'
import { X, Link, Mail, User } from 'lucide-react'

export interface TeamMember {
  name: string
  role: string
  description: string
  image: string
  linkedin: string
  email: string
}

interface TeamMemberModalProps {
  member: TeamMember | null
  onClose: () => void
}

function ModalAvatar({ image, name }: { image: string; name: string }) {
  const [imageError, setImageError] = useState(false)

  return (
    <div className="w-24 h-24 rounded-full overflow-hidden ring-4 ring-white shadow-lg bg-[#EDF1FF] flex items-center justify-center">
      {imageError ? (
        <User size={36} className="text-[#1A2B6B]/40" />
      ) : (
        <img
          src={image}
          alt={name}
          onError={() => setImageError(true)}
          className="w-full h-full object-cover"
        />
      )}
    </div>
  )
}

export default function TeamMemberModal({ member, onClose }: TeamMemberModalProps) {

  // Close on Escape key + lock body scroll while open
  useEffect(() => {
    if (!member) return
    const onKeyDown = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKeyDown)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
    }
  }, [member, onClose])

  if (!member) return null

  const { name, role, description, image, linkedin, email } = member

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      onClick={onClose}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-[#0A0F1E]/70 backdrop-blur-sm animate-[fadeIn_0.2s_ease-out]" />

      {/* Modal card */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-md bg-white rounded-3xl overflow-hidden shadow-2xl shadow-black/30 animate-[scaleIn_0.25s_ease-out]"
      >
        {/* Close button */}
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full flex items-center justify-center bg-white/90 text-[#1A2B6B] hover:bg-[#1A2B6B] hover:text-white transition-all duration-200"
        >
          <X size={18} />
        </button>

        {/* Header banner with photo */}
        <div className="relative h-36 bg-gradient-to-br from-[#1A2B6B] to-[#1565C0]">
          <div className="absolute top-0 left-1/3 w-[300px] h-[300px] rounded-full bg-white/[0.06] blur-2xl pointer-events-none" />
          <div className="absolute -bottom-12 left-1/2 -translate-x-1/2">
            <ModalAvatar key={image} image={image} name={name} />
          </div>
        </div>

        {/* Content */}
        <div className="pt-16 pb-8 px-8 text-center">
          <h3 className="text-xl font-semibold text-[#15224F] mb-1">
            {name}
          </h3>
          <p className="text-sm text-[#1B8A4E] font-medium mb-5">
            {role}
          </p>
          <p className="text-sm text-[#555] leading-relaxed mb-6">
            {description}
          </p>

          <div className="flex items-center justify-center gap-3">
            <a
              href={linkedin}
              aria-label={`${name} on LinkedIn`}
              className="w-10 h-10 rounded-full flex items-center justify-center bg-[#1A2B6B]/[0.06] text-[#1A2B6B] hover:bg-[#1A2B6B] hover:text-white transition-all duration-200"
            >
              <Link size={17} />
            </a>
            <a
              href={email}
              aria-label={`Email ${name}`}
              className="w-10 h-10 rounded-full flex items-center justify-center bg-[#1A2B6B]/[0.06] text-[#1A2B6B] hover:bg-[#1A2B6B] hover:text-white transition-all duration-200"
            >
              <Mail size={17} />
            </a>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes scaleIn {
          from { opacity: 0; transform: scale(0.92) translateY(8px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }
      `}</style>
    </div>
  )
}