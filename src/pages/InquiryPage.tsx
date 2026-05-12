import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function InquiryPage() {
  const [formData, setFormData] = useState({
    fullName: '',
    companyName: '',
    companyEmail: '',
    monthlyRevenue: '',
    message: '',
  })
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setError('')
    
    try {
      const response = await fetch('/api/send-inquiry', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if (!response.ok) {
        throw new Error('Failed to submit')
      }

      setIsSubmitted(true)
    } catch (err) {
      setError('Failed to submit. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center px-8">
        <div className="max-w-md mx-auto text-center">
          <div className="mb-8">
            <svg className="w-16 h-16 mx-auto text-white/30" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h1 className="heading-serif text-3xl text-white mb-4">
            Credentials Received
          </h1>
          <p className="text-white/40 text-sm leading-relaxed">
            Your credentials have been received. We will be in contact 
            within 48 hours to discuss next steps.
          </p>
          <div className="mt-8">
            <Link 
              to="/" 
              className="label text-white/30 hover:text-white/60 transition-colors"
            >
              RETURN TO BASE
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-8">
      <div className="w-full max-w-lg">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="label text-white/30 mb-6">APHRODITE</div>
          <h1 className="heading-serif text-4xl md:text-5xl text-red-600 font-bold mb-4">
            Initiate Protocol
          </h1>
          <p className="text-white/40 text-sm leading-relaxed">
            Access is strictly curated. Complete your credentials below.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="label text-white/30 mb-3 block">FULL NAME</label>
            <input
              type="text"
              name="fullName"
              required
              value={formData.fullName}
              onChange={handleChange}
              className="input-dark"
              placeholder="Your full name"
            />
          </div>

          <div>
            <label className="label text-white/30 mb-3 block">COMPANY NAME</label>
            <input
              type="text"
              name="companyName"
              required
              value={formData.companyName}
              onChange={handleChange}
              className="input-dark"
              placeholder="Your company or organization"
            />
          </div>

          <div>
            <label className="label text-white/30 mb-3 block">COMPANY EMAIL</label>
            <input
              type="email"
              name="companyEmail"
              required
              value={formData.companyEmail}
              onChange={handleChange}
              className="input-dark"
              placeholder="work@company.com"
            />
          </div>

          <div>
            <label className="label text-white/30 mb-3 block">MONTHLY REVENUE</label>
            <select
              name="monthlyRevenue"
              required
              value={formData.monthlyRevenue}
              onChange={handleChange}
              className="input-dark"
            >
              <option value="">Select revenue range</option>
              <option value="Under $10K">Under $10K</option>
              <option value="$10K–$100K">$10K–$100K</option>
              <option value="$100K–$1M">$100K–$1M</option>
              <option value="$1M–$10M">$1M–$10M</option>
              <option value="$10M+">$10M+</option>
            </select>
          </div>

          <div>
            <label className="label text-white/30 mb-3 block">WHAT DO YOU NEED</label>
            <textarea
              name="message"
              required
              maxLength={300}
              value={formData.message}
              onChange={handleChange}
              className="input-dark"
              placeholder="Brief description of your requirements..."
            />
            <div className="text-right mt-2">
              <span className="label text-white/20">{formData.message.length}/300</span>
            </div>
          </div>

          {error && (
            <div className="text-red-400 text-sm text-center">
              {error}
            </div>
          )}

          <div className="pt-4">
            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-primary w-full text-xs disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? 'SUBMITTING...' : 'SUBMIT CREDENTIALS'}
            </button>
          </div>
        </form>

        {/* Back link */}
        <div className="text-center mt-12">
          <button 
            onClick={() => window.history.back()}
            className="label text-white/30 hover:text-white/60 transition-colors"
          >
            ← BACK
          </button>
        </div>
      </div>
    </div>
  )
}
