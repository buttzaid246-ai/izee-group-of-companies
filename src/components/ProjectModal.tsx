import { useEffect } from 'react'
import { X, User, Tag } from 'lucide-react'
import type { ProjectItem } from './ProjectCategory'

interface ProjectModalProps {
  project: ProjectItem | null
  categoryLabel: string
  onClose: () => void
}

export default function ProjectModal({ project, categoryLabel, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (project) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [project])

  if (!project) return null

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-[#0A0F1E]/80 backdrop-blur-sm" />

      <div
        className="relative bg-white rounded-2xl max-w-2xl w-full max-h-[88vh] overflow-y-auto shadow-2xl animate-[modalIn_0.3s_ease]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-white/90 backdrop-blur flex items-center justify-center text-navy hover:bg-izgreen hover:text-white transition-colors shadow-md"
        >
          <X size={18} />
        </button>

        <div className="h-56 md:h-64 bg-mint flex items-center justify-center overflow-hidden">
          {project.image ? (
            <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
          ) : (
            <span className="text-navy/20 font-display font-bold text-3xl">{project.title}</span>
          )}
        </div>

        <div className="p-6 md:p-8">
          <span className="inline-block px-3 py-1 rounded-full bg-izgreen/10 text-izgreen text-xs font-semibold mb-4">
            {categoryLabel}
          </span>

          <h3 className="font-display font-bold text-2xl md:text-3xl text-navy mb-4">
            {project.title}
          </h3>

          {project.clientName ? (
            <div className="flex items-center gap-2 text-steel text-sm mb-5">
              <User size={16} className="text-izgreen" />
              <span>
                Client: <span className="text-navy font-medium">{project.clientName}</span>
              </span>
            </div>
          ) : null}

          <p className="text-steel leading-relaxed mb-6">{project.description}</p>

          <div className="flex items-center gap-2 mb-2">
            <Tag size={14} className="text-izgreen" />
            <span className="text-sm font-semibold text-navy">Technologies</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {project.tags.map((t, idx) => (
              <span key={idx} className="text-xs px-3 py-1.5 rounded-full bg-navy/5 text-navy/70">
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes modalIn {
          from { opacity: 0; transform: scale(0.95) translateY(10px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }
      `}</style>
    </div>
  )
}