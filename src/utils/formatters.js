export function formatDate(dateValue) {
  if (!dateValue) return '-'

  return new Intl.DateTimeFormat('id-ID', {
    weekday: 'long',
    day: '2-digit',
    month: 'long',
    year: 'numeric'
  }).format(new Date(`${dateValue}T00:00:00`))
}

export function getTodayISO() {
  return new Date().toISOString().split('T')[0]
}

export function buildWhatsAppUrl(appointment) {
  const clinicNumber = '6281234567890'
  const message = [
    'Halo PearlClinic, saya ingin konfirmasi appointment:',
    '',
    `Nama: ${appointment.patient.name}`,
    `WhatsApp: ${appointment.patient.whatsapp}`,
    `Email: ${appointment.patient.email}`,
    `Pasien: ${appointment.patient.patientFor}`,
    `Kategori: ${appointment.category.title}`,
    `Layanan: ${appointment.service.name}`,
    `Tanggal: ${formatDate(appointment.schedule.date)}`,
    `Waktu: ${appointment.schedule.time} WIB`,
    `Dokter: ${appointment.doctor.name}`,
    appointment.patient.notes ? `Catatan: ${appointment.patient.notes}` : '',
    '',
    'Mohon bantu konfirmasi jadwalnya. Terima kasih.'
  ].filter(Boolean).join('\n')

  return `https://wa.me/${clinicNumber}?text=${encodeURIComponent(message)}`
}
