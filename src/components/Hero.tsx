import { ArrowRight, Sparkles, Globe, GraduationCap, MapPin, Bot, Code2 } from 'lucide-react'

const stats = [
  { value: '50+', label: 'Projects Delivered' },
  { value: '30+', label: 'Happy Clients' },
  { value: '3+',  label: 'Years Experience' },
  { value: '98%', label: 'Client Satisfaction' },
]

const pills = [
  { icon: Code2,         label: 'Software Development' },
  { icon: Bot,           label: 'AI Agents' },
  { icon: Sparkles,      label: 'AI Solutions' },
  { icon: GraduationCap, label: 'Skills Training' },
]

export default function Hero() {
  return (
    <section className="relative bg-[#F5F7FF] overflow-hidden pt-4 pb-16 lg:pb-20">

      {/* Animated underline keyframes: alternates green then blue each cycle */}
      <style>{`
        @keyframes drawGreen {
          0%    { stroke-dashoffset: 100; }
          12.5% { stroke-dashoffset: 0; }
          25%   { stroke-dashoffset: 0; }
          37.5% { stroke-dashoffset: 100; }
          100%  { stroke-dashoffset: 100; }
        }
        @keyframes drawBlue {
          0%    { stroke-dashoffset: 100; }
          50%   { stroke-dashoffset: 100; }
          62.5% { stroke-dashoffset: 0; }
          75%   { stroke-dashoffset: 0; }
          87.5% { stroke-dashoffset: 100; }
          100%  { stroke-dashoffset: 100; }
        }
        .underline-green {
          stroke-dasharray: 100;
          animation: drawGreen 12s ease-in-out infinite;
        }
        .underline-blue {
          stroke-dasharray: 100;
          animation: drawBlue 12s ease-in-out infinite;
        }
      `}</style>

      {/* Subtle background shapes */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-[#1A2B6B]/4 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-[#1B8A4E]/4 blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">

        {/* Top pill badges */}
        <div className="flex flex-wrap gap-2 mt-10 mb-8">
          {pills.map(({ icon: Icon, label }) => (
            <span
              key={label}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-white border border-[#1A2B6B]/12 text-[#1A2B6B] shadow-sm"
            >
              <Icon size={12} strokeWidth={2} className="text-[#1B8A4E]" />
              {label}
            </span>
          ))}
        </div>

        {/* Main content — two column on desktop */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* Left — text */}
          <div>
            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-[#0A0F1E] leading-[1.08] tracking-tight mb-6">
              Smart Digital{' '}
              <span className="text-[#1A2B6B]">Solutions</span>{' '}
              for a{' '}
              <span className="relative inline-block">
                <span className="text-[#1B8A4E]">Growing</span>
                <svg className="absolute -bottom-1 left-0 w-full" viewBox="0 0 200 8" fill="none" preserveAspectRatio="none">
                  <path
                    d="M0 6 Q50 1 100 5 Q150 9 200 4"
                    stroke="#1B8A4E"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    fill="none"
                    opacity="0.6"
                    pathLength="100"
                    className="underline-green"
                  />
                  <path
                    d="M0 6 Q50 1 100 5 Q150 9 200 4"
                    stroke="#1A2B6B"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    fill="none"
                    opacity="0.6"
                    pathLength="100"
                    className="underline-blue"
                  />
                </svg>
              </span>{' '}
              Business
            </h1>

            <p className="text-[#555] text-lg leading-relaxed mb-3 max-w-lg">
              IZee Group builds custom software, AI agents, and intelligent automation — full-stack development and AI solutions designed to help businesses run smarter and scale faster.
            </p>

            <p className="text-[#8896B3] text-sm leading-relaxed mb-8 max-w-lg">
              Headquartered in Pakistan, serving clients locally and internationally across multiple industries.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-3 mb-12">
              <a
                href="/services"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#1A2B6B] text-white text-sm font-semibold hover:bg-[#1B8A4E] transition-all duration-200 hover:shadow-lg hover:shadow-[#1A2B6B]/20 group"
              >
                Our Services
                <ArrowRight size={15} strokeWidth={2.5} className="transition-transform duration-200 group-hover:translate-x-0.5" />
              </a>
              <a
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-white text-[#1A2B6B] text-sm font-semibold border border-[#1A2B6B]/20 hover:border-[#1A2B6B]/40 hover:bg-[#F5F7FF] transition-all duration-200 group"
              >
                Contact Us
                <ArrowRight size={15} strokeWidth={2.5} className="transition-transform duration-200 group-hover:translate-x-0.5" />
              </a>
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center sm:text-left">
                  <div className="font-display text-2xl font-bold text-[#1A2B6B]">{stat.value}</div>
                  <div className="text-xs text-[#8896B3] mt-0.5 leading-tight">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — visual card stack */}
          <div className="hidden lg:flex flex-col gap-4 relative">

            {/* Main feature card */}
            <div className="bg-white rounded-2xl p-6 border border-[#1A2B6B]/8 shadow-xl shadow-[#1A2B6B]/8">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-[#1A2B6B] flex items-center justify-center">
                  <Sparkles size={18} className="text-white" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-[#0A0F1E]">AI & Automation</div>
                  <div className="text-xs text-[#8896B3]">Automate & scale your business</div>
                </div>
                <span className="ml-auto text-xs font-medium text-[#1B8A4E] bg-[#1B8A4E]/10 px-2.5 py-1 rounded-full">Active</span>
              </div>
              <div className="space-y-2">
                {['AI Agents', 'AI Chatbots', 'Process Automation', 'Data Insights'].map((item) => (
                  <div key={item} className="flex items-center gap-2.5 text-sm text-[#555]">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#1B8A4E] flex-shrink-0" />
                    {item}
                  </div>
                ))}
              </div>
            </div>

            {/* Row 2 */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-[#1A2B6B] rounded-2xl p-5 text-white">
                <Code2 size={22} className="mb-3 opacity-80" />
                <div className="text-sm font-semibold mb-1">Software Development</div>
                <div className="text-xs opacity-60 leading-snug">Custom web & mobile apps</div>
              </div>
              <div className="bg-white rounded-2xl p-5 border border-[#1A2B6B]/8 shadow-lg shadow-[#1A2B6B]/6">
                <Globe size={22} className="mb-3 text-[#1B8A4E]" />
                <div className="text-sm font-semibold text-[#0A0F1E] mb-1">Web & Apps</div>
                <div className="text-xs text-[#8896B3] leading-snug">Custom digital products</div>
              </div>
            </div>

            {/* Row 3 */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white rounded-2xl p-5 border border-[#1A2B6B]/8 shadow-lg shadow-[#1A2B6B]/6">
                <Bot size={22} className="mb-3 text-[#1B8A4E]" />
                <div className="text-sm font-semibold text-[#0A0F1E] mb-1">AI Agents</div>
                <div className="text-xs text-[#8896B3] leading-snug">Custom-built AI workers</div>
              </div>
              <div className="bg-[#1A2B6B] rounded-2xl p-5 text-white">
                <GraduationCap size={22} className="mb-3 opacity-80" />
                <div className="text-sm font-semibold mb-1">Skills Training</div>
                <div className="text-xs opacity-60 leading-snug">Digital & AI bootcamps</div>
              </div>
            </div>

            {/* Floating badge */}
            <div className="absolute -top-4 -right-4 inline-flex items-center gap-1.5 bg-white text-[#1A2B6B] text-xs font-semibold px-3 py-1.5 rounded-full shadow-lg border border-[#1A2B6B]/10">
              <MapPin size={13} strokeWidth={2.5} className="text-[#1B8A4E]" />
              Based in Pakistan
            </div>

          </div>
        </div>
      </div>

      {/* Bottom wave divider */}
      <div className="absolute bottom-0 left-0 right-0 pointer-events-none">
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path d="M0 60 L0 30 Q360 0 720 30 Q1080 60 1440 20 L1440 60 Z" fill="white" opacity="0.6"/>
        </svg>
      </div>

    </section>
  )
}