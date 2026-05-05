import { CLINIC_DATA, GENERIC_CLINIC } from './clinic-data'
import type { ClinicConfig, SearchParams } from './types'

function str(val: string | string[] | undefined, fallback: string): string {
  if (!val) return fallback
  return Array.isArray(val) ? val[0] : val
}
function sanitizePhone(raw: string): string {
  return raw.replace(/\D/g, '')
}

export function buildClinicConfig(
  params: SearchParams,
  defaultType: 'dental' | 'skin' | 'general' | 'generic' = 'generic'
): ClinicConfig {
  const rawType = str(params.type ?? params.category, defaultType).toLowerCase()
  const isSpecialty = ['dental', 'skin', 'general'].includes(rawType)
  const typeKey = isSpecialty ? (rawType as 'dental' | 'skin' | 'general') : 'generic'

  const data = typeKey === 'generic' ? GENERIC_CLINIC : CLINIC_DATA[typeKey]

  const name       = str(params.name,       'LifeCare Clinic')
  const city       = str(params.city,       'Your City')
  const phone      = sanitizePhone(str(params.phone, '919876543210'))
  const rating     = str(params.rating,     '4.9')
  const patients   = str(params.patients,   '10,000')
  const experience = str(params.experience, '15')
  const doctor     = str(params.doctor,     'Dr. Your Name')
  const address    = str(params.address,    name + ', ' + city)

  const waMsg   = `Hi, I want to book an appointment at ${name} in ${city}`
  const waLink  = `https://wa.me/${phone}?text=${encodeURIComponent(waMsg)}`
  const callLink = `tel:+${phone}`

  return {
    name, city, phone, rating, patients, experience, doctor, address,
    type: data.label,
    typeKey: typeKey as ClinicConfig['typeKey'],
    data,
    waLink,
    callLink,
    waMsg,
  }
}
