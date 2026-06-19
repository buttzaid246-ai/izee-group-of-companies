import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, Home, FileX2, SearchX, Link2Off, Compass } from 'lucide-react'

export default function NotFound() {
  const [visible, setVisible] = useState(false)
  const [path, setPath] = useState('')

  useEffect(() => {
    setPath(window.location.pathname)
    setVisible(true)
  }, [])

  return (
    <section
      className="relative bg-white overflow-hidden flex items-center justify-center"
      style={{ minHeight: 'calc(100vh - 72px)', paddingTop: '64px', paddingBottom: '80px' }}
    >
      {/* Subtle background grid texture */}
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(#1A2B6B 1px, transparent 1px), linear-gradient(90deg, #1A2B6B 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />

      {/* Ambient color glows — strong enough to actually read on screen */}
      <div
        className="absolute pointer-events-none rounded-full"
        style={{
          top: '5%',
          left: '5%',
          width: '420px',
          height: '420px',
          background: 'radial-gradient(circle, rgba(21,101,192,0.16) 0%, transparent 70%)',
          filter: 'blur(10px)',
        }}
      />
      <div
        className="absolute pointer-events-none rounded-full"
        style={{
          bottom: '5%',
          right: '5%',
          width: '460px',
          height: '460px',
          background: 'radial-gradient(circle, rgba(22,163,74,0.16) 0%, transparent 70%)',
          filter: 'blur(10px)',
        }}
      />

      {/* Floating chips — desktop only, related to "lost / broken link" theme */}
      <div
        className="absolute hidden md:flex items-center justify-center rounded-2xl shadow-sm"
        style={{
          top: '16%',
          left: '11%',
          width: '56px',
          height: '56px',
          background: '#EFF6FF',
          border: '1px solid rgba(21,101,192,0.18)',
          animation: visible ? 'float1 7s ease-in-out infinite' : 'none',
          opacity: visible ? 1 : 0,
          transition: 'opacity 0.8s ease-out 0.3s',
        }}
      >
        <SearchX size={22} color="#1565C0" />
      </div>

      <div
        className="absolute hidden md:flex items-center justify-center rounded-xl shadow-sm"
        style={{
          bottom: '20%',
          left: '8%',
          width: '48px',
          height: '48px',
          background: '#F0FDF4',
          border: '1px solid rgba(22,163,74,0.2)',
          transform: 'rotate(-6deg)',
          animation: visible ? 'float2 8s ease-in-out infinite' : 'none',
          opacity: visible ? 1 : 0,
          transition: 'opacity 0.8s ease-out 0.45s',
        }}
      >
        <Link2Off size={20} color="#16A34A" />
      </div>

      <div
        className="absolute hidden md:flex items-center justify-center rounded-2xl shadow-sm"
        style={{
          top: '14%',
          right: '11%',
          width: '52px',
          height: '52px',
          background: '#EFF6FF',
          border: '1px solid rgba(21,101,192,0.18)',
          transform: 'rotate(6deg)',
          animation: visible ? 'float2 7.5s ease-in-out infinite' : 'none',
          opacity: visible ? 1 : 0,
          transition: 'opacity 0.8s ease-out 0.35s',
        }}
      >
        <Compass size={22} color="#1565C0" />
      </div>

      <div
        className="absolute hidden md:flex items-center justify-center rounded-xl shadow-sm"
        style={{
          bottom: '18%',
          right: '9%',
          width: '48px',
          height: '48px',
          background: '#F0FDF4',
          border: '1px solid rgba(22,163,74,0.2)',
          animation: visible ? 'float1 6.5s ease-in-out infinite' : 'none',
          opacity: visible ? 1 : 0,
          transition: 'opacity 0.8s ease-out 0.5s',
        }}
      >
        <FileX2 size={20} color="#16A34A" />
      </div>

      <div
        className="absolute hidden md:block rounded-full"
        style={{
          top: '24%',
          right: '14%',
          width: '14px',
          height: '14px',
          background: 'rgba(21,101,192,0.35)',
          boxShadow: '0 0 0 6px rgba(21,101,192,0.10)',
          animation: visible ? 'float1 6s ease-in-out infinite' : 'none',
          opacity: visible ? 1 : 0,
          transition: 'opacity 0.8s ease-out 0.5s',
        }}
      />
      <div
        className="absolute hidden md:block rounded-full"
        style={{
          bottom: '22%',
          right: '10%',
          width: '12px',
          height: '12px',
          background: 'rgba(22,163,74,0.4)',
          boxShadow: '0 0 0 6px rgba(22,163,74,0.10)',
          animation: visible ? 'float2 6.5s ease-in-out infinite' : 'none',
          opacity: visible ? 1 : 0,
          transition: 'opacity 0.8s ease-out 0.55s',
        }}
      />

      <div className="relative z-10 max-w-2xl mx-auto px-6 text-center">
        {/* Route trace */}
        <div
          className="inline-flex items-center gap-2 font-mono mb-10 px-4 py-2 rounded-full"
          style={{
            fontSize: '13px',
            background: 'rgba(26,43,107,0.05)',
            border: '1px solid rgba(26,43,107,0.08)',
            color: 'rgba(26,43,107,0.5)',
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0)' : 'translateY(10px)',
            transition: 'all 0.7s ease-out',
          }}
        >
          <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#DC2626', display: 'inline-block' }} />
          <span>GET</span>
          <span style={{ color: '#DC2626', fontWeight: 600 }}>{path}</span>
          <span style={{ padding: '2px 8px', borderRadius: '6px', background: 'rgba(220,38,38,0.1)', color: '#DC2626', fontWeight: 700 }}>
            404
          </span>
        </div>

        {/* Big 404 number — inline px sizing so it always renders huge */}
        <div
          style={{
            position: 'relative',
            marginBottom: '28px',
            opacity: visible ? 1 : 0,
            transform: visible ? 'scale(1)' : 'scale(0.94)',
            transition: 'all 0.8s ease-out 0.1s',
          }}
        >
          <h1
            style={{
              fontSize: 'clamp(110px, 22vw, 230px)',
              lineHeight: 0.9,
              fontWeight: 800,
              color: '#0F1B4C',
              letterSpacing: '-0.03em',
              margin: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <span style={{ color: '#1565C0' }}>4</span>
            <span style={{ color: '#16A34A' }}>0</span>
            <span style={{ color: '#1565C0' }}>4</span>
          </h1>
        </div>

        {/* Heading */}
        <h2
          style={{
            fontSize: 'clamp(24px, 3.4vw, 34px)',
            fontWeight: 700,
            color: '#0F1B4C',
            marginBottom: '14px',
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0)' : 'translateY(16px)',
            transition: 'all 0.7s ease-out 0.2s',
          }}
        >
          This page took a wrong turn
        </h2>

        {/* Subtext */}
        <p
          style={{
            fontSize: '16px',
            color: '#475569',
            maxWidth: '440px',
            margin: '0 auto 40px',
            lineHeight: 1.6,
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0)' : 'translateY(16px)',
            transition: 'all 0.7s ease-out 0.3s',
          }}
        >
          The page you're looking for doesn't exist or may have moved. Let's get
          you back on track.
        </p>

        {/* Actions */}
        <div
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0)' : 'translateY(16px)',
            transition: 'all 0.7s ease-out 0.4s',
          }}
        >
          <Link
            to="/"
            className="w-full sm:w-auto"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              padding: '14px 28px',
              borderRadius: '10px',
              background: '#16A34A',
              color: '#ffffff',
              fontSize: '15px',
              fontWeight: 600,
              boxShadow: '0 4px 14px rgba(22,163,74,0.3)',
              transition: 'all 0.2s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = '#15803D'
              e.currentTarget.style.boxShadow = '0 6px 18px rgba(22,163,74,0.4)'
              e.currentTarget.style.transform = 'translateY(-1px)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = '#16A34A'
              e.currentTarget.style.boxShadow = '0 4px 14px rgba(22,163,74,0.3)'
              e.currentTarget.style.transform = 'translateY(0)'
            }}
          >
            <Home size={18} />
            Back to Home
          </Link>

          <button
            onClick={() => window.history.back()}
            className="w-full sm:w-auto"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              padding: '14px 28px',
              borderRadius: '10px',
              background: '#ffffff',
              color: '#1565C0',
              fontSize: '15px',
              fontWeight: 600,
              border: '2px solid #1565C0',
              transition: 'all 0.2s ease',
              cursor: 'pointer',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'rgba(21,101,192,0.06)'
              e.currentTarget.style.transform = 'translateY(-1px)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = '#ffffff'
              e.currentTarget.style.transform = 'translateY(0)'
            }}
          >
            <ArrowLeft size={18} />
            Go Back
          </button>
        </div>

        {/* Quick links — proper spacing this time */}
        <div
          className="flex flex-wrap items-center justify-center"
          style={{
            gap: '32px',
            marginTop: '56px',
            paddingTop: '32px',
            borderTop: '1px solid rgba(26,43,107,0.08)',
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0)' : 'translateY(16px)',
            transition: 'all 0.7s ease-out 0.5s',
          }}
        >
          {[
            { label: 'About', href: '/about' },
            { label: 'Services', href: '/services' },
            { label: 'Contact', href: '/contact' },
          ].map((link) => (
            <Link
              key={link.href}
              to={link.href}
              style={{
                fontSize: '14px',
                color: 'rgba(26,43,107,0.55)',
                fontWeight: 500,
                transition: 'color 0.2s ease',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#1A2B6B')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(26,43,107,0.55)')}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes float1 {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          50% { transform: translateY(-14px) translateX(6px); }
        }
        @keyframes float2 {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          50% { transform: translateY(12px) translateX(-8px); }
        }
      `}</style>
    </section>
  )
}