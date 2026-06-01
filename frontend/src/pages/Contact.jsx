import React, { useState } from 'react'
import { Phone, Mail, MessageCircle, MapPin, Send } from 'lucide-react'
import SectionReveal from '../components/SectionReveal'
import api from '../utils/api'

const initForm = { fullName: '', phone: '', email: '', message: '' }

export default function Contact() {
  const [form, setForm] = useState(initForm)
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError]     = useState('')

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
    setError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.fullName || !form.phone || !form.email || !form.message) {
      setError('Please fill in all required fields.')
      return
    }
    setLoading(true)
    setError('')
    try {
      await api.post('/contact', form)
      setSuccess(true)
      setForm(initForm)
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main>
      {/* ── PAGE HERO ── */}
      <div className="page-hero">
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <SectionReveal className="text-center">
            <span className="section-label" style={{ color: 'var(--gold)' }}>Get In Touch</span>
            <h1 className="display-lg" style={{ color: 'var(--gold-light)', maxWidth: 600, margin: '0 auto' }}>
              Let's Start a Conversation
            </h1>
            <div className="divider divider-center" style={{ background: 'linear-gradient(90deg, var(--bronze), var(--gold))' }} />
            <p style={{ color: 'rgba(255,255,255,0.7)', maxWidth: 460, margin: '0 auto', fontSize: '0.98rem', lineHeight: 1.72 }}>
              Have a project in mind? We'd love to hear from you. Drop us a message and we'll get back to you shortly.
            </p>
          </SectionReveal>
        </div>
      </div>

      {/* ── CONTACT SECTION ── */}
      <section className="section">
        <div className="container">
          <div className="contact-grid">
            {/* Info Card */}
            <SectionReveal>
              <div className="contact-info-card">
                <h2 className="display-md" style={{ marginBottom: 8, fontFamily: 'var(--font-display)' }}>Contact Information</h2>
                <div className="divider" style={{ background: 'linear-gradient(90deg, var(--gold), var(--gold-light))' }} />
                <p className="body-md" style={{ color: 'rgba(255,255,255,0.65)', marginBottom: 32 }}>
                  Reach out through any of the channels below. We typically respond within a few hours.
                </p>

                <div className="contact-info-item">
                  <div className="contact-info-icon"><Phone size={18} /></div>
                  <div>
                    <div className="contact-info-label">Phone</div>
                    <div className="contact-info-value">
                      <a href="tel:7021901730">+91 70219 01730</a>
                    </div>
                  </div>
                </div>

                <div className="contact-info-item">
                  <div className="contact-info-icon"><MessageCircle size={18} /></div>
                  <div>
                    <div className="contact-info-label">WhatsApp</div>
                    <div className="contact-info-value">
                      <a href="https://wa.me/917021901730" target="_blank" rel="noopener noreferrer">
                        +91 70219 01730
                      </a>
                    </div>
                  </div>
                </div>

                <div className="contact-info-item">
                  <div className="contact-info-icon"><Mail size={18} /></div>
                  <div>
                    <div className="contact-info-label">Email</div>
                    <div className="contact-info-value">
                      <a href="mailto:jayshriinteriors7@gmail.com">jayshriinteriors7@gmail.com</a>
                    </div>
                  </div>
                </div>

                <div className="contact-info-item">
                  <div className="contact-info-icon"><MapPin size={18} /></div>
                  <div>
                    <div className="contact-info-label">Location</div>
                    <div className="contact-info-value">Mumbai, Maharashtra, India</div>
                  </div>
                </div>

                {/* WhatsApp CTA */}
                <a
                  href="https://wa.me/917021901730"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn"
                  style={{
                    marginTop: 32,
                    background: '#25D366',
                    color: '#fff',
                    width: '100%',
                    justifyContent: 'center',
                    gap: 10,
                    display: 'flex',
                  }}
                >
                  <MessageCircle size={17} />
                  Chat on WhatsApp
                </a>
              </div>
            </SectionReveal>

            {/* Form Card */}
            <SectionReveal delay={100}>
              <div className="contact-form-card">
                <span className="section-label">Send a Message</span>
                <h2 className="display-md" style={{ marginBottom: 8 }}>We'd Love to Hear From You</h2>
                <div className="divider" />

                {success ? (
                  <div style={{ textAlign: 'center', padding: '40px 0' }}>
                    <div style={{ fontSize: '3rem', marginBottom: 16 }}>✓</div>
                    <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', color: 'var(--dark-brown)', marginBottom: 10 }}>
                      Message Sent!
                    </h3>
                    <p className="body-md">Thank you for reaching out. We'll get back to you within 24 hours.</p>
                    <button className="btn btn-ghost" style={{ marginTop: 24 }} onClick={() => setSuccess(false)}>
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                    <div className="form-group">
                      <label className="form-label">Full Name *</label>
                      <input name="fullName" value={form.fullName} onChange={handleChange}
                        className="form-input" placeholder="Your full name" />
                    </div>

                    <div className="form-grid-2">
                      <div className="form-group">
                        <label className="form-label">Phone Number *</label>
                        <input name="phone" value={form.phone} onChange={handleChange}
                          className="form-input" placeholder="Your phone number" type="tel" />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Email Address *</label>
                        <input name="email" value={form.email} onChange={handleChange}
                          className="form-input" placeholder="your@email.com" type="email" />
                      </div>
                    </div>

                    <div className="form-group">
                      <label className="form-label">Message *</label>
                      <textarea name="message" value={form.message} onChange={handleChange}
                        className="form-textarea" placeholder="Tell us about your project or enquiry…" rows={5} />
                    </div>

                    {error && <div className="alert alert-error">{error}</div>}

                    <button type="submit" className="btn btn-primary" disabled={loading}
                      style={{ width: '100%', justifyContent: 'center', padding: '15px 32px' }}>
                      {loading ? <span className="spinner" /> : <><Send size={15} /> Send Message</>}
                    </button>
                  </form>
                )}
              </div>
            </SectionReveal>
          </div>
        </div>
      </section>
    </main>
  )
}
