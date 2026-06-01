const reasons = [
  {
    title: 'Dokter Bersertifikat & Berpengalaman',
    desc: 'Semua dokter kami berpendidikan spesialis dan terus mengikuti pelatihan terkini untuk memberikan perawatan terbaik.'
  },
  {
    title: 'Ramah Anak & Bebas Rasa Takut',
    desc: 'Ruangan berwarna hangat, dokter terlatih menangani anak, dan pendekatan lembut membuat si kecil nyaman.'
  },
  {
    title: 'Harga Transparan',
    desc: 'Estimasi biaya diberikan sebelum tindakan sehingga pasien bisa mengambil keputusan dengan lebih tenang.'
  },
  {
    title: 'Peralatan Digital Modern',
    desc: 'Rontgen digital, sterilisasi berstandar tinggi, dan rekam medis digital untuk kenyamanan pasien.'
  },
  {
    title: 'Booking Online 24 Jam',
    desc: 'Buat janji kapan saja lewat website dan lanjutkan konfirmasi melalui WhatsApp.'
  },
  {
    title: 'Lokasi Strategis',
    desc: 'Mudah dijangkau di pusat Tangerang Selatan dengan area parkir luas dan akses transportasi umum.'
  }
]

export default function WhyChooseUs() {
  return (
    <section id="kenapa" className="section why-section">
      <div className="section-header fade-up">
        <p className="section-label">Keunggulan Kami</p>
        <h2 className="section-title">Mengapa ribuan keluarga<br />percaya pada <em>PearlClinic?</em></h2>
      </div>
      <div className="kenapa-grid">
        {reasons.map((item, index) => (
          <article className="kenapa-item fade-up" key={item.title}>
            <div className="kenapa-num">{String(index + 1).padStart(2, '0')}</div>
            <h3 className="kenapa-title">{item.title}</h3>
            <p className="kenapa-desc">{item.desc}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
