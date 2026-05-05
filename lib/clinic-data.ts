import type { ClinicTypeData } from './types'

// Generic clinic — works for ANY specialisation
export const GENERIC_CLINIC: ClinicTypeData = {
  color:      '#2563EB',
  colorDark:  '#1d4ed8',
  colorLight: '#EFF6FF',
  icon: '⚕️',
  label: 'Healthcare',
  doctorQuals: 'MBBS, MD – General Medicine',
  doctorBio:
    'With over a decade of dedicated practice, our lead physician brings deep clinical expertise and a genuine passion for patient well-being. Every treatment plan is built around the individual — because no two patients are the same.',
  heroDesc:
    'Quality healthcare for every family. From routine checkups to specialised treatments — we are here for you every step of the way.',
  services: [
    { icon: '🩺', title: 'Medical Consultation',       desc: 'In-depth diagnosis, personalised treatment planning, and expert second opinions.',         price: '₹300 – ₹800'     },
    { icon: '🔬', title: 'Diagnostic & Lab Services',  desc: 'Advanced in-house testing for accurate, fast results — no running to separate labs.',      price: '₹500 – ₹3,000'   },
    { icon: '💊', title: 'Treatment & Medication',     desc: 'Evidence-based treatments tailored to your condition, lifestyle, and medical history.',     price: 'As prescribed'    },
    { icon: '🏥', title: 'Full Body Health Checkup',   desc: 'Comprehensive screening across 20+ parameters with a detailed doctor-reviewed report.',     price: '₹2,000 – ₹8,000' },
    { icon: '💉', title: 'Vaccination & Immunisation', desc: 'Complete vaccination schedule for infants, adults, senior citizens, and travellers.',       price: '₹200 – ₹2,000'   },
    { icon: '🚑', title: 'Emergency & Urgent Care',    desc: 'Rapid assessment and treatment for urgent medical situations — same-day slots available.', price: 'Call for pricing'  },
  ],
  whyChoose: [
    { icon: '👨‍⚕️', text: 'Experienced & Qualified Doctor'        },
    { icon: '🔬',  text: 'Modern Diagnostic Equipment'           },
    { icon: '💰',  text: 'Affordable, Transparent Pricing'       },
    { icon: '⏱️',  text: 'Same-Day & Emergency Appointments'     },
    { icon: '❤️',  text: 'Compassionate, Patient-First Approach' },
  ],
}

// Specialty-specific overrides (used when type param is provided)
export const CLINIC_DATA: Record<'dental' | 'skin' | 'general', ClinicTypeData> = {
  dental: {
    color: '#0077CC', colorDark: '#005599', colorLight: '#E8F4FF', icon: '🦷',
    label: 'Dental',
    doctorQuals: 'BDS, MDS (Orthodontics)',
    doctorBio: 'With over a decade of experience in modern dentistry, our lead specialist is committed to delivering pain-free, high-quality dental care. Using the latest technology and techniques, every patient receives personalised treatment in a comfortable environment.',
    heroDesc: 'Modern dental care for the whole family — from routine checkups to advanced procedures. Book your appointment today!',
    services: [
      { icon: '🪥', title: 'Teeth Cleaning & Scaling',  desc: 'Professional cleaning to remove plaque and tartar for healthy gums',         price: '₹500 – ₹1,500'     },
      { icon: '🔬', title: 'Root Canal Treatment',       desc: 'Advanced, pain-free RCT that saves your natural tooth',                       price: '₹3,000 – ₹8,000'   },
      { icon: '🦿', title: 'Dental Implants',            desc: 'Permanent, natural-looking tooth replacement solution',                        price: '₹25,000 – ₹45,000' },
      { icon: '✨', title: 'Teeth Whitening',            desc: 'Brighten your smile by several shades in a single visit',                      price: '₹3,000 – ₹6,000'   },
      { icon: '😁', title: 'Dental Braces',              desc: 'Correct misaligned teeth with metal, ceramic, or invisible braces',            price: '₹15,000 – ₹35,000' },
      { icon: '🩺', title: 'Tooth Extraction',           desc: 'Safe and painless extraction with proper aftercare guidance',                  price: '₹500 – ₹2,000'     },
    ],
    whyChoose: [
      { icon: '💊', text: 'Pain-Free Treatments with Modern Anesthesia'   },
      { icon: '🔬', text: 'Latest Digital X-Ray & 3D Imaging Equipment'   },
      { icon: '💰', text: 'Affordable Treatment with EMI Options'          },
      { icon: '⏱️', text: 'Same-Day Emergency Appointments Available'      },
      { icon: '🧼', text: 'Strict Sterilisation & Hygiene Protocols'       },
    ],
  },
  skin: {
    color: '#B5206E', colorDark: '#8a1554', colorLight: '#FFF0F7', icon: '✨',
    label: 'Skin & Dermatology',
    doctorQuals: 'MBBS, MD (Dermatology)',
    doctorBio: 'Our board-certified dermatologist brings years of clinical expertise in medical and cosmetic dermatology. From chronic skin conditions to aesthetic treatments, patients receive evidence-based, personalised care in a welcoming environment.',
    heroDesc: 'Expert skin care for every skin type. From acne to anti-aging — get glowing, healthy skin with proven treatments.',
    services: [
      { icon: '🫧', title: 'Acne & Pimple Treatment', desc: 'Targeted therapies to clear breakouts and prevent future flare-ups',              price: '₹1,000 – ₹5,000'  },
      { icon: '💆', title: 'Anti-Aging Treatment',     desc: 'Look younger with Botox, fillers, and advanced skin rejuvenation',               price: '₹5,000 – ₹25,000' },
      { icon: '⚡', title: 'Laser Hair Removal',       desc: 'Permanent hair reduction with latest diode laser technology',                    price: '₹2,000 – ₹8,000'  },
      { icon: '🌸', title: 'Chemical Peel',             desc: 'Rejuvenate dull skin and reduce pigmentation with controlled exfoliation',       price: '₹2,500 – ₹8,000'  },
      { icon: '💉', title: 'PRP Hair Therapy',          desc: 'Platelet-rich plasma treatment to combat hair loss and thinning',                price: '₹5,000 – ₹15,000' },
      { icon: '🌟', title: 'Skin Brightening',          desc: 'Get even-toned, radiant skin with customised brightening protocols',             price: '₹2,000 – ₹6,000'  },
    ],
    whyChoose: [
      { icon: '🏥', text: 'Board-Certified Dermatologist with 10+ Years Experience' },
      { icon: '⚡', text: 'FDA-Approved Lasers & Equipment'                         },
      { icon: '💊', text: 'Medical-Grade Skincare Products'                         },
      { icon: '💰', text: 'Transparent Pricing, No Hidden Charges'                  },
      { icon: '🌿', text: 'Customised Treatment Plans for Every Skin Type'          },
    ],
  },
  general: {
    color: '#1B8A3E', colorDark: '#145e2b', colorLight: '#EDFAF2', icon: '🏥',
    label: 'General Medicine',
    doctorQuals: 'MBBS, MD (General Medicine)',
    doctorBio: 'With a patient-first philosophy and over a decade of clinical experience, our physician delivers comprehensive primary care to patients of all ages. From preventive care to managing chronic conditions, your health is always our top priority.',
    heroDesc: 'Complete family healthcare under one roof. Trusted by thousands of patients for general medicine, checkups, and chronic disease management.',
    services: [
      { icon: '🩺', title: 'General Consultation',        desc: 'Expert diagnosis, treatment planning, and prescription services',                price: '₹300 – ₹800'     },
      { icon: '🩸', title: 'Diabetes Management',         desc: 'Comprehensive diabetes care including monitoring, diet, and medication',          price: '₹500 – ₹1,500'   },
      { icon: '❤️', title: 'Blood Pressure & Heart Care', desc: 'Regular BP monitoring and cardiovascular health management',                      price: '₹300 – ₹800'     },
      { icon: '👶', title: 'Child & Pediatric Care',       desc: 'Specialised health care for infants, children, and adolescents',                  price: '₹400 – ₹1,000'   },
      { icon: '🔬', title: 'Full Body Health Checkup',     desc: 'Comprehensive screening package to assess your overall health',                   price: '₹2,000 – ₹8,000' },
      { icon: '💉', title: 'Vaccination Services',         desc: 'All types of vaccines available for all age groups',                              price: '₹200 – ₹2,000'   },
    ],
    whyChoose: [
      { icon: '👨‍⚕️', text: 'Experienced Doctor Available 6 Days a Week'    },
      { icon: '⏱️',  text: 'Minimal Waiting Time with Online Appointments' },
      { icon: '💰',  text: 'Affordable Consultation Fees'                  },
      { icon: '🔬',  text: 'In-House Pathology Lab for Quick Reports'      },
      { icon: '🏠',  text: 'Home Visit Available for Senior Citizens'      },
    ],
  },
}

export const TESTIMONIALS = [
  { name: 'Priya Sharma',  stars: 5, text: 'Excellent treatment and very professional staff. The doctor took time to explain everything clearly. Highly recommend this clinic to everyone!',                       city: 'Local Patient'     },
  { name: 'Rahul Mehta',   stars: 5, text: 'Very clean clinic, modern equipment, and affordable pricing. I was nervous but the doctor made me feel completely at ease. Will definitely come back.',              city: 'Regular Patient'   },
  { name: 'Anita Kapoor',  stars: 5, text: 'Best clinic in the city! Quick appointment booking via WhatsApp. My whole family has been coming here for years. Absolutely trust them.',                            city: 'Family Patient'    },
  { name: 'Vikram Patel',  stars: 5, text: 'Amazing experience from start to finish. Friendly staff, expert doctor, and results were exactly what I hoped for. No more searching for a good clinic!',           city: 'Satisfied Patient' },
  { name: 'Sunita Rao',    stars: 5, text: 'Got my appointment the same day! Treatment was smooth and the follow-up care was exceptional. Very satisfied — will recommend to all friends and family.',           city: 'Happy Patient'     },
]
