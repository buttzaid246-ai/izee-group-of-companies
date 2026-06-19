import { useEffect, useRef, useState } from 'react'
import { ChevronDown, HelpCircle } from 'lucide-react'

const faqs = [
  {
    q: 'Do you sell my personal data to third parties?',
    a: 'No. We never sell your personal information. We only share data with trusted service providers who help us run our business — like hosting and payment processors — and only under strict confidentiality agreements.',
  },
  {
    q: 'Can I request that my data be deleted?',
    a: "Yes. You can request access, correction, or deletion of your personal information at any time by contacting us. We'll process your request and confirm once it's complete.",
  },
  {
    q: 'How do you protect my information from breaches?',
    a: 'We use encryption, access controls, and regular security reviews to protect your data. While no system is 100% immune to risk, we take reasonable industry-standard precautions seriously.',
  },
  {
    q: 'Do you use cookies, and can I turn them off?',
    a: 'Yes, we use cookies to improve site performance and remember your preferences. You can disable cookies anytime through your browser settings, though some features may not work as expected.',
  },
  {
    q: 'Will I be notified if this policy changes?',
    a: "If we make significant changes to this Privacy Policy, we'll update the effective date on this page and may notify you via email or a notice on our website.",
  },
  {
    q: 'Who can I contact about my privacy concerns?',
    a: 'You can reach our team directly through the Contact page, and we will respond to your privacy-related questions or requests as quickly as possible.',
  },
]

export default function PrivacyFAQ() {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.15 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  const toggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index))
  }

  return (
    <section
      ref={ref}
      className="relative bg-white overflow-hidden py-24 md:py-28"
    >
      {/* Subtle background grid texture — consistent with other hero/light sections */}
      <div
        className="absolute inset-0 opacity-[0.025] pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(#1A2B6B 1px, transparent 1px), linear-gradient(90deg, #1A2B6B 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />

      <div className="relative max-w-3xl mx-auto px-6">
        {/* Heading */}
        <div
          className={`text-center mb-14 transition-all duration-700 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-[#1A2B6B]/8 mb-5">
            <HelpCircle size={22} className="text-[#1A2B6B]" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-[#0F1B4C] mb-3 tracking-tight">
            Common Privacy Questions
          </h2>
          <p className="text-[#64748B] text-base max-w-xl mx-auto">
            Quick answers to the questions we hear most about how your data is
            handled.
          </p>
        </div>

        {/* FAQ list */}
        <div className="flex flex-col gap-3">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index
            return (
              <div
                key={faq.q}
                className={`rounded-2xl border overflow-hidden transition-all duration-500 ${
                  isOpen
                    ? 'border-[#16A34A]/30 bg-[#F0FDF4]/40'
                    : 'border-[#1A2B6B]/10 bg-[#F8F9FD] hover:bg-[#F1F3FA]'
                } ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
                style={{ transitionDelay: visible ? `${index * 60}ms` : '0ms' }}
              >
                <button
                  onClick={() => toggle(index)}
                  className="w-full flex items-center gap-4 px-6 py-5 text-left"
                >
                  <span
                    className={`flex-1 text-[15px] md:text-base font-semibold transition-colors duration-300 ${
                      isOpen ? 'text-[#0F1B4C]' : 'text-[#1E293B]'
                    }`}
                  >
                    {faq.q}
                  </span>
                  <ChevronDown
                    size={19}
                    className={`flex-shrink-0 text-[#64748B] transition-transform duration-300 ${
                      isOpen ? 'rotate-180 text-[#16A34A]' : ''
                    }`}
                  />
                </button>

                <div
                  className="overflow-hidden transition-all duration-400 ease-in-out"
                  style={{ maxHeight: isOpen ? '240px' : '0px' }}
                >
                  <p className="px-6 pb-5 text-[#475569] text-sm md:text-[15px] leading-relaxed">
                    {faq.a}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}