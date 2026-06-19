import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, ArrowRight } from 'lucide-react'

const navLinks = [
  { label: 'About',    href: '/about' },
  { label: 'Our Team', href: '/team' },
  { label: 'Services', href: '/services' },
  { label: 'Projects', href: '/projects' },
  { label: 'Reviews',  href: '/reviews' },
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)
  const location = useLocation()
  const active = location.pathname

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 10)

      const scrollTop = window.scrollY
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0
      setScrollProgress(Math.min(100, Math.max(0, progress)))
    }
    onScroll()
    window.addEventListener('scroll', onScroll)
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  useEffect(() => {
    const onResize = () => { if (window.innerWidth >= 768) setMenuOpen(false) }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-white shadow-md shadow-black/8' : 'bg-white'
    }`}>

      <div className="h-[3px] w-full bg-gradient-to-r from-[#1A2B6B] via-[#1565C0] to-[#1B8A4E]" />

      <div className="h-[3px] w-full bg-[#1A2B6B]/10">
        <div
          className="h-full bg-gradient-to-r from-[#1B8A4E] to-[#1A2B6B] transition-[width] duration-150 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-[72px]">

          <Link to="/" className="flex-shrink-0 group">
            <img
              src="/assets/header-light-logo.webp"
              alt="IZee Group of Companies"
              className="h-11 md:h-14 w-auto object-contain transition-opacity duration-200 group-hover:opacity-80"
            />
          </Link>

          <nav className="hidden md:flex items-center">
            {navLinks.map((link, index) => {
              const isActive = active === link.href
              return (
                <div key={link.href} className="flex items-center">
                  <Link
                    to={link.href}
                    className={`relative px-4 py-2 text-lg font-medium transition-colors duration-200 group ${
                      isActive ? 'text-[#1A2B6B]' : 'text-[#555] hover:text-[#1A2B6B]'
                    }`}
                  >
                    {link.label}
                    <span className={`absolute bottom-0 left-4 right-4 h-[3px] rounded-full transition-transform duration-300 origin-left bg-[#1A2B6B] ${
                      isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`} />
                  </Link>
                  {index < navLinks.length - 1 && (
                    <span className="h-5 w-px bg-[#1A2B6B]/15 mx-2" />
                  )}
                </div>
              )
            })}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              to="/contact"
              className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold bg-[#1A2B6B] text-white hover:bg-[#1B8A4E] transition-all duration-200 hover:shadow-lg hover:shadow-[#1A2B6B]/20 group"
            >
              Contact Us
              <ArrowRight size={14} strokeWidth={2.5} className="transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
              className="md:hidden p-2 rounded-lg text-[#555] hover:text-[#1A2B6B] hover:bg-[#1A2B6B]/5 transition-all duration-200"
            >
              {menuOpen ? <X size={21} /> : <Menu size={21} />}
            </button>
          </div>

        </div>
      </div>

      <div className="h-[1px] w-full bg-[#1A2B6B]/10" />

      <div className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
        menuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
      }`}>
        <div className="bg-white px-4 pb-5 pt-3">
          <nav className="flex flex-col gap-1 mb-4">
            {navLinks.map((link) => {
              const isActive = active === link.href
              return (
                <Link
                  key={link.href}
                  to={link.href}
                  onClick={() => setMenuOpen(false)}
                  className={`flex items-center justify-between px-4 py-3 rounded-lg text-base font-medium transition-all duration-200 ${
                    isActive
                      ? 'text-[#1A2B6B] bg-[#1A2B6B]/6 border-l-2 border-[#1B8A4E]'
                      : 'text-[#555] hover:text-[#1A2B6B] hover:bg-[#1A2B6B]/5'
                  }`}
                >
                  {link.label}
                  <ArrowRight size={14} className="opacity-40" />
                </Link>
              )
            })}
          </nav>
          <Link
            to="/contact"
            onClick={() => setMenuOpen(false)}
            className="flex items-center justify-center gap-2 w-full py-3 rounded-lg bg-[#1A2B6B] hover:bg-[#1B8A4E] text-white text-sm font-semibold transition-all duration-200"
          >
            Contact Us
            <ArrowRight size={14} strokeWidth={2.5} />
          </Link>
        </div>
      </div>

    </header>
  )
}