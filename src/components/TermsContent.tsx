import { useEffect, useRef, useState } from 'react'
import { ChevronDown } from 'lucide-react'

const sections = [
  {
    title: 'Acceptance of Terms',
    content: `By accessing or using IZee Group of Companies' website and services, you confirm that you have read, understood, and agree to be bound by these Terms and Conditions. If you do not agree to these terms, please do not use our services. These terms apply to all visitors, users, and clients of IZee Group.`,
  },
  {
    title: 'Services Provided',
    content: `IZee Group of Companies provides digital services including but not limited to software development, web development, mobile application development, AI integration, digital marketing, and related consulting services. The scope of each service is defined in individual project agreements or service contracts signed between IZee Group and the client.`,
  },
  {
    title: 'Intellectual Property',
    content: `All content, designs, code, and materials created by IZee Group remain the intellectual property of IZee Group until full payment has been received by the client. Upon complete payment, ownership of deliverables transfers to the client as specified in the project agreement. IZee Group retains the right to showcase completed projects in its portfolio unless otherwise agreed in writing.`,
  },
  {
    title: 'Client Responsibilities',
    content: `Clients are responsible for providing accurate information, timely feedback, and necessary resources required for project completion. Delays caused by the client's failure to provide required materials or approvals may result in revised timelines and additional costs. Clients must ensure that any content or materials provided to IZee Group do not violate any third-party intellectual property rights.`,
  },
  {
    title: 'Payment Terms',
    content: `Payment terms are outlined in individual project agreements. Generally, projects require an advance payment before work begins. Remaining payments are due upon project milestones or completion as agreed. IZee Group reserves the right to pause or suspend work on any project where payments are overdue. All prices are quoted in Pakistani Rupees (PKR) unless otherwise specified.`,
  },
  {
    title: 'Confidentiality',
    content: `IZee Group treats all client information, business data, and project details as strictly confidential. We do not share, sell, or disclose any client information to third parties without prior written consent, except where required by law. Clients are also expected to keep any proprietary processes, pricing, or methodologies shared by IZee Group confidential.`,
  },
  {
    title: 'Limitation of Liability',
    content: `IZee Group's liability is limited to the amount paid by the client for the specific service in question. IZee Group is not liable for any indirect, incidental, or consequential damages arising from the use of our services. We do not guarantee specific business outcomes, revenue growth, or results from digital marketing or AI services.`,
  },
  {
    title: 'Termination',
    content: `Either party may terminate a project agreement with written notice. In case of termination, the client is liable to pay for all work completed up to the termination date. IZee Group reserves the right to terminate services immediately if the client violates these terms, engages in unethical conduct, or fails to make required payments.`,
  },
  {
    title: 'Changes to Terms',
    content: `IZee Group reserves the right to update or modify these Terms and Conditions at any time. Changes will be posted on our website with an updated effective date. Continued use of our services after changes are posted constitutes acceptance of the revised terms. We recommend reviewing these terms periodically.`,
  },
  {
    title: 'Governing Law',
    content: `These Terms and Conditions are governed by the laws of the Islamic Republic of Pakistan. Any disputes arising from these terms or our services shall be subject to the jurisdiction of the courts of Lahore, Punjab, Pakistan. Both parties agree to attempt resolution through good-faith negotiation before pursuing legal action.`,
  },
]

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

export default function TermsContent() {
  const heading = useInView()
  const content = useInView(0.05)
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const toggle = (i: number) => {
    setOpenIndex(openIndex === i ? null : i)
  }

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

      <div className="relative z-10 max-w-4xl mx-auto px-6">

        {/* Heading */}
        <div
          ref={heading.ref}
          className={`text-center mb-12 transition-all duration-700 ${
            heading.visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/15 bg-white/8 mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#1B8A4E]" />
            <span
              className="text-white/70 text-sm font-medium"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Please read carefully
            </span>
          </div>
          <h2
            className="text-4xl md:text-5xl font-bold text-white leading-tight mb-4"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            Our{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6AB39D] to-[#1565C0]">
              Agreement
            </span>{' '}
            with You
          </h2>
          <p
            className="text-white/50 text-base max-w-xl mx-auto"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Click on any section below to read the full details. These terms govern
            your use of IZee Group's services.
          </p>
        </div>

        {/* Accordion */}
        <div
          ref={content.ref}
          className="flex flex-col gap-3"
        >
          {sections.map((section, i) => {
            const isOpen = openIndex === i
            return (
              <div
                key={section.title}
                className={`rounded-2xl border overflow-hidden transition-all duration-500 ${
                  content.visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                } ${
                  isOpen
                    ? 'border-[#6AB39D]/40 bg-white/10'
                    : 'border-white/10 bg-white/5 hover:bg-white/8'
                }`}
                style={{ transitionDelay: `${i * 40}ms` }}
              >
                {/* Header */}
                <button
                  onClick={() => toggle(i)}
                  className="w-full flex items-center justify-between px-6 py-5 text-left group"
                >
                  <div className="flex items-center gap-4">
                    {/* Number */}
                    <span
                      className={`text-xs font-bold w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 transition-all duration-300 ${
                        isOpen
                          ? 'bg-[#1B8A4E] text-white'
                          : 'bg-white/10 text-white/40'
                      }`}
                      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                    >
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span
                      className={`font-semibold text-base transition-colors duration-300 ${
                        isOpen ? 'text-white' : 'text-white/70 group-hover:text-white'
                      }`}
                      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                    >
                      {section.title}
                    </span>
                  </div>

                  {/* Chevron */}
                  <div
                    className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 ml-4 transition-all duration-300 ${
                      isOpen ? 'bg-[#1B8A4E]/20 rotate-180' : 'bg-white/10 rotate-0'
                    }`}
                  >
                    <ChevronDown
                      size={16}
                      className={isOpen ? 'text-[#6AB39D]' : 'text-white/50'}
                    />
                  </div>
                </button>

                {/* Content */}
                <div
                  className="overflow-hidden transition-all duration-400"
                  style={{ maxHeight: isOpen ? '400px' : '0px' }}
                >
                  <div className="px-6 pb-6">
                    {/* Divider */}
                    <div className="w-full h-px bg-white/10 mb-5" />
                    <p
                      className="text-white/60 text-sm leading-relaxed"
                      style={{ fontFamily: "'Inter', sans-serif" }}
                    >
                      {section.content}
                    </p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Bottom note */}
        <div
          className={`mt-10 px-6 py-5 rounded-2xl border border-white/10 bg-white/5 text-center transition-all duration-700 delay-500 ${
            content.visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <p
            className="text-white/40 text-sm"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            For any questions regarding these terms, please{' '}
            <a
              href="/contact"
              className="text-[#6AB39D] hover:text-white transition-colors underline underline-offset-2"
            >
              contact us
            </a>
            . These terms were last updated in June 2025.
          </p>
        </div>

      </div>
    </section>
  )
}