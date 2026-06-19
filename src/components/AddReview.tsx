import { useEffect, useRef, useState } from 'react'
import { Star, Send, CheckCircle2, User, Briefcase } from 'lucide-react'
import emailjs from '@emailjs/browser'

const EMAILJS_SERVICE_ID = 'service_kq00hmb'
const EMAILJS_TEMPLATE_ID = 'template_dixsbcc'
const EMAILJS_PUBLIC_KEY = 'sfkBQvG_v1k6kVVMA'

function useInView(threshold = 0.15) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setInView(true)
          obs.disconnect()
        }
      },
      { threshold }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [threshold])
  return { ref, inView }
}

export default function AddReview() {
  const { ref, inView } = useInView()
  const [rating, setRating] = useState(0)
  const [hoverRating, setHoverRating] = useState(0)
  const [name, setName] = useState('')
  const [company, setCompany] = useState('')
  const [text, setText] = useState('')
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (rating === 0) {
      setError('Please select a star rating.')
      return
    }
    if (!name.trim() || !text.trim()) {
      setError('Please fill in your name and review.')
      return
    }

    setSending(true)
    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          service_name: 'New Client Review',
          from_name: name,
          from_email: 'no-reply@izeegroup.com',
          phone: '',
          company: company || 'Not provided',
          description: 'Rating: ' + rating + ' / 5' + String.fromCharCode(10) + String.fromCharCode(10) + text,
          file_url: 'N/A',
        },
        EMAILJS_PUBLIC_KEY
      )
      setSent(true)
      setName('')
      setCompany('')
      setText('')
      setRating(0)
    } catch (err) {
      setError('Something went wrong. Please try again.')
    } finally {
      setSending(false)
    }
  }

  if (sent) {
    return (
      <section ref={ref} className="relative bg-offwhite py-20 lg:py-24">
        <div className="max-w-xl mx-auto px-6 text-center">
          <div className="w-16 h-16 rounded-full bg-izgreen/10 flex items-center justify-center mx-auto mb-5">
            <CheckCircle2 size={32} className="text-izgreen" />
          </div>
          <h2 className="font-display font-bold text-2xl md:text-3xl text-navy mb-3">
            Thank You!
          </h2>
          <p className="text-steel">
            Your review has been submitted. We appreciate you taking the time to share your feedback.
          </p>
        </div>
      </section>
    )
  }

  return (
    <section ref={ref} className="relative bg-offwhite py-20 lg:py-24 overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.4] pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(#1A2B6B08 1px, transparent 1px), linear-gradient(90deg, #1A2B6B08 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />

      <div
        className={`relative max-w-xl mx-auto px-6 transition-all duration-700 ${
          inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
      >
        <div className="text-center mb-8">
          <h2 className="font-display font-bold text-2xl md:text-3xl text-navy mb-2">
            Add Your Review
          </h2>
          <p className="text-steel text-sm">
            Worked with us? We would love to hear about your experience.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-navy/5 p-6 md:p-8 shadow-sm">
          <div className="flex justify-center gap-2 mb-6">
            <button type="button" onClick={() => setRating(1)} onMouseEnter={() => setHoverRating(1)} onMouseLeave={() => setHoverRating(0)}>
              <Star size={32} className={(hoverRating || rating) >= 1 ? 'text-izgreen fill-izgreen' : 'text-navy/15'} />
            </button>
            <button type="button" onClick={() => setRating(2)} onMouseEnter={() => setHoverRating(2)} onMouseLeave={() => setHoverRating(0)}>
              <Star size={32} className={(hoverRating || rating) >= 2 ? 'text-izgreen fill-izgreen' : 'text-navy/15'} />
            </button>
            <button type="button" onClick={() => setRating(3)} onMouseEnter={() => setHoverRating(3)} onMouseLeave={() => setHoverRating(0)}>
              <Star size={32} className={(hoverRating || rating) >= 3 ? 'text-izgreen fill-izgreen' : 'text-navy/15'} />
            </button>
            <button type="button" onClick={() => setRating(4)} onMouseEnter={() => setHoverRating(4)} onMouseLeave={() => setHoverRating(0)}>
              <Star size={32} className={(hoverRating || rating) >= 4 ? 'text-izgreen fill-izgreen' : 'text-navy/15'} />
            </button>
            <button type="button" onClick={() => setRating(5)} onMouseEnter={() => setHoverRating(5)} onMouseLeave={() => setHoverRating(0)}>
              <Star size={32} className={(hoverRating || rating) >= 5 ? 'text-izgreen fill-izgreen' : 'text-navy/15'} />
            </button>
          </div>

          <div className="mb-4">
            <label className="flex items-center gap-2 text-sm font-medium text-navy mb-2">
              <User size={15} className="text-izgreen" />
              Your Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="John Doe"
              className="w-full px-4 py-3 rounded-lg border border-navy/10 focus:border-izgreen outline-none transition-colors text-navy"
            />
          </div>

          <div className="mb-4">
            <label className="flex items-center gap-2 text-sm font-medium text-navy mb-2">
              <Briefcase size={15} className="text-izgreen" />
              Company / Role (optional)
            </label>
            <input
              type="text"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="Founder, ABC Company"
              className="w-full px-4 py-3 rounded-lg border border-navy/10 focus:border-izgreen outline-none transition-colors text-navy"
            />
          </div>

          <div className="mb-5">
            <label className="text-sm font-medium text-navy mb-2 block">
              Your Review
            </label>
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Tell us about your experience working with IZee Group..."
              rows={4}
              className="w-full px-4 py-3 rounded-lg border border-navy/10 focus:border-izgreen outline-none transition-colors text-navy resize-none"
            />
          </div>

          {error ? <p className="text-red-500 text-sm mb-4">{error}</p> : null}

          <button
            type="submit"
            disabled={sending}
            className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-navy text-white font-semibold hover:bg-izgreen transition-colors disabled:opacity-60"
          >
            {sending ? 'Submitting...' : 'Submit Review'}
            {sending ? null : <Send size={16} />}
          </button>
        </form>
      </div>
    </section>
  )
}