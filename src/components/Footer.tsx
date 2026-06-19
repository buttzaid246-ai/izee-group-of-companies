import { Mail, Phone, MapPin, ArrowUpRight } from 'lucide-react'

// Small self-contained SVG icons for social links — kept local instead of
// importing brand icons from lucide-react, since that package has removed
// icons like Facebook/Instagram in some versions (trademark requests),
// which breaks the whole app's build if imported.
const LinkedinIcon = (props: { size?: number; className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" width={props.size ?? 15} height={props.size ?? 15} className={props.className}>
    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-1.337-.025-3.057-1.865-3.057-1.865 0-2.135 1.45-2.135 2.947v5.714h-3v-11h2.881v1.501h.041c.401-.761 1.379-1.563 2.841-1.563 3.038 0 3.6 1.999 3.6 4.601v6.461z" />
  </svg>
)

const TwitterIcon = (props: { size?: number; className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" width={props.size ?? 15} height={props.size ?? 15} className={props.className}>
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
)

const FacebookIcon = (props: { size?: number; className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" width={props.size ?? 15} height={props.size ?? 15} className={props.className}>
    <path d="M22 12.06c0-5.52-4.48-10-10-10s-10 4.48-10 10c0 4.99 3.66 9.13 8.44 9.88v-6.99h-2.54v-2.89h2.54v-2.2c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56v1.87h2.78l-.44 2.89h-2.34v6.99c4.78-.75 8.44-4.89 8.44-9.88z" />
  </svg>
)

const InstagramIcon = (props: { size?: number; className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width={props.size ?? 15} height={props.size ?? 15} className={props.className}>
    <rect x="2" y="2" width="20" height="20" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
  </svg>
)

const linkColumns = [
  {
    heading: 'Company',
    links: [
      { label: 'About',    href: '/about' },
      { label: 'Our Team', href: '/team' },
      { label: 'Reviews',  href: '/reviews' },
    ],
  },
  {
    heading: 'Explore',
    links: [
      { label: 'Services', href: '/services' },
      { label: 'Projects', href: '/projects' },
      
    ],
  },
  {
    heading: 'Legal',
    links: [
      { label: 'Terms & Conditions', href: '/terms' },
      { label: 'Privacy Policy',     href: '/privacy' },
    ],
  },
]

const socialLinks = [
  { icon: LinkedinIcon,  href: '#', label: 'LinkedIn' },
  { icon: TwitterIcon,   href: '#', label: 'Twitter' },
  { icon: FacebookIcon,  href: '#', label: 'Facebook' },
  { icon: InstagramIcon, href: '#', label: 'Instagram' },
]

const contactDetails = [
  { icon: Mail,   value: 'hello@izeegroup.com',  href: 'mailto:hello@izeegroup.com' },
  { icon: Phone,  value: '+92 300 0000000',       href: 'tel:+923000000000' },
  { icon: MapPin, value: 'Lahore, Pakistan',      href: null },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative bg-[#0A0F1E] overflow-hidden font-['Inter',sans-serif]">

      {/* Top gradient accent — matches the navbar */}
      <div className="h-[3px] w-full bg-gradient-to-r from-[#1A2B6B] via-[#1565C0] to-[#1B8A4E]" />

      {/* Ambient glow accents */}
      <div className="absolute top-0 left-1/3 w-[500px] h-[500px] rounded-full bg-[#1565C0]/[0.06] blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-[#1B8A4E]/[0.05] blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 pt-14 pb-7">

        {/* Identity row: logo, one-line positioning, primary CTA */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 pb-10 border-b border-white/[0.08]">
          <div className="flex items-center gap-4">
            <a href="/" className="inline-block flex-shrink-0">
              <img
                src="/assets/header-dark-logo.webp"
                alt="IZee Group of Companies"
                className="h-9 w-auto object-contain"
              />
            </a>
            <span className="hidden sm:block w-px h-6 bg-white/[0.12]" />
            <span
              className="hidden sm:inline text-[#9aa3c0] text-[13.5px] tracking-[0.01em]"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 500 }}
            >
              Software, AI &amp; product engineering studio
            </span>
          </div>

          <a
            href="/services"
            className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-white bg-white/[0.06] hover:bg-[#1565C0]/15 border border-white/[0.12] hover:border-[#1565C0]/30 rounded-lg px-4 py-2.5 transition-all duration-200 group w-fit"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            Start a project
            <ArrowUpRight size={14} strokeWidth={2.5} className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        {/* Main grid — divided into quiet, distinct columns */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_1fr_1fr_1.05fr] lg:divide-x lg:divide-white/[0.07] gap-y-11 py-11">

          {/* Mission + social */}
          <div className="lg:pr-12">
            <h4
              className="text-white text-[15px] font-semibold mb-3 tracking-[-0.01em]"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              IZee Group of Companies
            </h4>
            <p className="text-[#9aa3c0] text-[13.5px] leading-[1.7] max-w-sm">
              We design and build the systems ambitious teams run on — intelligent
              agents, production-grade platforms, and brand experiences engineered
              to hold up at scale.
            </p>
            <div className="flex items-center gap-2.5 mt-7">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-lg bg-white/[0.05] border border-white/[0.10] flex items-center justify-center text-[#9aa3c0] hover:text-white hover:bg-[#1565C0]/20 hover:border-[#1565C0]/30 transition-all duration-200"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {linkColumns.map((col) => (
            <div key={col.heading} className="lg:px-12">
              <h3
                className="text-white text-[12px] font-semibold tracking-[0.09em] uppercase mb-5"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                {col.heading}
              </h3>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-[#9aa3c0] text-[13.5px] hover:text-white transition-colors duration-200"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact column */}
          <div className="lg:pl-12">
            <h3
              className="text-white text-[12px] font-semibold tracking-[0.09em] uppercase mb-5"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              Get In Touch
            </h3>
            <ul className="space-y-3.5">
              {contactDetails.map(({ icon: Icon, value, href }) => (
                <li key={value} className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-lg bg-white/[0.05] border border-white/[0.10] flex items-center justify-center text-[#9aa3c0] flex-shrink-0">
                    <Icon size={14} />
                  </span>
                  {href ? (
                    <a href={href} className="text-[#9aa3c0] text-[13.5px] hover:text-white transition-colors duration-200">
                      {value}
                    </a>
                  ) : (
                    <span className="text-[#9aa3c0] text-[13.5px]">{value}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="pt-7 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[#7e88ad] text-[12.5px]">
            © {year} IZee Group of Companies. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="/terms" className="text-[#7e88ad] text-[12.5px] hover:text-white transition-colors duration-200">
              Terms &amp; Conditions
            </a>
            <a href="/privacy" className="text-[#7e88ad] text-[12.5px] hover:text-white transition-colors duration-200">
              Privacy Policy
            </a>
          </div>
        </div>

      </div>
    </footer>
  )
}