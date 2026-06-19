import { useState } from 'react'
import { ChevronDown, Mail, ShieldCheck, Lock, Eye } from 'lucide-react'

const sections = [
  {
    title: 'Information We Collect',
    body: `We collect information you provide directly to us — such as your name, email address, phone number, and company details — when you fill out a contact form, request a quote, or sign up for our services. We also automatically collect certain technical information, including your IP address, browser type, device information, and pages visited, through cookies and similar tracking technologies.`,
  },
  {
    title: 'How We Use Your Information',
    body: `We use the information we collect to respond to your inquiries, deliver and improve our services, process payments, send service-related updates, and personalize your experience on our website. We may also use aggregated, non-identifying data for analytics and to understand how our website is used.`,
  },
  {
    title: 'Cookies & Tracking Technologies',
    body: `Our website uses cookies and similar technologies to remember your preferences, understand site traffic, and improve functionality. You can control or disable cookies through your browser settings, though some parts of the website may not function properly without them.`,
  },
  {
    title: 'How We Share Your Information',
    body: `We do not sell your personal information. We may share data with trusted third-party service providers who help us operate our business — such as hosting providers, payment processors, and email service providers — under confidentiality obligations. We may also disclose information if required by law or to protect our legal rights.`,
  },
  {
    title: 'Data Security',
    body: `We implement reasonable technical and organizational measures to protect your personal information from unauthorized access, alteration, disclosure, or destruction. While we strive to protect your data, no method of transmission over the internet or electronic storage is completely secure, and we cannot guarantee absolute security.`,
  },
  {
    title: 'Data Retention',
    body: `We retain personal information only for as long as necessary to fulfill the purposes outlined in this policy, comply with legal obligations, resolve disputes, and enforce our agreements. When data is no longer needed, we take steps to securely delete or anonymize it.`,
  },
  {
    title: 'Your Rights & Choices',
    body: `Depending on your location, you may have the right to access, correct, update, or request deletion of your personal information. You may also opt out of receiving marketing communications from us at any time by using the unsubscribe link in our emails or contacting us directly.`,
  },
  {
    title: "Children's Privacy",
    body: `Our services are not directed to individuals under the age of 18. We do not knowingly collect personal information from children. If we become aware that we have inadvertently collected such information, we will take steps to delete it promptly.`,
  },
  {
    title: 'Third-Party Links',
    body: `Our website may contain links to third-party websites or services that are not operated by us. We are not responsible for the privacy practices or content of those third parties, and we encourage you to review their privacy policies before providing any personal information.`,
  },
  {
    title: 'Changes to This Policy',
    body: `We may update this Privacy Policy from time to time to reflect changes in our practices or for legal and regulatory reasons. We will post the revised policy on this page with an updated effective date, and significant changes may be communicated through our website or via email.`,
  },
]

const principles = [
  { icon: ShieldCheck, label: 'We never sell your data' },
  { icon: Lock,        label: 'Encrypted & secured' },
  { icon: Eye,         label: 'Full transparency' },
]

export default function PrivacyContent() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const toggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index))
  }

  return (
    <section className="relative bg-[#1A2B6B] overflow-hidden py-24 md:py-32">
      {/* Background blobs — same treatment as TermsContent */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#1565C0]/25 blur-3xl" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-[#1B8A4E]/15 blur-3xl" />
      </div>

      {/* Dot grid texture */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      <div className="relative max-w-4xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-10">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/15 bg-white/8 mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#1B8A4E]" />
            <span className="text-xs font-semibold text-white/70 tracking-wide uppercase">
              Privacy Details
            </span>
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 tracking-tight">
            How We Handle Your Data
          </h2>
          <p className="text-white/50 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            Transparency matters to us. Click on any section below to read the
            full details of how we collect, use, and protect your information.
          </p>
        </div>

        {/* Quick principles row */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-14">
          {principles.map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.08]"
            >
              <Icon size={16} className="text-[#16A34A]" />
              <span className="text-sm text-[#c5cbe0] font-medium">{label}</span>
            </div>
          ))}
        </div>

        {/* Accordion */}
        <div className="flex flex-col gap-3">
          {sections.map((section, index) => {
            const isOpen = openIndex === index
            return (
              <div
                key={section.title}
                className={`rounded-2xl border overflow-hidden transition-all duration-500 ${
                  isOpen
                    ? 'border-[#6AB39D]/40 bg-white/10'
                    : 'border-white/10 bg-white/5 hover:bg-white/8'
                }`}
              >
                <button
                  onClick={() => toggle(index)}
                  className="w-full flex items-center gap-5 px-6 py-5 text-left"
                >
                  <span
                    className={`flex-shrink-0 w-9 h-9 rounded-xl flex items-center justify-center text-sm font-bold transition-all duration-300 ${
                      isOpen
                        ? 'bg-[#1B8A4E] text-white'
                        : 'bg-white/10 text-white/40'
                    }`}
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span
                    className={`flex-1 text-base md:text-lg font-semibold transition-colors duration-300 ${
                      isOpen ? 'text-white' : 'text-white/70'
                    }`}
                  >
                    {section.title}
                  </span>
                  <ChevronDown
                    size={20}
                    className={`flex-shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180 text-[#6AB39D]' : 'text-white/50'
                    }`}
                  />
                </button>

                <div
                  className="overflow-hidden transition-all duration-400 ease-in-out"
                  style={{
                    maxHeight: isOpen ? '400px' : '0px',
                  }}
                >
                  <p className="px-6 pb-6 pl-[4.25rem] text-white/60 text-[15px] leading-[1.75] max-w-2xl">
                    {section.body}
                  </p>
                </div>
              </div>
            )
          })}
        </div>

        {/* Contact link */}
        <div className="mt-14 pt-10 border-t border-white/[0.08] flex flex-col items-center justify-center gap-3 text-center">
          <span className="w-11 h-11 rounded-full bg-[#16A34A]/10 border border-[#16A34A]/20 flex items-center justify-center">
            <Mail size={18} className="text-[#16A34A]" />
          </span>
          <p className="text-[#9aa3c0] text-sm md:text-base">
            Questions about your data?{' '}
            <a
              href="/contact"
              className="text-[#16A34A] font-semibold hover:text-[#22C55E] transition-colors duration-200"
            >
              Contact us
            </a>{' '}
            and we'll be happy to help.
          </p>
        </div>
      </div>
    </section>
  )
}