import { useState } from 'react'
import { faqs } from '../data/faqs'

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section id="faq" className="section faq-section">
      <div className="section-header centered fade-up">
        <p className="section-label">FAQ</p>
        <h2 className="section-title">Pertanyaan yang<br />sering ditanyakan</h2>
      </div>
      <div className="faq-wrap fade-up">
        {faqs.map((faq, index) => {
          const isOpen = openIndex === index
          return (
            <article className={`faq-item ${isOpen ? 'open' : ''}`} key={faq.question}>
              <button className="faq-q" type="button" onClick={() => setOpenIndex(isOpen ? -1 : index)} aria-expanded={isOpen}>
                {faq.question}
                <span className="faq-plus" aria-hidden="true">+</span>
              </button>
              <div className="faq-a">
                <p>{faq.answer}</p>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
