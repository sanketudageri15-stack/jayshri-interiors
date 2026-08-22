import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Eye, Heart, Gem, Users, Award, Clock, ArrowRight, Lightbulb, Compass, Palette, Hammer, CheckSquare } from 'lucide-react'
import SectionReveal from '../components/SectionReveal'

const process = [
  { icon: <Compass size={22} />, num: '01', title: 'Discovery & Brief', desc: 'We begin with an in-depth consultation to understand your lifestyle, tastes, and vision for your space.' },
  { icon: <Palette size={22} />, num: '02', title: 'Concept & Design', desc: 'Our designers craft a custom concept with mood boards, 3D renders, and detailed material selections.' },
  { icon: <Hammer size={22} />, num: '03', title: 'Execution', desc: 'Our skilled craftsmen bring the designs to life using premium materials and meticulous attention to detail.' },
  { icon: <CheckSquare size={22} />, num: '04', title: 'Handover', desc: 'After a thorough quality check, we deliver your beautifully finished space with a final walkthrough.' },
]

const values = [
  { icon: '✦', title: 'Design Excellence', desc: 'We never settle for ordinary. Every detail is considered, refined, and executed to the highest standard.' },
  { icon: '✦', title: 'Client-First Philosophy', desc: 'Your vision is our guiding light. We listen deeply and collaborate to bring your dream to life.' },
  { icon: '✦', title: 'Integrity & Transparency', desc: 'Honest timelines, clear pricing, and open communication at every step of the project.' },
  { icon: '✦', title: 'Sustainable Choices', desc: 'We prioritize eco-conscious materials and practices that are good for your home and the planet.' },
  { icon: '✦', title: 'Artisan Craftsmanship', desc: 'Our network of skilled craftsmen ensures every element of your interior is built to perfection.' },
  { icon: '✦', title: 'Lasting Relationships', desc: 'We build homes—and long-term relationships. Many of our clients return for every new space.' },
]

export default function About() {
  // Track which process card is currently hovered
  const [hoveredIndex, setHoveredIndex] = useState(null)

  return (
    <main>
      {/* ── PAGE HERO ── */}
      <div className="page-hero">
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <SectionReveal className="text-center">
            <span className="section-label" style={{ color: 'var(--gold)' }}>Our Story</span>
            <h1 className="display-lg" style={{ color: 'var(--gold-light)', maxWidth: 600, margin: '0 auto' }}>
              Crafting Premium Living Since Day One
            </h1>
            <div className="divider divider-center" style={{ background: 'linear-gradient(90deg, var(--bronze), var(--gold))' }} />
            <p style={{ color: 'rgba(255,255,255,0.7)', maxWidth: 520, margin: '0 auto', fontSize: '1rem', lineHeight: 1.72 }}>
              A passionate design studio dedicated to transforming Indian homes into timeless works of art.
            </p>
          </SectionReveal>
        </div>
      </div>

      {/* ── BRAND STORY ── */}
      <section className="section">
        <div className="container">
          <div className="story-grid">
            <SectionReveal>
              <div className="story-img">
                <img
                  src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=900&q=80"
                  alt="Jayshri Interiors studio"
                />
              </div>
            </SectionReveal>

            <SectionReveal delay={100}>
              <span className="section-label">Who We Are</span>
              <h2 className="display-md" style={{ marginBottom: 12 }}>A Design Studio Born from Passion</h2>
              <div className="divider" />
              <p className="body-lg" style={{ marginBottom: 18 }}>
                Jayshri Interiors was founded with a singular mission: to make premium, thoughtful
                interior design accessible to every Indian homeowner. We believe your home deserves
                the same care and creativity as the finest spaces in the world.
              </p>
              <p className="body-md" style={{ marginBottom: 18 }}>
                Specializing in residential interiors across Mumbai and beyond, our team brings
                together architecture, interior design, and project management under one roof.
                We don't just decorate—we reimagine how you live.
              </p>
              <p className="body-md" style={{ marginBottom: 32 }}>
                From a compact 2BHK to a sprawling villa, we approach every project with the same
                level of dedication, detail, and design integrity.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginBottom: 36 }}>
                {[
                  'Residential & Commercial Interiors',
                  'Modular Kitchen & Wardrobe Solutions',
                  'Space Planning & Architecture',
                  '3D Visualization Before Execution',
                ].map((item, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <CheckSquare size={17} color="var(--bronze)" />
                    <span className="body-md" style={{ margin: 0 }}>{item}</span>
                  </div>
                ))}
              </div>

              <Link to="/book-consultation" className="btn btn-primary">
                Book a Consultation <ArrowRight size={15} />
              </Link>
            </SectionReveal>
          </div>
        </div>
      </section>

      {/* ── PROCESS ── */}
      <section className="section section-warm" style={{ backgroundColor: '#f4ebe1', padding: '5rem 0' }}>
        <div className="container">
          <SectionReveal className="text-center">
            <span className="section-label" style={{ letterSpacing: '0.1em', textTransform: 'uppercase', fontSize: '0.85rem', color: 'var(--bronze)' }}>How We Work</span>
            <h2 className="display-lg" style={{ fontFamily: 'var(--font-display)', fontSize: '2.5rem', fontWeight: 400, color: '#292524', marginTop: '0.5rem' }}>Our Design Process</h2>
            <div className="divider divider-center" style={{ width: '60px', height: '2px', backgroundColor: 'var(--bronze)', margin: '1.5rem auto' }} />
            <p className="body-lg" style={{ maxWidth: 520, margin: '0 auto', color: '#57534e', lineHeight: 1.6 }}>
              A structured, transparent process that takes your project from vision to reality—on time and on budget.
            </p>
          </SectionReveal>

          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', 
            gap: '24px', 
            marginTop: '3.5rem' 
          }}>
            {process.map((p, i) => (
              <SectionReveal key={i} delay={i * 80}>
                <div 
                  onMouseEnter={() => setHoveredIndex(i)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  style={{ 
                    position: 'relative', 
                    backgroundColor: '#ffffff', 
                    borderRadius: '16px', 
                    padding: '32px 24px', 
                    border: '1px solid #e7e5e4',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    textAlign: 'center',
                    
                    // Smooth Lift & Dynamic Shadow Transitions
                    transform: hoveredIndex === i ? 'translateY(-8px)' : 'translateY(0px)',
                    boxShadow: hoveredIndex === i 
                      ? '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)' 
                      : '0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03)',
                    transition: 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.4s cubic-bezier(0.16, 1, 0.3, 1)'
                  }}
                >
                  {/* Floating step counter */}
                  <span style={{ 
                    position: 'absolute', 
                    top: '16px', 
                    right: '24px', 
                    fontFamily: 'var(--font-display)', 
                    fontSize: '1.75rem', 
                    color: '#e7e5e4',
                    fontWeight: 300,
                    userSelect: 'none'
                  }}>
                    {p.num}
                  </span>

                  {/* Icon container */}
                  <div style={{ 
                    width: '56px', 
                    height: '56px', 
                    backgroundColor: 'rgba(217, 196, 177, 0.25)', 
                    borderRadius: '12px', 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center', 
                    marginBottom: '24px', 
                    color: 'var(--bronze)' 
                  }}>
                    {p.icon}
                  </div>

                  {/* Typography */}
                  <h3 style={{ 
                    fontFamily: 'var(--font-display)', 
                    fontSize: '1.25rem', 
                    fontWeight: 500, 
                    color: '#1c1917', 
                    marginBottom: '12px',
                    letterSpacing: '0.02em'
                  }}>
                    {p.title}
                  </h3>
                  <p style={{ 
                    fontSize: '0.875rem', 
                    lineHeight: '1.6', 
                    color: '#78716c', 
                    margin: 0,
                    padding: '0 4px'
                  }}>
                    {p.desc}
                  </p>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── VALUES ── */}
      <section className="section">
        <div className="container">
          <SectionReveal className="text-center">
            <span className="section-label">What We Stand For</span>
            <h2 className="display-lg">Our Core Values</h2>
            <div className="divider divider-center" />
          </SectionReveal>

          <div className="values-grid">
            {values.map((v, i) => (
              <SectionReveal key={i} delay={i * 60}>
                <div className="value-card">
                  <div className="value-icon" style={{ color: 'var(--bronze)', fontFamily: 'var(--font-display)', fontSize: '1.5rem' }}>{v.icon}</div>
                  <div className="value-title">{v.title}</div>
                  <p className="value-desc">{v.desc}</p>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── STATS ── */}
      <section className="section section-dark">
        <div className="container">
          <SectionReveal>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 32, textAlign: 'center' }}>
              {[
                { num: '25+', label: 'Projects Completed', icon: <Award size={28} /> },
                { num: '4+',   label: 'Years of Expertise', icon: <Clock size={28} /> },
                { num: '4.5★', label:  'Rating' , icon: <Users size={28} /> },
                { num: '98%', label: 'Satisfaction Rate',  icon: <Heart size={28} /> },
              ].map((s, i) => (
                <div key={i}>
                  <div style={{ color: 'var(--gold)', marginBottom: 12, display: 'flex', justifyContent: 'center' }}>{s.icon}</div>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: '2.8rem', fontWeight: 300, color: 'var(--gold-light)', lineHeight: 1 }}>{s.num}</div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--beige)', marginTop: 8, letterSpacing: '0.08em', textTransform: 'uppercase' }}>{s.label}</div>
                </div>
              ))}
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="section">
        <div className="container">
          <SectionReveal>
            <div className="cta-banner" style={{ textAlign: 'center' }}>
              <span className="section-label" style={{ color: 'var(--gold-light)' }}>Start Your Journey</span>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.8rem,3vw,2.8rem)', color: 'var(--white)', marginBottom: 16, fontWeight: 400, position: 'relative' }}>
                Ready to Transform Your Home?
              </h2>
              <p style={{ color: 'rgba(255,255,255,0.72)', marginBottom: 32, fontSize: '0.96rem', position: 'relative' }}>
                Schedule a free consultation and let's create something extraordinary together.
              </p>
              <Link to="/book-consultation" className="btn btn-outline" style={{ position: 'relative' }}>
                Book Free Consultation <ArrowRight size={15} />
              </Link>
            </div>
          </SectionReveal>
        </div>
      </section>
    </main>
  )
}