import React from 'react'
import SectionReveal from '../components/SectionReveal'

const projects = [
  {
    id: 1,
    number: '01',
    location: 'Bandra',
    city: 'Mumbai',
    slug: 'bandra',
    title: 'Contemporary Residence',
    category: 'Full Home Interior',
    image:
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200&q=85',
  },
  {
    id: 2,
    number: '02',
    location: 'Andheri',
    city: 'Mumbai',
    slug: 'andheri',
    title: 'Modern Family Home',
    category: 'Residential Interior',
    image:
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=85',
  },
  {
    id: 3,
    number: '03',
    location: 'Powai',
    city: 'Mumbai',
    slug: 'powai',
    title: 'Refined Urban Living',
    category: 'Luxury Interior',
    image:
      'https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=1200&q=85',
  },
  {
    id: 4,
    number: '04',
    location: 'Thane',
    city: 'Mumbai',
    slug: 'thane',
    title: 'Warm Minimal Residence',
    category: 'Full Home Interior',
    image:
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1200&q=85',
  },
  {
    id: 5,
    number: '05',
    location: 'Juhu',
    city: 'Mumbai',
    slug: 'juhu',
    title: 'Elegant Coastal Home',
    category: 'Premium Residence',
    image:
      'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=1200&q=85',
  },
]

export default function Portfolio() {
  return (
    <main
      style={{
        background: '#f4f0e8',
        color: '#29221f',
        overflow: 'hidden',
      }}
    >
      {/* =====================================================
          PORTFOLIO HERO
      ====================================================== */}

      <section
        style={{
          background: '#30221b',
          color: '#f4ead7',
          padding: '85px 24px 78px',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Decorative circles */}
        <div
          style={{
            position: 'absolute',
            width: '420px',
            height: '420px',
            border: '1px solid rgba(201,164,103,0.15)',
            borderRadius: '50%',
            right: '-140px',
            top: '-180px',
            pointerEvents: 'none',
          }}
        />

        <div
          style={{
            position: 'absolute',
            width: '280px',
            height: '280px',
            border: '1px solid rgba(201,164,103,0.10)',
            borderRadius: '50%',
            right: '-70px',
            top: '-110px',
            pointerEvents: 'none',
          }}
        />

        <div
          style={{
            maxWidth: '1180px',
            margin: '0 auto',
            position: 'relative',
            zIndex: 2,
          }}
        >
          <SectionReveal>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1.25fr',
                gap: '70px',
                alignItems: 'end',
              }}
            >
              {/* LEFT */}
              <div>
                <div
                  style={{
                    fontSize: '11px',
                    letterSpacing: '0.28em',
                    textTransform: 'uppercase',
                    color: '#c3a16b',
                    marginBottom: '20px',
                    fontWeight: 600,
                  }}
                >
                  Our Portfolio
                </div>

                <h1
                  style={{
                    fontFamily:
                      'Cormorant Garamond, Georgia, serif',
                    fontSize: 'clamp(46px, 6vw, 78px)',
                    lineHeight: 0.98,
                    fontWeight: 400,
                    margin: 0,
                    letterSpacing: '-0.045em',
                  }}
                >
                  Spaces
                  <br />
                  <span style={{ color: '#c9aa78' }}>
                    we've created.
                  </span>
                </h1>
              </div>

              {/* RIGHT */}
              <div style={{ paddingBottom: '4px' }}>
                <p
                  style={{
                    margin: 0,
                    maxWidth: '520px',
                    fontSize: '16px',
                    lineHeight: 1.8,
                    color: 'rgba(244,234,215,0.72)',
                  }}
                >
                  A curated collection of residential interiors designed
                  around the people who live in them — from refined
                  apartments to complete family residences across Mumbai.
                </p>

                <div
                  style={{
                    width: '58px',
                    height: '1px',
                    background: '#c3a16b',
                    marginTop: '26px',
                  }}
                />
              </div>
            </div>
          </SectionReveal>
        </div>

        {/* Curved bottom */}
        <div
          style={{
            position: 'absolute',
            bottom: '-1px',
            left: '-5%',
            width: '110%',
            height: '38px',
            background: '#f4f0e8',
            borderRadius: '50% 50% 0 0',
          }}
        />
      </section>

      {/* =====================================================
          SELECTED WORK INTRO
      ====================================================== */}

      <section
        style={{
          padding: '75px 24px 55px',
          background: '#f4f0e8',
        }}
      >
        <div
          style={{
            maxWidth: '1180px',
            margin: '0 auto',
          }}
        >
          <SectionReveal>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '0.55fr 1.45fr',
                gap: '55px',
                alignItems: 'end',
              }}
            >
              {/* LEFT LABEL */}
              <div>
                <div
                  style={{
                    fontSize: '11px',
                    letterSpacing: '0.28em',
                    textTransform: 'uppercase',
                    color: '#a27c45',
                    fontWeight: 600,
                    marginBottom: '20px',
                  }}
                >
                  Selected Work
                </div>

                <div
                  style={{
                    fontSize: '12px',
                    letterSpacing: '0.16em',
                    color: '#a99176',
                  }}
                >
                  05 LOCATIONS
                </div>
              </div>

              {/* RIGHT CONTENT */}
              <div>
                <h2
                  style={{
                    fontSize: 'clamp(40px, 5.2vw, 70px)',
                    lineHeight: 1,
                    letterSpacing: '-0.055em',
                    fontWeight: 400,
                    margin: 0,
                    maxWidth: '760px',
                  }}
                >
                  Designed around
                  <br />
                  <span style={{ color: '#9d7950' }}>
                    the way you live.
                  </span>
                </h2>

                <p
                  style={{
                    margin: '24px 0 0',
                    maxWidth: '650px',
                    fontSize: '15px',
                    lineHeight: 1.8,
                    color: '#8c7b6d',
                  }}
                >
                  From intimate apartments to expansive family residences,
                  every space is designed with a balance of character,
                  functionality and timeless elegance.
                </p>
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* =====================================================
          PROJECTS
      ====================================================== */}

      <section
        style={{
          padding: '20px 24px 100px',
          background: '#f4f0e8',
        }}
      >
        <div
          style={{
            maxWidth: '1180px',
            margin: '0 auto',
          }}
        >
          {projects.map((project, index) => (
            <SectionReveal
              key={project.id}
              delay={index * 80}
            >
              <a
                href={`/portfolio/${project.slug}`}
                aria-label={`View ${project.location} project`}
                style={{
                  display: 'block',
                  color: 'inherit',
                  textDecoration: 'none',
                }}
              >
                <article
                  className="portfolio-clickable-project"
                  style={{
                    borderTop: '1px solid rgba(92,72,54,0.20)',
                    padding: '42px 0',
                    cursor: 'pointer',
                    position: 'relative',
                    transition:
                      'transform 0.55s cubic-bezier(.2,.7,.2,1), padding 0.55s cubic-bezier(.2,.7,.2,1)',
                  }}
                >
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '100px 1fr 1.25fr',
                      gap: '35px',
                      alignItems: 'center',
                    }}
                  >
                    {/* NUMBER */}
                    <div className="portfolio-project-number">
                      <div
                        style={{
                          fontSize: '12px',
                          letterSpacing: '0.18em',
                          color: '#b08c5b',
                          marginBottom: '8px',
                          transition:
                            'transform 0.45s ease, color 0.45s ease',
                        }}
                      >
                        {project.number}
                      </div>

                      <div
                        style={{
                          fontSize: '10px',
                          letterSpacing: '0.18em',
                          textTransform: 'uppercase',
                          color: '#9b8a79',
                        }}
                      >
                        Project
                      </div>
                    </div>

                    {/* PROJECT DETAILS */}
                    <div className="portfolio-project-details">
                      <div
                        style={{
                          fontSize: '11px',
                          letterSpacing: '0.20em',
                          textTransform: 'uppercase',
                          color: '#a17e50',
                          marginBottom: '9px',
                        }}
                      >
                        {project.city}
                      </div>

                      <h3
                        className="portfolio-project-location"
                        style={{
                          margin: 0,
                          fontFamily:
                            'Cormorant Garamond, Georgia, serif',
                          fontSize: 'clamp(30px, 3.1vw, 46px)',
                          fontWeight: 400,
                          letterSpacing: '-0.035em',
                          lineHeight: 1.05,
                          transition:
                            'color 0.45s ease, transform 0.45s cubic-bezier(.2,.7,.2,1)',
                        }}
                      >
                        {project.location}
                      </h3>

                      <p
                        style={{
                          margin: '11px 0 0',
                          fontSize: '14px',
                          color: '#8b7968',
                          transition: 'color 0.4s ease',
                        }}
                      >
                        {project.title}
                      </p>

                      <div
                        style={{
                          marginTop: '14px',
                          fontSize: '10px',
                          letterSpacing: '0.16em',
                          textTransform: 'uppercase',
                          color: '#a9947d',
                        }}
                      >
                        {project.category}
                      </div>
                    </div>

                    {/* PROJECT IMAGE */}
                    <div
                      className="portfolio-project-image"
                      style={{
                        position: 'relative',
                        overflow: 'hidden',
                        borderRadius: '3px',
                        height: '255px',
                        background: '#ddd4c7',
                      }}
                    >
                      <img
                        src={project.image}
                        alt={`${project.title} - ${project.location}`}
                        loading="lazy"
                        style={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                          display: 'block',
                          transition:
                            'transform 0.9s cubic-bezier(.2,.7,.2,1), filter 0.7s ease',
                        }}
                      />

                      {/* Premium image overlay */}
                      <div
                        className="portfolio-project-overlay"
                        style={{
                          position: 'absolute',
                          inset: 0,
                          background:
                            'linear-gradient(135deg, rgba(48,34,27,0.16), rgba(48,34,27,0.02) 55%, rgba(48,34,27,0.25))',
                          opacity: 0,
                          transition: 'opacity 0.6s ease',
                          pointerEvents: 'none',
                        }}
                      />

                      {/* Arrow */}
                      <div
                        className="portfolio-project-arrow"
                        style={{
                          position: 'absolute',
                          bottom: '14px',
                          right: '14px',
                          width: '42px',
                          height: '42px',
                          borderRadius: '50%',
                          background: 'rgba(244,240,232,0.94)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '18px',
                          color: '#30221b',
                          transition:
                            'transform 0.55s cubic-bezier(.2,.7,.2,1), background 0.4s ease',
                        }}
                      >
                        ↗
                      </div>
                    </div>
                  </div>
                </article>
              </a>
            </SectionReveal>
          ))}
        </div>
      </section>

      {/* =====================================================
          CTA
      ====================================================== */}

      <section
        style={{
          background: '#30221b',
          color: '#f4ead7',
          padding: '90px 24px',
          textAlign: 'center',
        }}
      >
        <div
          style={{
            maxWidth: '700px',
            margin: '0 auto',
          }}
        >
          <SectionReveal>
            <div
              style={{
                fontSize: '11px',
                letterSpacing: '0.25em',
                textTransform: 'uppercase',
                color: '#c3a16b',
                marginBottom: '20px',
              }}
            >
              Start Your Project
            </div>

            <h2
              style={{
                fontWeight: 400,
                fontSize: 'clamp(40px, 5vw, 66px)',
                lineHeight: 1,
                margin: '0 0 20px',
                letterSpacing: '-0.04em',
              }}
            >
              Let's create
              <br />
              something beautiful.
            </h2>

            <p
              style={{
                maxWidth: '500px',
                margin: '0 auto 32px',
                color: 'rgba(244,234,215,0.68)',
                lineHeight: 1.8,
              }}
            >
              Tell us about your home, your ideas and the way you want
              to live. We'll take it from there.
            </p>

            <a
              href="/book-consultation"
              className="btn btn-primary"
            >
              Book Free Consultation
            </a>
          </SectionReveal>
        </div>
      </section>

      {/* =====================================================
          PREMIUM PROJECT HOVER ANIMATION
      ====================================================== */}

      <style>
        {`
          .portfolio-clickable-project {
            overflow: hidden;
          }

          .portfolio-clickable-project::before {
            content: '';
            position: absolute;
            left: 0;
            top: 0;
            width: 0;
            height: 1px;
            background: #b08c5b;
            transition: width 0.7s cubic-bezier(.2,.7,.2,1);
          }

          .portfolio-clickable-project:hover::before {
            width: 100%;
          }

          .portfolio-clickable-project:hover {
            transform: translateX(8px);
          }

          .portfolio-clickable-project:hover
          .portfolio-project-image img {
            transform: scale(1.055);
            filter: brightness(0.88);
          }

          .portfolio-clickable-project:hover
          .portfolio-project-overlay {
            opacity: 1;
          }

          .portfolio-clickable-project:hover
          .portfolio-project-location {
            color: #9d7950;
            transform: translateX(5px);
          }

          .portfolio-clickable-project:hover
          .portfolio-project-number > div:first-child {
            transform: translateX(5px);
            color: #9d7950;
          }

          .portfolio-clickable-project:hover
          .portfolio-project-arrow {
            transform: translate(3px, -3px) rotate(8deg);
            background: #c3a16b;
          }

          /* Desktop only — keeps mobile comfortable */
          @media (min-width: 761px) {
            .portfolio-clickable-project {
              padding-left: 0;
              padding-right: 0;
            }

            .portfolio-clickable-project:hover {
              padding-left: 8px;
              padding-right: 8px;
            }
          }

          @media (max-width: 760px) {
            .portfolio-clickable-project:hover {
              transform: none;
            }

            .portfolio-clickable-project:hover
            .portfolio-project-image img {
              transform: scale(1.035);
            }

            .portfolio-clickable-project:hover
            .portfolio-project-location {
              transform: none;
            }

            .portfolio-project-arrow {
              width: 38px !important;
              height: 38px !important;
            }
          }

          @media (max-width: 900px) {
            main section > div {
              max-width: 100%;
            }
          }

          @media (max-width: 760px) {
            main section {
              padding-left: 20px !important;
              padding-right: 20px !important;
            }

            main section:first-child {
              padding-top: 70px !important;
              padding-bottom: 65px !important;
            }

            main section:first-child > div > div > div {
              grid-template-columns: 1fr !important;
              gap: 35px !important;
            }

            main section:nth-of-type(2) {
              padding-top: 60px !important;
              padding-bottom: 45px !important;
            }

            main section:nth-of-type(2) > div > div > div {
              grid-template-columns: 1fr !important;
              gap: 30px !important;
            }

            main section:nth-of-type(3) article > div {
              grid-template-columns: 45px 1fr !important;
              gap: 18px !important;
            }

            main section:nth-of-type(3) article > div > div:nth-child(3) {
              grid-column: 1 / -1;
            }

            main section:nth-of-type(3) article > div > div:nth-child(3) {
              height: 220px !important;
            }

            main h1 {
              font-size: 50px !important;
            }

            main h2 {
              font-size: 43px !important;
            }
          }

          @media (max-width: 480px) {
            main h1 {
              font-size: 43px !important;
            }

            main h2 {
              font-size: 38px !important;
            }

            main section:nth-of-type(3) article {
              padding: 32px 0 !important;
            }

            main section:nth-of-type(3) article > div {
              grid-template-columns: 38px 1fr !important;
              gap: 12px !important;
            }

            main section:nth-of-type(3) article > div > div:nth-child(3) {
              height: 190px !important;
            }
          }
        `}
      </style>
    </main>
  )
}