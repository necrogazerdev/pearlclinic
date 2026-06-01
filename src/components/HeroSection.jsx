import Icon from './Icon'
import HeroImage from '../assets/hero-image.jpg'

export default function HeroSection() {
  return (
    <section id="hero" className="hero-section">
      <div className="hero-left fade-up">
        <h1 className="hero-title">Senyum <em>Sehat</em><br />untuk Seluruh<br />Keluarga</h1>
        <p className="hero-sub">
          Perawatan gigi profesional yang nyaman, terjangkau, dan ramah untuk semua usia — dari si kecil hingga orang tua.
        </p>
        <div className="hero-actions">
          <a href="#booking" className="btn-primary">Buat Janji Sekarang</a>
          <a href="#about" className="btn-secondary">Lihat Layanan</a>
        </div>
      </div>

      <div className="hero-right">
        <img
          className="hero-image"
          src={HeroImage}
          alt="Dokter gigi sedang merawat pasien di PearlClinic"
        />
      </div>

      <div className="hero-infobar">
        <a className="infobar-item" href="mailto:halo@pearlclinic.id">
          <span className="infobar-icon" aria-hidden="true"><Icon name="mail" /></span>
          <span>
            <span className="infobar-title">Hubungi Kami</span>
            <span className="infobar-detail">(021) 1234-5678<br />halo@pearlclinic.id</span>
            <span className="infobar-link">Kirim Email →</span>
          </span>
        </a>
        <div className="infobar-item">
          <span className="infobar-icon" aria-hidden="true"><Icon name="clock" /></span>
          <span>
            <span className="infobar-title">Jam Buka</span>
            <span className="infobar-detail"><strong>Sen–Jum:</strong> 08.00 – 20.00<br /><strong>Sabtu:</strong> 08.00 – 17.00 · <strong>Minggu:</strong> 10.00 – 15.00</span>
          </span>
        </div>
        <a className="infobar-item" href="#booking">
          <span className="infobar-icon" aria-hidden="true"><Icon name="calendar" /></span>
          <span>
            <span className="infobar-title">Booking Online</span>
            <span className="infobar-detail">Pilih kategori, layanan, jadwal, dan dokter langsung dari website.</span>
            <span className="infobar-link">Mulai booking →</span>
          </span>
        </a>
      </div>
    </section>
  )
}
