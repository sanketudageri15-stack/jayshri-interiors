import React, { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import SectionReveal from './SectionReveal'

const faqs = [
  {
    question: 'What services does Jayshri Interiors provide?',
    answer:
      'Jayshri Interiors provides premium residential interior design, modular kitchen design, bedroom interiors, living room design, space planning, furniture selection, false ceiling, lighting, and complete home interior solutions.',
  },
  {
    question: 'Do you provide complete home interior design?',
    answer:
      'Yes, we provide complete home interior design from planning to final execution. We help with layout, materials, colors, furniture, lighting, and finishing details to create a beautiful and functional home.',
  },
  {
    question: 'Can I book a consultation before starting the project?',
    answer:
      'Yes, you can book a consultation to discuss your requirements, budget, design ideas, and timeline. After understanding your needs, we suggest the best design approach for your home.',
  },
  {
    question: 'Do you design modular kitchens and wardrobes?',
    answer:
      'Yes, we design modular kitchens, wardrobes, storage units, TV units, and other custom furniture based on your space, style, and daily usage needs.',
  },
  {
    question: 'How long does an interior project usually take?',
    answer:
      'The timeline depends on the size of the project and the amount of work required. A single room may take less time, while a complete home interior project can take several weeks depending on design, material selection, and execution.',
  },
  {
    question: 'Can you work according to my budget?',
    answer:
      'Yes, we suggest design solutions according to your budget while maintaining quality, comfort, and a premium look.',
  },
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0)

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section className="faq-home-section">
      <div className="container">
        <SectionReveal className="text-center">
          <span className="section-label">Questions & Answers</span>

          <h2 className="display-lg">
            Frequently Asked <em>Questions</em>
          </h2>

          <div className="divider divider-center" />

          <p className="body-lg faq-home-subtitle">
            Clear answers about our interior design process, consultation,
            services, and complete home interior solutions.
          </p>
        </SectionReveal>

        <SectionReveal delay={100}>
          <div className="faq-home-list">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className={`faq-home-card ${
                  openIndex === index ? 'active' : ''
                }`}
              >
                <button
                  type="button"
                  className="faq-home-question"
                  onClick={() => toggleFAQ(index)}
                >
                  <span>{faq.question}</span>
                  <ChevronDown size={20} className="faq-home-icon" />
                </button>

                <div className="faq-home-answer">
                  <p>{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </SectionReveal>
      </div>
    </section>
  )
}