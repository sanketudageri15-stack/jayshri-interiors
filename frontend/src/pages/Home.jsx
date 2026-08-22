import React from 'react'
import { Link } from 'react-router-dom'
import {
  Home as HomeIcon,
  Layers,
  ChefHat,
  BedDouble,
  Ruler,
  Wrench,
  ArrowRight,
} from 'lucide-react'

import HeroSlider from '../components/HeroSlider'
import SectionReveal from '../components/SectionReveal'
import FAQ from '../components/FAQ'
import AnimatedStat from '../components/AnimatedStat'

const services = [
  {
    icon: <HomeIcon size={26} />,
    title: 'Home Interiors',
    desc: 'Full-home interior design tailored to your lifestyle, taste, and budget—creating spaces that feel truly yours.',
  },
  {
    icon: <ChefHat size={26} />,
    title: 'Modular Kitchen',
    desc: 'Smart, beautiful modular kitchens designed for Indian cooking—functional, stylish, and built to last.',
  },
  {
    icon: <Layers size={26} />,
    title: 'Living Room Design',
    desc: 'Statement living rooms that balance comfort with elegance—the perfect heart of your home.',
  },
  {
    icon: <BedDouble size={26} />,
    title: 'Bedroom Design',
    desc: 'Serene, luxurious bedrooms crafted for restful living—personalized to your palette and preference.',
  },
  {
    icon: <Ruler size={26} />,
    title: 'Space Planning',
    desc: 'Intelligent space utilization that maximizes every square foot without compromising on beauty.',
  },
  {
    icon: <Wrench size={26} />,
    title: 'Renovation',
    desc: 'Complete renovation and transformation of existing spaces into premium, modern interiors.',
  },
]

const portfolioPreviews = [
  {
    id: 1,
    span: true,
    image: '/my-living-room.jpeg', 
    title: 'Modern Living Room',
    category: 'Living Room',
  },
  {
    id: 2,
    span: false,
    image:
      'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80',
    title: 'Modular Kitchen',
    category: 'Kitchen',
  },
  {
    id: 3,
    span: false,
    image:
      'https://images.unsplash.com/photo-1616137466211-f939a420be84?w=800&q=80',
    title: 'Luxury Bedroom',
    category: 'Bedroom',
  },
  {
    id: 4,
    span: false,
    image:
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80',
    title: 'Elegant Dining',
    category: 'Dining Room',
  },
  {
    id: 5,
    span: false,
    image:
      'https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=800&q=80',
    title: 'Cosy Reading Nook',
    category: 'Full Home',
  },
]

const stats = [
  { num: '25+', label: 'Projects Delivered' },
  { num: '4+', label: 'Years Experience' },
  { num: '98%', label: 'Client Satisfaction' },
  { num: '4.5★', label: 'Rating' },
]

const whyItems = [
  {
    num: '01',
    title: 'Premium Materials',
    desc: 'We source only the finest materials and finishes, ensuring every element reflects the quality you deserve.',
  },
  {
    num: '02',
    title: 'Bespoke Design',
    desc: 'No two homes are the same. Every design is custom-crafted around your unique lifestyle and vision.',
  },
  {
    num: '03',
    title: 'On-Time Delivery',
    desc: 'We respect your time. Our projects are delivered on schedule without compromising on craftsmanship.',
  },
  {
    num: '04',
    title: 'End-to-End Service',
    desc: 'From initial concept and 3D visualization to final installation—we manage the entire process.',
  },
]

export default function Home() {
  return (
    <main>
      {/* ── HERO ── */}
      <HeroSlider />

      {/* ── INTRO ── */}
      <section className="section">
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '72px',
              alignItems: 'center',
            }}
            className="story-grid"
          >
            <SectionReveal>
              <span className="section-label">Welcome to Jayshri Interiors</span>
              <h2 className="display-lg">Where Every Space Tells a Story</h2>
              <div className="divider" />

              <p className="body-lg" style={{ marginBottom: 20 }}>
                We are a premium architecture and interior design studio based
                in Mumbai, specializing in transforming homes into extraordinary
                living experiences.
              </p>

              <p className="body-md" style={{ marginBottom: 36 }}>
                From concept to completion, every project receives our full
                creative attention. We blend your vision with our expertise to
                craft interiors that are both beautiful and functional.
              </p>

              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                <Link to="/about" className="btn btn-primary">
                  Our Story <ArrowRight size={15} />
                </Link>

                <Link to="/book-consultation" className="btn btn-ghost">
                  Book Consultation
                </Link>
              </div>
            </SectionReveal>

            <SectionReveal delay={120}>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '16px',
                }}
              >
                {stats.map((s, i) => (
                  <div
                    key={i}
                    style={{
                      padding: '32px 24px',
                      background:
                        i % 2 === 0
                          ? 'linear-gradient(135deg, var(--bronze), var(--coffee))'
                          : 'linear-gradient(135deg, var(--beige), var(--beige-mid))',
                      borderRadius: 'var(--radius-lg)',
                      textAlign: 'center',
                    }}
                  >
                    <div
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: '2.4rem',
                        fontWeight: 400,
                        color:
                          i % 2 === 0
                            ? 'var(--gold-light)'
                            : 'var(--dark-brown)',
                        lineHeight: 1,
                        marginBottom: 8,
                      }}
                    >
                      <AnimatedStat value={s.num} />
                    </div>

                    <div
                      style={{
                        fontSize: '0.78rem',
                        fontWeight: 600,
                        letterSpacing: '0.10em',
                        textTransform: 'uppercase',
                        color:
                          i % 2 === 0
                            ? 'rgba(255,255,255,0.7)'
                            : 'var(--text-light)',
                      }}
                    >
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>
            </SectionReveal>
          </div>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section className="section section-warm">
        <div className="container">
          <SectionReveal className="text-center">
            <span className="section-label">What We Do</span>
            <h2 className="display-lg">Our Design Services</h2>
            <div className="divider divider-center" />

            <p className="body-lg" style={{ maxWidth: 560, margin: '0 auto' }}>
              From modular kitchens to complete home transformations—we handle
              every aspect of your interior design journey.
            </p>
          </SectionReveal>

          <div className="services-grid">
            {services.map((s, i) => (
              <SectionReveal key={i} delay={i * 60}>
                <div className="service-card">
                  <div className="service-icon">{s.icon}</div>
                  <div className="service-title">{s.title}</div>
                  <p className="service-desc">{s.desc}</p>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── PORTFOLIO PREVIEW ── */}
      <section className="section">
        <div className="container">
          <SectionReveal
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              flexWrap: 'wrap',
              gap: 16,
            }}
          >
            <div>
              <span className="section-label">Our Work</span>
              <h2 className="display-lg">Featured Projects</h2>
            </div>

            <Link to="/portfolio" className="btn btn-ghost">
              View All Projects <ArrowRight size={15} />
            </Link>
          </SectionReveal>

          <SectionReveal delay={80}>
            <div className="portfolio-grid-home">
              {portfolioPreviews.map((p) => (
                /* Added the explicit data-cursor parameter below to trigger the view expansion */
                <div
                  key={p.id}
                  className={`portfolio-card ${p.span ? 'span-2' : ''}`}
                  data-cursor="view-project"
                >
                  <img src={p.image} alt={p.title} loading="lazy" />

                  <div className="portfolio-card-overlay">
                    <div className="portfolio-card-info">
                      <h3>{p.title}</h3>
                      <span>{p.category}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* ── WHY US ── */}
      <section className="section section-dark">
        <div className="container">
          <SectionReveal className="text-center">
            <span className="section-label">Why Choose Us</span>
            <h2 className="display-lg">The Jayshri Difference</h2>
            <div
              className="divider divider-center"
              style={{
                background:
                  'linear-gradient(90deg, var(--gold), var(--gold-light))',
              }}
            />
          </SectionReveal>

          <div className="why-grid">
            {whyItems.map((w, i) => (
              <SectionReveal key={i} delay={i * 80}>
                <div className="why-card">
                  <div className="why-num">{w.num}</div>
                  <div className="why-title">{w.title}</div>
                  <p className="why-desc">{w.desc}</p>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <FAQ />

      {/* ── CTA ── */}
      <section className="section home-final-cta-section">
        <div className="container">
          <SectionReveal>
            <div className="cta-banner">
              <span
                className="section-label"
                style={{ color: 'var(--gold-light)' }}
              >
                Ready to Transform Your Home?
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
                Let's Design Your Dream Home Together
              </h2>

              <p
                style={{
                  color: 'rgba(255,255,255,0.75)',
                  marginBottom: 36,
                  maxWidth: 500,
                  margin: '0 auto 36px',
                  fontSize: '0.98rem',
                }}
              >
                Book a free consultation and let our design experts help you
                create the home you've always imagined.
              </p>

              <div
                style={{
                  display: 'flex',
                  gap: '16px',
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
                  href="https://wa.me/917021901730"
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