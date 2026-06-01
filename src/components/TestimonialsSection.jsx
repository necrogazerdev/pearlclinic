import { testimonials } from '../data/testimonials'

export default function TestimonialsSection() {
  return (
    <section id="testimoni" className="section testimonials-section">
      <div className="section-header centered fade-up">
        <p className="section-label">Testimoni</p>
        <h2 className="section-title">Apa kata <em>keluarga</em> kami?</h2>
      </div>
      <div className="testi-grid">
        {testimonials.map((item) => (
          <article className="testi-card fade-up" key={item.id}>
            <div className="testi-stars">★★★★★</div>
            <p className="testi-quote">“{item.quote}”</p>
            <div className="testi-author">
              <div className={`testi-avatar ${item.colorClass}`}>{item.initials}</div>
              <div>
                <div className="testi-name">{item.name}</div>
                <div className="testi-role">{item.role}</div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
