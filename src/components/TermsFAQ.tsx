import { useEffect, useRef, useState } from 'react'
import { ChevronDown, HelpCircle } from 'lucide-react'

const faqs = [
  {
    question: 'Do I own the work IZee Group creates for me?',
    answer:
      'Yes — once full payment has been received, all deliverables (code, designs, content) transfer to you as the client. IZee Group only retains the right to display the work in its portfolio unless you request otherwise in writing.',
  },
  {
    question: 'What happens if I want to cancel a project midway?',
    answer:
      'Either party can terminate a project with written notice. You will be billed for all work completed up to the cancellation date. Any advance payments made are non-refundable unless IZee Group is at fault for the cancellation.',
  },
  {
    question: 'Is my business information kept confidential?',
    answer:
      'Absolutely. All client data, business information, and project details are treated as strictly confidential. We never share your information with third parties without your written consent, except where required by Pakistani law.',
  },
  {
    question: 'Which laws govern these terms?',
    answer:
      'These terms are governed by the laws of the Islamic Republic of Pakistan. Any disputes are subject to the jurisdiction of the courts of Lahore, Punjab. We always attempt good-faith resolution before any legal action.',
  },
  {
    question: 'Can IZee Group change these terms without notice?',
    answer:
      'We reserve the right to update these terms at any time. Changes are posted on our website with an updated effective date. Continued use of our services after changes are posted means you accept the revised terms.',
  },
  {
    question: 'What currency are your services priced in?',
    answer:
      'All services are quoted and invoiced in Pakistani Rupees (PKR) by default. For international clients, pricing in USD or other currencies can be arranged — please discuss this before signing a project agreement.',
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

export default function TermsFAQ() {
  const heading = useInView()
  const list = useInView(0.05)
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const toggle = (i: number) => setOpenIndex(openIndex === i ? null : i)

  return (
    <section className="relative bg-[#F5F7FF] py-24 overflow-hidden">

      {/* Blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-72 h-72 rounded-full bg-[#1B8A4E]/5 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-72 h-72 rounded-full bg-[#1565C0]/5 blur-3xl" />
      </div>

      <div className="relative z-10 max-w-3xl mx-auto px-6">

        {/* Heading */}
        <div
          ref={heading.ref}
          className={`text-center mb-12 transition-all duration-700 ${
            heading.visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1B8A4E]/10 border border-[#1B8A4E]/20 mb-5">
            <HelpCircle size={13} className="text-[#1B8A4E]" />
            <span
              className="text-[#1B8A4E] text-sm font-semibold tracking-wide uppercase"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              Common Questions
            </span>
          </div>
          <h2
            className="text-4xl md:text-5xl font-bold text-[#0A0F1E] leading-tight mb-4"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            Frequently Asked{' '}
            <span className="relative inline-block">
              Questions
              <span
                className={`absolute -bottom-1 left-0 h-[3px] rounded-full bg-gradient-to-r from-[#1B8A4E] to-[#1565C0] transition-all duration-1000 delay-300 ${
                  heading.visible ? 'w-full' : 'w-0'
                }`}
              />
            </span>
          </h2>
          <p
            className="text-[#4A5568] text-lg max-w-xl mx-auto"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Quick answers to the most common legal and policy questions about
            working with IZee Group.
          </p>
        </div>

        {/* FAQ List */}
        <div
          ref={list.ref}
          className="flex flex-col gap-3"
        >
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i
            return (
              <div
                key={faq.question}
                className={`rounded-2xl border overflow-hidden transition-all duration-500 ${
                  list.visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                } ${
                  isOpen
                    ? 'border-[#1B8A4E]/30 bg-white shadow-md shadow-[#1B8A4E]/5'
                    : 'border-gray-100 bg-white hover:border-gray-200 hover:shadow-sm'
                }`}
                style={{ transitionDelay: `${i * 60}ms` }}
              >
                {/* Question */}
                <button
                  onClick={() => toggle(i)}
                  className="w-full flex items-center justify-between px-6 py-5 text-left group"
                >
                  <span
                    className={`font-semibold text-base pr-4 transition-colors duration-300 ${
                      isOpen ? 'text-[#1A2B6B]' : 'text-[#0A0F1E] group-hover:text-[#1A2B6B]'
                    }`}
                    style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                  >
                    {faq.question}
                  </span>
                  <div
                    className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-300 ${
                      isOpen
                        ? 'bg-[#1B8A4E] rotate-180'
                        : 'bg-[#F5F7FF] rotate-0 group-hover:bg-[#1A2B6B]/8'
                    }`}
                  >
                    <ChevronDown
                      size={16}
                      className={isOpen ? 'text-white' : 'text-[#4A5568]'}
                    />
                  </div>
                </button>

                {/* Answer */}
                <div
                  className="overflow-hidden transition-all duration-400"
                  style={{ maxHeight: isOpen ? '300px' : '0px' }}
                >
                  <div className="px-6 pb-6">
                    <div className="w-full h-px bg-gray-100 mb-4" />
                    <p
                      className="text-[#4A5568] text-sm leading-relaxed"
                      style={{ fontFamily: "'Inter', sans-serif" }}
                    >
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Bottom CTA */}
        <div
          className={`mt-10 text-center transition-all duration-700 delay-500 ${
            list.visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <p
            className="text-[#4A5568] text-sm mb-4"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Still have questions about our terms or policies?
          </p>
          <a
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#1A2B6B] hover:bg-[#1565C0] text-white font-semibold text-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#1A2B6B]/20"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            Contact Us
          </a>
        </div>

      </div>
    </section>
  )
}