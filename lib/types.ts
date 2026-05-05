export interface ServiceItem {
  icon: string
  title: string
  desc: string
  price: string
}

export interface WhyItem {
  icon: string
  text: string
}

export interface ClinicTypeData {
  color: string
  colorDark: string
  colorLight: string
  icon: string
  label: string
  doctorQuals: string
  doctorBio: string
  heroDesc: string
  services: ServiceItem[]
  whyChoose: WhyItem[]
}

export interface ClinicConfig {
  name: string
  city: string
  type: string
  typeKey: 'dental' | 'skin' | 'general' | 'generic'
  phone: string
  rating: string
  patients: string
  experience: string
  doctor: string
  address: string
  data: ClinicTypeData
  waLink: string
  callLink: string
  waMsg: string
}

export type SearchParams = Record<string, string | string[] | undefined>
