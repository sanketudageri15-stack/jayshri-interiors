import React from 'react'
import { Link } from 'react-router-dom'
import { Phone, Mail, MessageCircle, MapPin, Instagram, Facebook } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          {/* Brand */}
          <div>
            <div className="footer-brand-name">Jayshri <span>Interiors</span></div>
            <div className="footer-brand-tag">Architecture & Interior Design</div>
            <p className="footer-desc">
              Creating premium residential interiors that blend timeless elegance with
              functional living. Your dream home, beautifully designed.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <div className="footer-heading">Quick Links</div>
            <div className="footer-links">
              <Link to="/"                  className="footer-link">Home</Link>
              <Link to="/about"             className="footer-link">About Us</Link>
              <Link to="/portfolio"         className="footer-link">Portfolio</Link>
              <Link to="/contact"           className="footer-link">Contact</Link>
              <Link to="/book-consultation" className="footer-link">Book Consultation</Link>
            </div>
          </div>

          {/* Services */}
          <div>
            <div className="footer-heading">Services</div>
            <div className="footer-links">
              <span className="footer-link">Home Interiors</span>
              <span className="footer-link">Modular Kitchen</span>
              <span className="footer-link">Living Room Design</span>
              <span className="footer-link">Bedroom Design</span>
              <span className="footer-link">Space Planning</span>
              <span className="footer-link">Renovation</span>
            </div>
          </div>

          {/* Contact */}
          <div>
            <div className="footer-heading">Contact Us</div>

            <div className="footer-contact-item">
              <Phone size={16} className="footer-contact-icon" />
              <div className="footer-contact-text">
                <a href="tel:7021901730">+91 70219 01730</a>
              </div>
            </div>

            <div className="footer-contact-item">
              <MessageCircle size={16} className="footer-contact-icon" />
              <div className="footer-contact-text">
                <a
                  href="https://wa.me/917021901730"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp Us
                </a>
              </div>
            </div>

            <div className="footer-contact-item">
              <Mail size={16} className="footer-contact-icon" />
              <div className="footer-contact-text">
                <a href="mailto:jayshriinteriors7@gmail.com">
                  jayshriinteriors7@gmail.com
                </a>
              </div>
            </div>

            <div className="footer-contact-item">
              <MapPin size={16} className="footer-contact-icon" />
              <div className="footer-contact-text">Mumbai, Maharashtra, India</div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Jayshri Interiors. All rights reserved.</span>
          <span>Crafted with care for premium living</span>
        </div>
      </div>
    </footer>
  )
}
