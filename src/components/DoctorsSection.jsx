import { useState } from 'react'
import { doctors } from '../data/doctors'

export default function DoctorsSection() {
  const [selectedDoctor, setSelectedDoctor] = useState(null)

  return (
    <section id="dokter" className="section doctors-section">
      <div className="section-header">
        <p className="section-label">Tim Dokter</p>
        <h2 className="section-title">
          Ditangani langsung oleh<br />
          dokter <em>spesialis</em> kami
        </h2>
        <p className="section-sub">
          Setiap dokter kami memiliki spesialisasi tersendiri untuk memastikan kamu mendapat penanganan yang tepat.
        </p>
      </div>

      <div className="doctor-grid">
        {doctors.map((doctor) => (
          <article className="doctor-card fade-up" key={doctor.id}>
            <div className="doctor-media">
              {doctor.image ? (
                <img src={doctor.image} alt={doctor.name} style={{ objectPosition: doctor.imagePosition || 'center top' }} />
              ) : (
                <div className="doctor-placeholder">{doctor.shortName}</div>
              )}
            </div>

            <div className="doctor-body">
              <h3 className="doctor-name">{doctor.name}</h3>
              <p className="doctor-specialist">
                {doctor.specialist} · {doctor.experience}
              </p>

              <div className="doctor-rating">
                <span className="stars">★★★★★</span>
                <span>
                  {doctor.rating} ({doctor.reviews} ulasan)
                </span>
              </div>

              <div className="doctor-card-footer">
                <span className={`doctor-status ${doctor.status}`}>
                  {doctor.statusLabel}
                </span>

                <button
                  type="button"
                  className="doctor-detail-btn"
                  onClick={() => setSelectedDoctor(doctor)}
                >
                  Cek Selengkapnya
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      {selectedDoctor && (
        <div className="doctor-modal-backdrop" onClick={() => setSelectedDoctor(null)}>
          <div className="doctor-modal" onClick={(event) => event.stopPropagation()}>
            <button
              type="button"
              className="doctor-modal-close"
              onClick={() => setSelectedDoctor(null)}
              aria-label="Tutup detail dokter"
            >
              ×
            </button>

            <div className="doctor-modal-media">
              <img src={selectedDoctor.image} alt={selectedDoctor.name} style={{ objectPosition: selectedDoctor.imagePosition || 'center top' }} />
            </div>

            <div className="doctor-modal-content">
              <p className="section-label">Detail Dokter</p>
              <h3>{selectedDoctor.name}</h3>
              <p className="doctor-modal-specialist">
                {selectedDoctor.specialist} · {selectedDoctor.experience}
              </p>

              <div className="doctor-rating">
                <span className="stars">★★★★★</span>
                <span>
                  {selectedDoctor.rating} ({selectedDoctor.reviews} ulasan)
                </span>
              </div>

              <p className="doctor-modal-bio">{selectedDoctor.bio}</p>

              <div className="doctor-modal-info">
                <strong>Jadwal Praktik</strong>
                <span>{selectedDoctor.schedule}</span>
              </div>

              <a
                href="#booking"
                className="btn-primary doctor-modal-cta"
                onClick={() => setSelectedDoctor(null)}
              >
                Buat Janji dengan Dokter Ini
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}