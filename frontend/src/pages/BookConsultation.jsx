import React, { useState } from 'react'
import { Send, CheckCircle } from 'lucide-react'
import SectionReveal from '../components/SectionReveal'
import api from '../utils/api'

const initForm = {
  fullName:        '',
  phone:           '',
  email:           '',
  serviceType:     '',
  preferredDate:   '',
  preferredTime:   '',
  projectLocation: '',
  budgetRange:     '',
  message:         '',
}

const services = [
  'Home Interiors',
  'Modular Kitchen',
  'Living Room Design',
  'Bedroom Design',
  'Space Planning',
  'Renovation',
  'Full Home Interior',
  'Design Consultation Only',
]

const budgets = [
  'Under ₹5 Lakhs',
  '₹5 – ₹10 Lakhs',
  '₹10 – ₹20 Lakhs',
  '₹20 – ₹50 Lakhs',
  '₹50 Lakhs – ₹1 Crore',
  'Above ₹1 Crore',
]

const times = [
  '9:00 AM – 11:00 AM',
  '11:00 AM – 1:00 PM',
  '2:00 PM – 4:00 PM',
  '4:00 PM – 6:00 PM',
  '6:00 PM – 8:00 PM',
]

export default function BookConsultation() {
  const [form, setForm]       = useState(initForm)
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError]     = useState('')

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
    setError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const required = ['fullName', 'phone', 'email', 'serviceType', 'preferredDate', 'projectLocation']
    for (const f of required) {
      if (!form[f]) {
        setError('Please fill in all required fields.')
        return
      }
    }
    setLoading(true)
    setError('')
    try {
      await api.post('/consultations', form)
      setSuccess(true)
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const today = new Date().toISOString().split('T')[0]

  return (
    <main>
      {/* ── HERO ── */}
      <div className="book-hero">
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <SectionReveal className="text-center">
            <span className="section-label" style={{ color: 'var(--gold-light)' }}>Free Consultation</span>
            <h1 className="display-lg" style={{ color: 'var(--gold-light)', maxWidth: 620, margin: '0 auto' }}>
              Book Your Design Consultation
            </h1>
            <div className="divider divider-center" style={{ background: 'linear-gradient(90deg, var(--gold), var(--gold-light))' }} />
            <p style={{ color: 'rgba(255,255,255,0.72)', maxWidth: 480, margin: '0 auto', fontSize: '0.96rem', lineHeight: 1.72 }}>
              Share your requirements and our design expert will connect with you within 24 hours to discuss your vision.
            </p>
          </SectionReveal>
        </div>
      </div>

      {/* ── FORM ── */}
      <section className="section" style={{ paddingTop: 80 }}>
        <div className="container">
          <div className="book-form-wrap">
            {success ? (
              <div style={{ textAlign: 'center', padding: '40px 0' }}>
                <CheckCircle size={56} color="var(--bronze)" style={{ margin: '0 auto 20px' }} />
                <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', color: 'var(--dark-brown)', marginBottom: 12 }}>
                  Booking Confirmed!
                </h2>
                <p className="body-lg" style={{ maxWidth: 440, margin: '0 auto 12px' }}>
                  Thank you for booking a consultation with Jayshri Interiors.
                </p>
                <p className="body-md">
                  Our design expert will call you at <strong>{form.phone}</strong> within 24 hours to confirm your appointment.
                </p>
                <div style={{ display: 'flex', gap: 12, justifyContent: 'center', marginTop: 32, flexWrap: 'wrap' }}>
                  <button className="btn btn-ghost" onClick={() => { setSuccess(false); setForm(initForm) }}>
                    Book Another Consultation
                  </button>
                  <a href="https://wa.me/917021901730" target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                    WhatsApp Us
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <SectionReveal>
                  <span className="section-label">Your Details</span>
                  <h2 className="display-md" style={{ marginBottom: 8 }}>Tell Us About Yourself</h2>
                  <div className="divider" />
                </SectionReveal>

                <div className="form-section-title">Personal Information</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                  <div className="form-grid-2">
                    <div className="form-group">
                      <label className="form-label">Full Name *</label>
                      <input name="fullName" value={form.fullName} onChange={handleChange}
                        className="form-input" placeholder="Your full name" />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Phone Number *</label>
                      <input name="phone" value={form.phone} onChange={handleChange}
                        className="form-input" placeholder="Your contact number" type="tel" />
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Email Address *</label>
                    <input name="email" value={form.email} onChange={handleChange}
                      className="form-input" placeholder="your@email.com" type="email" />
                  </div>
                </div>

                <div className="form-section-title">Project Details</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                  <div className="form-grid-2">
                    <div className="form-group">
                      <label className="form-label">Service Type *</label>
                      <select name="serviceType" value={form.serviceType} onChange={handleChange} className="form-select">
                        <option value="">Select a service</option>
                        {services.map((s) => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </div>
                    <div className="form-group">
                      <label className="form-label">Budget Range</label>
                      <select name="budgetRange" value={form.budgetRange} onChange={handleChange} className="form-select">
                        <option value="">Select budget range</option>
                        {budgets.map((b) => <option key={b} value={b}>{b}</option>)}
                      </select>
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Project Location *</label>
                    <input name="projectLocation" value={form.projectLocation} onChange={handleChange}
                      className="form-input" placeholder="Area / City (e.g. Andheri West, Mumbai)" />
                  </div>
                </div>

                <div className="form-section-title">Preferred Schedule</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                  <div className="form-grid-2">
                    <div className="form-group">
                      <label className="form-label">Preferred Date *</label>
                      <input name="preferredDate" value={form.preferredDate} onChange={handleChange}
                        className="form-input" type="date" min={today} />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Preferred Time</label>
                      <select name="preferredTime" value={form.preferredTime} onChange={handleChange} className="form-select">
                        <option value="">Select time slot</option>
                        {times.map((t) => <option key={t} value={t}>{t}</option>)}
                      </select>
                    </div>
                  </div>
                </div>

                <div className="form-section-title">Additional Information</div>
                <div className="form-group">
                  <label className="form-label">Message / Requirements</label>
                  <textarea name="message" value={form.message} onChange={handleChange}
                    className="form-textarea" rows={5}
                    placeholder="Describe your space, design preferences, inspiration, or any specific requirements…" />
                </div>

                {error && <div className="alert alert-error" style={{ marginTop: 16 }}>{error}</div>}

                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={loading}
                  style={{ width: '100%', justifyContent: 'center', padding: '16px 32px', marginTop: 28, fontSize: '0.88rem' }}
                >
                  {loading
                    ? <><span className="spinner" /> Processing…</>
                    : <><Send size={16} /> Book My Consultation</>
                  }
                </button>

                <p className="body-sm" style={{ textAlign: 'center', marginTop: 16 }}>
                  By submitting, you agree to be contacted by our design team. No spam—ever.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  )
}
