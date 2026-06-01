import React, { useState, useEffect, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

const slides = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1800&q=85&auto=format',
    alt: 'Premium living room interior',
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1616137466211-f939a420be84?w=1800&q=85&auto=format',
    alt: 'Luxury bedroom design',
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1800&q=85&auto=format',
    alt: 'Modern modular kitchen',
  },
  {
    id: 4,
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1800&q=85&auto=format',
    alt: 'Elegant dining space',
  },
]

export default function HeroSlider() {
  const [current, setCurrent] = useState(0)
  const [loaded, setLoaded] = useState({})

  const next = useCallback(() => {
    setCurrent((c) => (c + 1) % slides.length)
  }, [])

  useEffect(() => {
    const timer = setInterval(next, 6000)
    return () => clearInterval(timer)
  }, [next])

  const handleLoad = (id) => setLoaded((p) => ({ ...p, [id]: true }))

  return (
    <section className="hero">
      {slides.map((slide, i) => (
        <div key={slide.id} className={`hero-slide ${i === current ? 'active' : ''}`}>
          <img
            src={slide.image}
            alt={slide.alt}
            onLoad={() => handleLoad(slide.id)}
            loading={i === 0 ? 'eager' : 'lazy'}
          />
        </div>
      ))}

      <div className="hero-overlay" />

      <div className="hero-content">
        <div className="hero-tag">Jayshri Interiors</div>

        <h1 className="hero-heading">
          Designing <em>Elegant</em> Homes<br />
          With Timeless Interiors
        </h1>

        <p className="hero-sub">
          Premium residential interiors, modular spaces, and personalized design
          solutions by Jayshri Interiors.
        </p>

        <div className="hero-ctas">
          <Link to="/book-consultation" className="btn btn-primary">
            Book Consultation
            <ArrowRight size={16} />
          </Link>
          <Link to="/portfolio" className="btn btn-outline">
            View Portfolio
          </Link>
        </div>
      </div>

      <div className="hero-dots">
        {slides.map((_, i) => (
          <button
            key={i}
            className={`hero-dot ${i === current ? 'active' : ''}`}
            onClick={() => setCurrent(i)}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>

      <div className="hero-scroll" aria-hidden="true">Scroll</div>
    </section>
  )
}
