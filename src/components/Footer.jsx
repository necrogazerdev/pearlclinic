import Logo from './Logo'
import Icon from './Icon'

const serviceLinks = ['Pembersihan Karang', 'Bleaching', 'Tambal Gigi', 'Behel / Ortodonti', 'Gigi Anak', 'Pencabutan Gigi']
const infoLinks = ['Tentang Kami', 'Tim Dokter', 'Blog Kesehatan', 'FAQ', 'Karir']

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-brand">
          <Logo footer />
          <p>Klinik gigi keluarga terpercaya di Tangerang Selatan. Melayani dengan sepenuh hati sejak 2010.</p>
          <div className="footer-sosmed">
            <a href="#hero" className="sosmed-btn">ig</a>
            <a href="#hero" className="sosmed-btn">fb</a>
            <a href="#hero" className="sosmed-btn">yt</a>
            <a href="#booking" className="sosmed-btn">wa</a>
          </div>
        </div>
        <div className="footer-col">
          <h4>Layanan</h4>
          <ul>{serviceLinks.map((link) => <li key={link}><a href="#booking">{link}</a></li>)}</ul>
        </div>
        <div className="footer-col">
          <h4>Informasi</h4>
          <ul>{infoLinks.map((link) => <li key={link}><a href={link === 'FAQ' ? '#faq' : '#about'}>{link}</a></li>)}</ul>
        </div>
        <div className="footer-col">
          <h4>Kontak</h4>
          <ul>
            <li><a className="footer-contact-link" href="#hero"><Icon name="location" size={17} /> <span>Jl. Raya Serpong No. 12, Tangerang Selatan</span></a></li>
            <li><a className="footer-contact-link" href="tel:+622112345678"><Icon name="phone" size={17} /> <span>(021) 1234-5678</span></a></li>
            <li><a className="footer-contact-link" href="https://wa.me/6281234567890"><Icon name="whatsapp" size={17} /> <span>0812-3456-7890</span></a></li>
            <li><a className="footer-contact-link" href="mailto:halo@pearlclinic.id"><Icon name="mail" size={17} /> <span>halo@pearlclinic.id</span></a></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 PearlClinic Dental Care. Semua hak dilindungi.</span>
        <span>Frontend-only project for portfolio showcase</span>
      </div>
    </footer>
  )
}
