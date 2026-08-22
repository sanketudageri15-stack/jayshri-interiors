import React, { useState, useEffect, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

import hero1 from '../assets/hero/hero-1.png'

const slides = [
  {
    id: 1,
    image: hero1,
    alt: 'Jayshri Interiors premium residential living room',
  },
  {
    id: 2,
    image:
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1800&q=85&auto=format',
    alt: 'Premium living room interior',
  },
  {
    id: 3,
    image:
      'https://images.unsplash.com/photo-1616137466211-f939a420be84?w=1800&q=85&auto=format',
    alt: 'Luxury bedroom design',
  },
]

export default function HeroSlider() {
  const [current, setCurrent] = useState(0)

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % slides.length)
  }, [])

  useEffect(() => {
    const timer = setInterval(next, 4500)

    return () => clearInterval(timer)
  }, [next])

  return (
    <section className="hero">
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`hero-slide ${index === current ? 'active' : ''}`}
        >
          <img
            src={slide.image}
            alt={slide.alt}
            loading={index === 0 ? 'eager' : 'lazy'}
          />
        </div>
      ))}

      <div className="hero-overlay" />

      <div className="hero-content">
        <div className="hero-tag">Jayshri Interiors</div>

        <h1 className="hero-heading">
          Designing <em>Elegant</em> Homes
          <br />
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
    </section>
  )
}