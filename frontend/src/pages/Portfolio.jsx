import React, { useState } from 'react'
import SectionReveal from '../components/SectionReveal'

const categories = ['All', 'Living Room', 'Bedroom', 'Modular Kitchen', 'Full Home', 'Renovation']

const projects = [
  { id: 1, title: 'Minimalist Living Room', category: 'Living Room', image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=900&q=80', location: 'Andheri, Mumbai' },
  { id: 2, title: 'Luxury Master Bedroom', category: 'Bedroom', image: 'https://images.unsplash.com/photo-1616137466211-f939a420be84?w=900&q=80', location: 'Bandra, Mumbai' },
  { id: 3, title: 'Smart Modular Kitchen', category: 'Modular Kitchen', image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=900&q=80', location: 'Powai, Mumbai' },
  { id: 4, title: '3BHK Full Home Interior', category: 'Full Home', image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900&q=80', location: 'Thane, Mumbai' },
  { id: 5, title: 'Contemporary Living Space', category: 'Living Room', image: 'https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=900&q=80', location: 'Juhu, Mumbai' },
  { id: 6, title: 'Compact Kitchen Makeover', category: 'Modular Kitchen', image: 'https://images.unsplash.com/photo-1556909172-54557c7e4fb7?w=900&q=80', location: 'Malad, Mumbai' },
  { id: 7, title: 'Serene Kids Bedroom', category: 'Bedroom', image: 'https://images.unsplash.com/photo-1617104551722-3b2d51366400?w=900&q=80', location: 'Goregaon, Mumbai' },
  { id: 8, title: '4BHK Complete Renovation', category: 'Renovation', image: 'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=900&q=80', location: 'Worli, Mumbai' },
  { id: 9, title: 'Premium 2BHK Full Home', category: 'Full Home', image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=900&q=80', location: 'Kandivali, Mumbai' },
  { id: 10, title: 'Heritage Home Renovation', category: 'Renovation', image: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=900&q=80', location: 'Dadar, Mumbai' },
  { id: 11, title: 'Scandinavian Living Room', category: 'Living Room', image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=900&q=80', location: 'Versova, Mumbai' },
  { id: 12, title: 'Elegant Master Suite', category: 'Bedroom', image: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?w=900&q=80', location: 'Santacruz, Mumbai' },
]

export default function Portfolio() {
  const [active, setActive] = useState('All')

  const filtered = active === 'All' ? projects : projects.filter(p => p.category === active)

  return (
    <main>
      {/* ── PAGE HERO ── */}
      <div className="page-hero">
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <SectionReveal className="text-center">
            <span className="section-label" style={{ color: 'var(--gold)' }}>Our Portfolio</span>
            <h1 className="display-lg" style={{ color: 'var(--gold-light)', maxWidth: 600, margin: '0 auto' }}>
              Spaces We've Brought to Life
            </h1>
            <div className="divider divider-center" style={{ background: 'linear-gradient(90deg, var(--bronze), var(--gold))' }} />
            <p style={{ color: 'rgba(255,255,255,0.7)', maxWidth: 480, margin: '0 auto', fontSize: '0.98rem', lineHeight: 1.72 }}>
              A curated collection of our finest residential interior design and renovation projects across Mumbai.
            </p>
          </SectionReveal>
        </div>
      </div>

      {/* ── PORTFOLIO GRID ── */}
      <section className="section">
        <div className="container">
          {/* Filter Bar */}
          <SectionReveal>
            <div className="filter-bar">
              {categories.map((cat) => (
                <button
                  key={cat}
                  className={`filter-btn ${active === cat ? 'active' : ''}`}
                  onClick={() => setActive(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </SectionReveal>

          {/* Grid */}
          <div className="portfolio-full-grid">
            {filtered.map((p, i) => (
              <SectionReveal key={p.id} delay={i * 40}>
                <div className="portfolio-full-card">
                  <img src={p.image} alt={p.title} loading="lazy" />
                  <div className="portfolio-full-overlay">
                    <h3>{p.title}</h3>
                    <span style={{ marginBottom: 6 }}>{p.category}</span>
                    <span style={{ fontSize: '0.76rem', color: 'rgba(255,255,255,0.55)', letterSpacing: '0.10em', textTransform: 'uppercase' }}>
                      {p.location}
                    </span>
                  </div>
                </div>
              </SectionReveal>
            ))}
          </div>

          {filtered.length === 0 && (
            <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--text-muted)' }}>
              No projects in this category yet.
            </div>
          )}
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="section section-warm">
        <div className="container">
          <SectionReveal className="text-center">
            <span className="section-label">Start Your Project</span>
            <h2 className="display-lg" style={{ marginBottom: 12 }}>Love What You See?</h2>
            <div className="divider divider-center" />
            <p className="body-lg" style={{ maxWidth: 500, margin: '0 auto 36px' }}>
              Let's create something beautiful for your home. Book a consultation to discuss your vision.
            </p>
            <a href="/book-consultation" className="btn btn-primary">
              Book Free Consultation
            </a>
          </SectionReveal>
        </div>
      </section>
    </main>
  )
}
