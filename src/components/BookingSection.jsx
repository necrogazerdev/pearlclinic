import { useMemo, useState } from 'react'
import { serviceCategories } from '../data/serviceCategories'
import { services } from '../data/services'
import { doctors } from '../data/doctors'
import { baseTimeSlots } from '../data/timeSlots'
import { buildWhatsAppUrl, formatDate, getTodayISO } from '../utils/formatters'
import { getAppointments, saveAppointment } from '../utils/bookingStorage'
import Icon from './Icon'

const initialBooking = {
  categoryId: '',
  patient: {
    name: '',
    whatsapp: '',
    email: '',
    patientFor: '',
    notes: ''
  },
  serviceId: '',
  schedule: {
    date: '',
    time: ''
  },
  doctorId: ''
}

const steps = [
  { id: 1, label: 'Kategori' },
  { id: 2, label: 'Data Diri' },
  { id: 3, label: 'Layanan' },
  { id: 4, label: 'Jadwal' },
  { id: 5, label: 'Dokter' },
  { id: 6, label: 'Review' }
]

function isValidEmail(email) {
  return /^\S+@\S+\.\S+$/.test(email)
}

function isValidWhatsapp(number) {
  return /^(\+?62|0)8[0-9]{7,13}$/.test(number.replace(/\s|-/g, ''))
}

function createId() {
  return `PC-${Date.now().toString(36).toUpperCase()}`
}

export default function BookingSection() {
  const [step, setStep] = useState(1)
  const [booking, setBooking] = useState(initialBooking)
  const [errors, setErrors] = useState({})
  const [successAppointment, setSuccessAppointment] = useState(null)
  const [savedAppointments, setSavedAppointments] = useState(() => getAppointments().slice(0, 3))

  const selectedCategory = serviceCategories.find((item) => item.id === booking.categoryId)
  const categoryServices = services.filter((service) => service.categoryId === booking.categoryId)
  const selectedService = services.find((item) => item.id === booking.serviceId)

  const filteredDoctors = useMemo(() => {
    if (!selectedService) return doctors
    return doctors.filter((doctor) => selectedService.doctorTags.some((tag) => (doctor.tags || []).includes(tag)))
  }, [selectedService])

  const selectedDoctor = doctors.find((item) => item.id === booking.doctorId)

  const summaryParts = [
    selectedCategory?.title,
    selectedService?.shortName,
    booking.schedule.date ? formatDate(booking.schedule.date) : '',
    booking.schedule.time ? `${booking.schedule.time} WIB` : '',
    selectedDoctor?.shortName
  ].filter(Boolean)

  const updatePatient = (field, value) => {
    setBooking((current) => ({
      ...current,
      patient: {
        ...current.patient,
        [field]: value
      }
    }))
    setErrors((current) => ({ ...current, [field]: '' }))
  }

  const chooseCategory = (categoryId) => {
    setBooking((current) => ({
      ...current,
      categoryId,
      serviceId: '',
      doctorId: ''
    }))
    setErrors({})
  }

  const chooseService = (serviceId) => {
    setBooking((current) => ({ ...current, serviceId, doctorId: '' }))
    setErrors({})
  }

  const chooseScheduleDate = (date) => {
    setBooking((current) => ({
      ...current,
      schedule: { date, time: '' },
      doctorId: ''
    }))
    setErrors((current) => ({ ...current, date: '', time: '' }))
  }

  const chooseScheduleTime = (time) => {
    setBooking((current) => ({
      ...current,
      schedule: { ...current.schedule, time }
    }))
    setErrors((current) => ({ ...current, time: '' }))
  }

  const chooseDoctor = (doctorId) => {
    setBooking((current) => ({ ...current, doctorId }))
    setErrors({})
  }

  const validateStep = (targetStep = step) => {
    const nextErrors = {}

    if (targetStep === 1 && !booking.categoryId) {
      nextErrors.categoryId = 'Pilih kategori layanan terlebih dahulu.'
    }

    if (targetStep === 2) {
      if (!booking.patient.name.trim()) nextErrors.name = 'Nama lengkap wajib diisi.'
      if (!booking.patient.whatsapp.trim()) nextErrors.whatsapp = 'Nomor WhatsApp wajib diisi.'
      else if (!isValidWhatsapp(booking.patient.whatsapp)) nextErrors.whatsapp = 'Format nomor WhatsApp belum valid.'
      if (!booking.patient.email.trim()) nextErrors.email = 'Email wajib diisi.'
      else if (!isValidEmail(booking.patient.email)) nextErrors.email = 'Format email belum valid.'
      if (!booking.patient.patientFor) nextErrors.patientFor = 'Pilih pasien untuk siapa.'
    }

    if (targetStep === 3 && !booking.serviceId) {
      nextErrors.serviceId = 'Pilih detail layanan terlebih dahulu.'
    }

    if (targetStep === 4) {
      if (!booking.schedule.date) nextErrors.date = 'Tanggal appointment wajib dipilih.'
      if (!booking.schedule.time) nextErrors.time = 'Pilih salah satu jam tersedia.'
    }

    if (targetStep === 5 && !booking.doctorId) {
      nextErrors.doctorId = 'Pilih dokter terlebih dahulu.'
    }

    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const goToStep = (nextStep) => {
    if (nextStep <= step) {
      setStep(nextStep)
      setErrors({})
      return
    }

    for (let currentStep = step; currentStep < nextStep; currentStep += 1) {
      if (!validateStep(currentStep)) return
    }
    setStep(nextStep)
  }

  const nextStep = () => {
    if (!validateStep(step)) return
    setStep((current) => Math.min(current + 1, steps.length))
  }

  const previousStep = () => {
    setStep((current) => Math.max(current - 1, 1))
    setErrors({})
  }

  const confirmAppointment = () => {
    const allStepsValid = [1, 2, 3, 4, 5].every((item) => validateStep(item))
    if (!allStepsValid) return

    const appointment = {
      id: createId(),
      createdAt: new Date().toISOString(),
      category: selectedCategory,
      service: selectedService,
      schedule: booking.schedule,
      doctor: selectedDoctor,
      patient: booking.patient
    }

    const nextAppointments = saveAppointment(appointment)
    setSavedAppointments(nextAppointments.slice(0, 3))
    setSuccessAppointment(appointment)
  }

  const resetBooking = () => {
    setBooking(initialBooking)
    setErrors({})
    setStep(1)
    setSuccessAppointment(null)
  }

  if (successAppointment) {
    const whatsappUrl = buildWhatsAppUrl(successAppointment)

    return (
      <section id="booking" className="section booking-section">
        <div className="section-header">
          <p className="section-label">Booking Appointment</p>
          <h2 className="section-title">Appointment berhasil<br /><em>dibuat</em></h2>
          <p className="section-sub">Data appointment sudah tersimpan di browser kamu. Lanjutkan konfirmasi via WhatsApp agar jadwal terasa seperti flow real clinic.</p>
        </div>

        <div className="booking-wrap success-wrap">
          <div className="success-icon" aria-hidden="true"><Icon name="check" size={34} /></div>
          <p className="success-title">Janji berhasil dibuat!</p>
          <p className="success-sub">Konfirmasi akan dikirim ke WhatsApp kamu. Sampai jumpa di PearlClinic</p>

          <div className="success-summary">
            <SummaryRow label="Booking ID" value={successAppointment.id} />
            <SummaryRow label="Nama" value={successAppointment.patient.name} />
            <SummaryRow label="Layanan" value={successAppointment.service.name} />
            <SummaryRow label="Tanggal" value={formatDate(successAppointment.schedule.date)} />
            <SummaryRow label="Waktu" value={`${successAppointment.schedule.time} WIB`} />
            <SummaryRow label="Dokter" value={successAppointment.doctor.name} />
          </div>

          <div className="success-actions">
            <a href={whatsappUrl} target="_blank" rel="noreferrer" className="btn-primary">Konfirmasi via WhatsApp</a>
            <button type="button" className="btn-secondary" onClick={resetBooking}>Buat Janji Baru</button>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="booking" className="section booking-section">
      <div className="section-header fade-up">
        <p className="section-label">Booking Appointment</p>
        <h2 className="section-title">
          Temukan Waktu Terbaik<br />
          <em>untuk Senyum Sehatmu</em>
        </h2>
        <p className="section-sub">Pilih kategori, isi data diri, tentukan layanan, jadwal, dokter, lalu review appointment sebelum konfirmasi.</p>
      </div>

      <div className="booking-wrap fade-up">
        <div className="booking-layout">
          <aside className="booking-sidebar">
            <div className="booking-steps" aria-label="Booking steps">
              {steps.map((item) => (
                <button
                  key={item.id}
                  className={`step-btn ${step === item.id ? 'active' : ''} ${step > item.id ? 'done' : ''}`}
                  type="button"
                  onClick={() => goToStep(item.id)}
                >
                  <span className="step-circle">{step > item.id ? '✓' : item.id}</span>
                  <span className="step-label">{item.label}</span>
                </button>
              ))}
            </div>

            <div className="booking-summary-card">
              <span className="summary-kicker">Live Summary</span>
              <p>{summaryParts.length ? summaryParts.join(' · ') : 'Belum ada pilihan'}</p>
            </div>

            {savedAppointments.length > 0 && (
              <div className="recent-card">
                <span className="summary-kicker">Recent Local Bookings</span>
                {savedAppointments.map((appointment) => (
                  <div className="recent-item" key={appointment.id}>
                    <strong>{appointment.service.shortName}</strong>
                    <span>{formatDate(appointment.schedule.date)} · {appointment.schedule.time} WIB</span>
                  </div>
                ))}
              </div>
            )}
          </aside>

          <div className="booking-main">
            {step === 1 && (
              <StepCategory
                selectedId={booking.categoryId}
                onSelect={chooseCategory}
                error={errors.categoryId}
              />
            )}

            {step === 2 && (
              <StepPatientData
                patient={booking.patient}
                onChange={updatePatient}
                errors={errors}
              />
            )}

            {step === 3 && (
              <StepService
                services={categoryServices}
                selectedId={booking.serviceId}
                selectedCategory={selectedCategory}
                onSelect={chooseService}
                error={errors.serviceId}
              />
            )}

            {step === 4 && (
              <StepSchedule
                date={booking.schedule.date}
                time={booking.schedule.time}
                onDateChange={chooseScheduleDate}
                onTimeSelect={chooseScheduleTime}
                errors={errors}
              />
            )}

            {step === 5 && (
              <StepDoctor
                doctors={filteredDoctors}
                selectedId={booking.doctorId}
                selectedService={selectedService}
                onSelect={chooseDoctor}
                error={errors.doctorId}
              />
            )}

            {step === 6 && (
              <StepReview
                category={selectedCategory}
                patient={booking.patient}
                service={selectedService}
                schedule={booking.schedule}
                doctor={selectedDoctor}
                onEdit={setStep}
              />
            )}

            <div className="booking-nav-actions">
              <button type="button" className="btn-back" onClick={previousStep} disabled={step === 1}>← Kembali</button>
              {step < steps.length ? (
                <button type="button" className="btn-next" onClick={nextStep}>Lanjut →</button>
              ) : (
                <button type="button" className="btn-next" onClick={confirmAppointment}>Konfirmasi Janji ✓</button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function StepCategory({ selectedId, onSelect, error }) {
  return (
    <div className="booking-panel active">
      <p className="panel-eyebrow">Step 1</p>
      <h3 className="panel-title">Pilih kategori layanan</h3>
      <p className="panel-subtitle">Kategori ini dipakai untuk memfilter pilihan layanan dan dokter pada step berikutnya.</p>
      <div className="category-grid">
        {serviceCategories.map((category) => (
          <button
            key={category.id}
            className={`category-card ${selectedId === category.id ? 'selected' : ''}`}
            type="button"
            onClick={() => onSelect(category.id)}
          >
            <span className="category-icon"><Icon name={category.iconKey} /></span>
            <span className="category-highlight">{category.highlight}</span>
            <strong>{category.title}</strong>
            <small>{category.subtitle}</small>
          </button>
        ))}
      </div>
      {error && <p className="field-error">{error}</p>}
    </div>
  )
}

function StepPatientData({ patient, onChange, errors }) {
  return (
    <div className="booking-panel active">
      <p className="panel-eyebrow">Step 2</p>
      <h3 className="panel-title">Isi data diri pasien</h3>
      <p className="panel-subtitle">Data ini hanya disimpan di browser untuk kebutuhan demo frontend-only.</p>

      <div className="kontak-grid">
        <FormField label="Nama Lengkap" error={errors.name}>
          <input className="form-input" value={patient.name} onChange={(event) => onChange('name', event.target.value)} placeholder="cth. Budi Santoso" />
        </FormField>
        <FormField label="Nomor WhatsApp" error={errors.whatsapp}>
          <input className="form-input" type="tel" value={patient.whatsapp} onChange={(event) => onChange('whatsapp', event.target.value)} placeholder="cth. 08123456789" />
        </FormField>
        <FormField label="Email" error={errors.email}>
          <input className="form-input" type="email" value={patient.email} onChange={(event) => onChange('email', event.target.value)} placeholder="email@kamu.com" />
        </FormField>
        <FormField label="Pasien untuk siapa?" error={errors.patientFor}>
          <select className="form-input" value={patient.patientFor} onChange={(event) => onChange('patientFor', event.target.value)}>
            <option value="">Pilih...</option>
            <option>Diri sendiri</option>
            <option>Anak</option>
            <option>Pasangan</option>
            <option>Orang tua</option>
          </select>
        </FormField>
        <FormField label="Catatan tambahan" className="full">
          <textarea className="form-textarea" value={patient.notes} onChange={(event) => onChange('notes', event.target.value)} placeholder="cth. Pasien takut jarum, mohon disiapkan..." />
        </FormField>
      </div>
    </div>
  )
}

function StepService({ services, selectedId, selectedCategory, onSelect, error }) {
  return (
    <div className="booking-panel active">
      <p className="panel-eyebrow">Step 3</p>
      <h3 className="panel-title">Pilih detail layanan</h3>
      <p className="panel-subtitle">Menampilkan layanan dari kategori <strong>{selectedCategory?.title || '-'}</strong>.</p>

      <div className="service-select-grid">
        {services.map((service) => (
          <button
            key={service.id}
            type="button"
            className={`service-option ${selectedId === service.id ? 'selected' : ''}`}
            onClick={() => onSelect(service.id)}
          >
            <span className="service-option-icon"><Icon name={service.iconKey} /></span>
            <span className="service-option-body">
              <strong>{service.name}</strong>
              <small>{service.description}</small>
              <span className="service-meta">{service.duration} · {service.price}</span>
            </span>
          </button>
        ))}
      </div>
      {error && <p className="field-error">{error}</p>}
    </div>
  )
}

function StepSchedule({ date, time, onDateChange, onTimeSelect, errors }) {
  const selectedDate = date ? new Date(`${date}T00:00:00`) : null
  const isSunday = selectedDate?.getDay() === 0
  const visibleSlots = baseTimeSlots.map((slot) => ({
    ...slot,
    disabled: slot.disabled || (isSunday && ['18.00', '19.00'].includes(slot.time))
  }))

  return (
    <div className="booking-panel active">
      <p className="panel-eyebrow">Step 4</p>
      <h3 className="panel-title">Pilih tanggal & jam</h3>
      <p className="panel-subtitle">Beberapa time slot dibuat disabled agar demo terasa lebih realistis.</p>

      <div className="jadwal-grid">
        <FormField label="Tanggal" error={errors.date}>
          <input type="date" className="form-input" min={getTodayISO()} value={date} onChange={(event) => onDateChange(event.target.value)} />
        </FormField>

        <FormField label="Jam tersedia" error={errors.time}>
          <div className="waktu-grid">
            {visibleSlots.map((slot) => (
              <button
                className={`waktu-opt ${slot.disabled ? 'disabled' : ''} ${time === slot.time ? 'selected' : ''}`}
                type="button"
                disabled={slot.disabled}
                key={slot.time}
                onClick={() => onTimeSelect(slot.time)}
              >
                {slot.time}
              </button>
            ))}
          </div>
        </FormField>
      </div>
    </div>
  )
}

function StepDoctor({ doctors, selectedId, selectedService, onSelect, error }) {
  return (
    <div className="booking-panel active">
      <p className="panel-eyebrow">Step 5</p>
      <h3 className="panel-title">Pilih dokter</h3>
      <p className="panel-subtitle">Dokter yang muncul sudah difilter berdasarkan layanan <strong>{selectedService?.shortName || '-'}</strong>.</p>

      <div className="doctor-select-list">
        {doctors.map((doctor) => (
          <button
            key={doctor.id}
            type="button"
            className={`doctor-option ${selectedId === doctor.id ? 'selected' : ''}`}
            onClick={() => onSelect(doctor.id)}
          >
            <span className={`doctor-mini-avatar ${doctor.colorClass}`}><img src={doctor.image} alt={doctor.name} style={{ objectPosition: doctor.imagePosition || 'center top' }} /></span>
            <span className="doctor-option-info">
              <strong>{doctor.name}</strong>
              <small>{doctor.specialty} · ★★★★★ {doctor.rating} · {doctor.experience}</small>
            </span>
            <span className={`doctor-badge ${doctor.availability === 'Tersedia' ? 'avail-open' : 'avail-busy'}`}>{doctor.availability}</span>
          </button>
        ))}
      </div>
      {error && <p className="field-error">{error}</p>}
    </div>
  )
}

function StepReview({ category, patient, service, schedule, doctor, onEdit }) {
  return (
    <div className="booking-panel active">
      <p className="panel-eyebrow">Step 6</p>
      <h3 className="panel-title">Summary Appointment</h3>
      <p className="panel-subtitle">Cek ulang data sebelum appointment dikonfirmasi.</p>

      <div className="review-grid">
        <ReviewBlock title="Data Pasien" onEdit={() => onEdit(2)}>
          <SummaryRow label="Nama" value={patient.name} />
          <SummaryRow label="WhatsApp" value={patient.whatsapp} />
          <SummaryRow label="Email" value={patient.email} />
          <SummaryRow label="Pasien" value={patient.patientFor} />
          {patient.notes && <SummaryRow label="Catatan" value={patient.notes} />}
        </ReviewBlock>

        <ReviewBlock title="Detail Appointment" onEdit={() => onEdit(3)}>
          <SummaryRow label="Kategori" value={category?.title} />
          <SummaryRow label="Layanan" value={service?.name} />
          <SummaryRow label="Durasi" value={service?.duration} />
          <SummaryRow label="Estimasi" value={service?.price} />
        </ReviewBlock>

        <ReviewBlock title="Jadwal & Dokter" onEdit={() => onEdit(4)} full>
          <SummaryRow label="Tanggal" value={formatDate(schedule.date)} />
          <SummaryRow label="Waktu" value={`${schedule.time} WIB`} />
          <SummaryRow label="Dokter" value={doctor?.name} />
          <SummaryRow label="Spesialisasi" value={doctor?.specialty} />
        </ReviewBlock>
      </div>
    </div>
  )
}

function FormField({ label, error, children, className = '' }) {
  return (
    <label className={`form-group ${className}`}>
      <span className="form-label">{label}</span>
      {children}
      {error && <span className="field-error">{error}</span>}
    </label>
  )
}

function ReviewBlock({ title, onEdit, children, full = false }) {
  return (
    <article className={`review-block ${full ? 'full' : ''}`}>
      <div className="review-block-head">
        <h4>{title}</h4>
        <button type="button" onClick={onEdit}>Edit</button>
      </div>
      {children}
    </article>
  )
}

function SummaryRow({ label, value }) {
  return (
    <div className="summary-row">
      <span>{label}</span>
      <strong>{value || '-'}</strong>
    </div>
  )
}
