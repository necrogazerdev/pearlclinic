import Icon from './Icon'
import AboutUsImage from '../assets/images/about-us-image.png'
import { services } from '../data/services'

export default function AboutSection() {
  return (
    <section id="about" className="section about-section">
      <div className="about-grid">
        <div className="about-content fade-up">
          <p className="section-label">Tentang Kami</p>
          <h2 className="section-title">
            Berdiri sejak 2010,<br />
            melayani dengan <em>sepenuh hati</em>
          </h2>

          <p className="section-text">
            PearlClinic Dental Care hadir sejak 2010 melalui visi drg. Monica Gabriela, Sp.Ort untuk membuat perawatan gigi terasa lebih nyaman, tenang, dan mudah diakses oleh seluruh anggota keluarga.
          </p>
          <p className="section-text">
            Dengan dukungan tim dokter berpengalaman, pelayanan yang ramah, dan peralatan modern, PearlClinic telah dipercaya oleh lebih dari 12.000 pasien keluarga di wilayah Tangerang Selatan.
          </p>

          <div className="about-stat-row" aria-label="Clinic statistics">
            <div className="about-stat"><strong>14+</strong><span>Tahun berpengalaman</span></div>
            <div className="about-stat"><strong>12K+</strong><span>Pasien dilayani</span></div>
            <div className="about-stat"><strong>8</strong><span>Dokter spesialis</span></div>
          </div>

          <div className="visi-misi">
            <div className="vm-item">
              <div className="vm-label">Visi</div>
              <div className="vm-text">Menjadi klinik gigi keluarga terpercaya yang memberikan pengalaman perawatan nyaman untuk setiap generasi.</div>
            </div>
            <div className="vm-item">
              <div className="vm-label">Misi</div>
              <div className="vm-text">Memberikan pelayanan gigi berkualitas dengan pendekatan humanis, harga transparan, dan lingkungan yang ramah untuk anak maupun dewasa.</div>
            </div>
          </div>
        </div>

        <div className="about-visual fade-up" aria-hidden="true">
          <img src={AboutUsImage} alt="Dokter PearlClinic" className="about-image" />
        </div>
      </div>

      <div className="about-services fade-up">
        <div className="about-services-header">
          <p className="section-label">Layanan Kami</p>
          <h3>Layanan perawatan gigi dengan estimasi harga dan durasi yang jelas</h3>
          <p>Price list ini bersifat estimasi awal agar pasien bisa memahami kisaran biaya dan durasi setiap sesi sebelum membuat appointment.</p>
        </div>

        <div className="service-price-grid">
          {services.map((service) => (
            <article className="service-price-card" key={service.id}>
              <div className="service-price-icon" aria-hidden="true"><Icon name={service.iconKey} /></div>
              <div className="service-price-content">
                <h4>{service.shortName}</h4>
                <p>{service.description}</p>
                <div className="service-price-meta">
                  <span>{service.duration}</span>
                  <strong>{service.price}</strong>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
