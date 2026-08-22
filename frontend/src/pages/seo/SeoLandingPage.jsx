import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle, MapPin, MessageCircle } from 'lucide-react'
import SectionReveal from '../../components/SectionReveal'
import { commonServices } from './localSeoPages'

export default function SeoLandingPage({ data }) {
  const whatsappMessage = encodeURIComponent(
    `Hi Jayshri Interiors, I want a consultation for ${data.serviceFocus} in ${data.area}.`
  )

  return (
    <main>
      {/* HERO */}
      <section className="page-hero">
        <div className="container">
          <span className="section-label">{data.eyebrow}</span>

          <h1 className="display-xl">{data.title}</h1>

          <p
            className="body-lg"
            style={{
              maxWidth: 760,
              margin: '24px auto 36px',
              color: 'rgba(255,255,255,0.82)',
            }}
          >
            {data.subtitle}
          </p>

          <div
            style={{
              display: 'flex',
              gap: 16,
              justifyContent: 'center',
              flexWrap: 'wrap',
            }}
          >
            <Link to="/book-consultation" className="btn btn-primary">
              Book Free Consultation <ArrowRight size={15} />
            </Link>

            <a
              href={`https://wa.me/917021901730?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline"
            >
              WhatsApp Us <MessageCircle size={15} />
            </a>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="section">
        <div className="container">
          <SectionReveal className="text-center">
            <span className="section-label">Designed for Local Homes</span>

            <h2 className="display-lg">
              Premium {data.serviceFocus} in {data.area}
            </h2>

            <div className="divider divider-center" />

            <p className="body-lg" style={{ maxWidth: 720, margin: '0 auto' }}>
              Jayshri Interiors helps homeowners in {data.area} create
              beautiful, practical and long-lasting interiors. Our focus is on
              smart space planning, premium materials, elegant finishes and
              smooth project execution.
            </p>
          </SectionReveal>

          <div className="services-grid">
            {commonServices.map((service, index) => (
              <SectionReveal key={service.title} delay={index * 60}>
                <div className="service-card">
                  <div className="service-icon">
                    <CheckCircle size={24} />
                  </div>

                  <div className="service-title">{service.title}</div>

                  <p className="service-desc">{service.desc}</p>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE */}
      <section className="section section-warm">
        <div className="container">
          <SectionReveal>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: 56,
                alignItems: 'center',
              }}
              className="story-grid"
            >
              <div>
                <span className="section-label">
                  Why Choose Jayshri Interiors
                </span>

                <h2 className="display-lg">
                  Interior Design That Looks Premium and Works Practically
                </h2>

                <div className="divider" />

                <p className="body-lg" style={{ marginBottom: 20 }}>
                  Homeowners searching for {data.primaryKeyword} need more than
                  just decoration. They need a team that understands space,
                  storage, lighting, lifestyle, budget and execution.
                </p>

                <p className="body-md" style={{ marginBottom: 30 }}>
                  We create interiors that are beautiful, comfortable and useful
                  for everyday living. From first discussion to final setup, the
                  complete design journey is planned carefully.
                </p>

                <Link to="/portfolio" className="btn btn-ghost">
                  View Our Work <ArrowRight size={15} />
                </Link>
              </div>

              <div
                className="card card-warm"
                style={{ padding: 34, borderRadius: 'var(--radius-xl)' }}
              >
                {[
                  'Personalized home interior design',
                  'Premium finish and material planning',
                  'Smart storage and space-saving ideas',
                  'Modular kitchen and wardrobe solutions',
                  'End-to-end execution support',
                  'Free consultation for your project',
                ].map((item) => (
                  <div
                    key={item}
                    style={{
                      display: 'flex',
                      gap: 12,
                      alignItems: 'flex-start',
                      marginBottom: 18,
                    }}
                  >
                    <CheckCircle
                      size={20}
                      style={{ color: 'var(--bronze)', marginTop: 3 }}
                    />

                    <p className="body-md">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* AREAS */}
      <section className="section">
        <div className="container">
          <SectionReveal className="text-center">
            <span className="section-label">Areas We Serve</span>

            <h2 className="display-lg">
              {data.area} Interior Design Service Areas
            </h2>

            <div className="divider divider-center" />

            <p
              className="body-lg"
              style={{ maxWidth: 680, margin: '0 auto 34px' }}
            >
              We serve homeowners across {data.area} and nearby residential
              locations.
            </p>

            <div
              style={{
                display: 'flex',
                gap: 12,
                flexWrap: 'wrap',
                justifyContent: 'center',
              }}
            >
              {data.nearbyAreas.map((area) => (
                <span
                  key={area}
                  className="badge"
                  style={{
                    background: 'rgba(160, 132, 92, 0.12)',
                    color: 'var(--bronze)',
                    padding: '9px 16px',
                  }}
                >
                  <MapPin size={14} style={{ marginRight: 6 }} />
                  {area}
                </span>
              ))}
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* CTA */}
      <section className="section home-final-cta-section">
        <div className="container">
          <SectionReveal>
            <div className="cta-banner">
              <span
                className="section-label"
                style={{ color: 'var(--gold-light)' }}
              >
                Ready to Start?
              </span>

              <h2
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(1.8rem, 3.5vw, 3rem)',
                  fontWeight: 400,
                  color: 'var(--white)',
                  marginBottom: 16,
                  position: 'relative',
                }}
              >
                Book Your Free Interior Consultation
              </h2>

              <p
                style={{
                  color: 'rgba(255,255,255,0.75)',
                  maxWidth: 560,
                  margin: '0 auto 36px',
                  fontSize: '0.98rem',
                }}
              >
                Planning your home interiors in {data.area}? Share your
                requirements and get expert guidance from Jayshri Interiors.
              </p>

              <div
                style={{
                  display: 'flex',
                  gap: 16,
                  justifyContent: 'center',
                  flexWrap: 'wrap',
                  position: 'relative',
                }}
              >
                <Link
                  to="/book-consultation"
                  className="btn btn-outline"
                  style={{ border: '1.5px solid rgba(255,255,255,0.7)' }}
                >
                  Book Free Consultation <ArrowRight size={15} />
                </Link>

                <a
                  href={`https://wa.me/917021901730?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn"
                  style={{
                    background: 'rgba(255,255,255,0.12)',
                    color: 'var(--white)',
                    border: '1.5px solid rgba(255,255,255,0.2)',
                  }}
                >
                  WhatsApp Us
                </a>
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>
    </main>
  )
}