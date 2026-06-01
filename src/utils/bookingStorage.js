const STORAGE_KEY = 'pearlclinic_appointments'

export function getAppointments() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch (error) {
    console.warn('Failed to read appointments from localStorage', error)
    return []
  }
}

export function saveAppointment(appointment) {
  const appointments = getAppointments()
  const nextAppointments = [appointment, ...appointments]
  localStorage.setItem(STORAGE_KEY, JSON.stringify(nextAppointments))
  return nextAppointments
}

export function clearAppointments() {
  localStorage.removeItem(STORAGE_KEY)
}
