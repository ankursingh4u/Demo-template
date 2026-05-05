import type { Metadata } from 'next'
import Link from 'next/link'
import { buildClinicConfig } from '@/lib/clinic-config'
import type { SearchParams } from '@/lib/types'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import StickyCTA from '@/components/ui/StickyCTA'

const BENEFITS: Record<string, string[]> = {
  'Teeth Cleaning & Scaling':  ['Removes harmful plaque and tartar', 'Prevents gum disease', 'Freshens breath instantly', 'Improves overall oral health'],
  'Root Canal Treatment':      ['Saves your natural tooth', 'Completely pain-free procedure', 'Single-visit available', 'Long-lasting restoration'],
  'Dental Implants':           ['Looks and feels like a real tooth', 'Permanent lifetime solution', 'No impact on adjacent teeth', 'Restores full chewing function'],
  'Teeth Whitening':           ['Up to 8 shades brighter', 'Safe for enamel', 'Results visible same day', 'Boosts confidence instantly'],
  'Dental Braces':             ['Corrects bite and alignment', 'Options for all ages', 'Invisible aligner options available', 'Improved oral hygiene long-term'],
  'Tooth Extraction':          ['Painless with local anesthesia', 'Quick healing protocol', 'Replacement options discussed immediately', 'Emergency extractions available'],
  'Acne & Pimple Treatment':   ['Reduces active breakouts fast', 'Prevents future flare-ups', 'No harsh side effects', 'Customized to your skin type'],
  'Anti-Aging Treatment':      ['Visible results in 1–2 sessions', 'Natural-looking enhancement', 'Minimal downtime', 'FDA-approved products used'],
  'Laser Hair Removal':        ['Permanent reduction after sessions', 'Works on all skin tones', 'No ingrown hairs', 'Quick, comfortable sessions'],
  'Chemical Peel':             ['Removes dead skin cells', 'Reduces pigmentation and dark spots', 'Smoother, even-toned skin', 'Minimal downtime'],
  'PRP Hair Therapy':          ['Stimulates natural hair growth', 'Uses your own blood plasma', 'Safe, no allergic reaction', 'Noticeable results in 3–4 sessions'],
  'Skin Brightening':          ['Reduces dark spots and tan', 'Hydrates and nourishes deeply', 'Instant glow after treatment', 'Long-lasting results'],
  'General Consultation':      ['Thorough diagnosis and evaluation', 'Personalized treatment plan', 'Prescription and follow-up included', 'Second opinion available'],
  'Diabetes Management':       ['HbA1c monitoring and review', 'Diet and lifestyle counselling', 'Medication adjustment as needed', 'Complication prevention focus'],
  'Blood Pressure & Heart Care':['Regular monitoring and tracking', 'Medication management', 'Lifestyle modification guidance', 'Risk factor reduction'],
  'Child & Pediatric Care':    ['Vaccination schedules maintained', 'Growth and development monitoring', 'Child-friendly environment', 'Parent guidance included'],
  'Full Body Health Checkup':  ['20+ key parameters tested', 'Doctor consultation included', 'Detailed report with guidance', 'Annual tracking recommended'],
  'Vaccination Services':      ['All age-group vaccines available', 'Government & travel vaccines', 'Maintained cold chain storage', 'Quick and painless administration'],
}

interface Props { searchParams: Promise<SearchParams> }

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const params = await searchParams
  const config = buildClinicConfig(params)
  return {
    title: `${config.type} Services in ${config.city} | ${config.name}`,
    description: `Explore all ${config.type} services offered at ${config.name} in ${config.city}. Book instantly on WhatsApp.`,
  }
}

export default async function ServicesPage({ searchParams }: Props) {
  const params = await searchParams
  const config = buildClinicConfig(params)

  return (
    <>
      <Navbar clinicName={config.name} icon={config.data.icon} waLink={config.waLink} />

      {/* Page Hero */}
      <section
        className="pt-[68px] min-h-[280px] flex items-center"
        style={{ background: `linear-gradient(135deg, ${config.data.colorLight}, #ffffff)` }}
      >
        <div className="max-w-6xl mx-auto px-5 py-14">
          <p className="text-xs text-gray-400 mb-3">
            <Link href="/" className="hover:underline" style={{ color: config.data.color }}>Home</Link>
            {' / '}Services
          </p>
          <h1 className="text-4xl sm:text-5xl font-black text-gray-900 mb-3">
            Our {config.type} Services
          </h1>
          <p className="text-gray-500 text-lg">
            Expert treatments at {config.name}, {config.city}
          </p>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-5">
          <div className="flex flex-col gap-7">
            {config.data.services.map((service) => {
              const benefits = BENEFITS[service.title] ?? ['Expert treatment', 'Modern techniques', 'Personalized care', 'Follow-up support']
              const msg = encodeURIComponent(`Hi, I want to book an appointment for ${service.title} at ${config.name}`)
              const link = `https://wa.me/${config.phone}?text=${msg}`

              return (
                <div
                  key={service.title}
                  className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 grid grid-cols-1 sm:grid-cols-[auto_1fr] gap-6 items-start"
                >
                  <div className="text-5xl">{service.icon}</div>
                  <div>
                    <h3 className="text-xl font-black text-gray-900 mb-2">{service.title}</h3>
                    <p className="text-gray-600 mb-4 leading-relaxed">{service.desc}</p>
                    <div className="flex flex-col gap-2 mb-4">
                      {benefits.map(b => (
                        <div key={b} className="text-sm text-gray-600 flex gap-2">
                          <span className="font-bold" style={{ color: config.data.color }}>✓</span>
                          {b}
                        </div>
                      ))}
                    </div>
                    <p className="text-sm font-semibold mb-4" style={{ color: config.data.color }}>
                      Estimated Cost: {service.price}
                    </p>
                    <a
                      href={link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#128C7E] text-white font-semibold px-6 py-3 rounded-full text-sm transition-all hover:-translate-y-0.5"
                    >
                      📱 Book This Service
                    </a>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Bottom CTA */}
          <div
            className="mt-12 rounded-3xl p-10 sm:p-14 text-center text-white"
            style={{ background: config.data.color }}
          >
            <h2 className="text-2xl sm:text-3xl font-black mb-3">Ready to Book at {config.name}?</h2>
            <p className="opacity-80 mb-8">Message us on WhatsApp for instant appointment booking</p>
            <div className="flex flex-wrap gap-4 justify-center">
              <a
                href={config.waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#128C7E] text-white font-bold px-8 py-4 rounded-full text-base transition-all"
              >
                📱 Book on WhatsApp
              </a>
              <a
                href={config.callLink}
                className="inline-flex items-center gap-2 bg-white/15 hover:bg-white/25 border-2 border-white text-white font-bold px-8 py-4 rounded-full text-base transition-all"
              >
                📞 Call Now
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer config={config} />
      <StickyCTA waLink={config.waLink} callLink={config.callLink} />
    </>
  )
}
