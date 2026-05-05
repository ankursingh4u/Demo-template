import type { Metadata } from 'next'
import Link from 'next/link'
import { buildClinicConfig } from '@/lib/clinic-config'
import type { SearchParams } from '@/lib/types'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import StickyCTA from '@/components/ui/StickyCTA'
import ContactForm from '@/components/ui/ContactForm'

interface Props { searchParams: Promise<SearchParams> }

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const params = await searchParams
  const config = buildClinicConfig(params)
  return {
    title: `Contact ${config.name} | ${config.type} Clinic in ${config.city}`,
    description: `Get in touch with ${config.name} in ${config.city}. Call, WhatsApp, or fill the form to book your appointment.`,
  }
}

export default async function ContactPage({ searchParams }: Props) {
  const params = await searchParams
  const config = buildClinicConfig(params)
  const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(config.name + ' ' + config.city)}&output=embed&z=15`

  return (
    <>
      <Navbar clinicName={config.name} icon={config.data.icon} waLink={config.waLink} />

      {/* Page Hero */}
      <section
        className="pt-[68px] min-h-[240px] flex items-center"
        style={{ background: `linear-gradient(135deg, ${config.data.colorLight}, #ffffff)` }}
      >
        <div className="max-w-6xl mx-auto px-5 py-12">
          <p className="text-xs text-gray-400 mb-3">
            <Link href="/" className="hover:underline" style={{ color: config.data.color }}>Home</Link>
            {' / '}Contact
          </p>
          <h1 className="text-4xl sm:text-5xl font-black text-gray-900 mb-3">Contact Us</h1>
          <p className="text-gray-500 text-lg">We&apos;re here to help — reach us in seconds</p>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-5">
          {/* Quick contact cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-14">
            <a
              href={config.waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#25D366] text-white rounded-2xl p-7 text-center hover:-translate-y-1 transition-all shadow-lg shadow-green-200"
            >
              <div className="text-4xl mb-3">📱</div>
              <h3 className="font-black text-lg mb-1">WhatsApp</h3>
              <p className="text-sm opacity-90">Instant reply — book in seconds</p>
            </a>
            <a
              href={config.callLink}
              className="bg-[#1565C0] text-white rounded-2xl p-7 text-center hover:-translate-y-1 transition-all shadow-lg shadow-blue-200"
            >
              <div className="text-4xl mb-3">📞</div>
              <h3 className="font-black text-lg mb-1">Call Now</h3>
              <p className="text-sm opacity-90">+{config.phone}</p>
            </a>
            <div
              className="text-white rounded-2xl p-7 text-center"
              style={{ background: config.data.color }}
            >
              <div className="text-4xl mb-3">📍</div>
              <h3 className="font-black text-lg mb-1">Visit Us</h3>
              <p className="text-sm opacity-90">{config.address}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* Contact Form */}
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
              <h2 className="text-2xl font-black text-gray-900 mb-2">Send a Message</h2>
              <p className="text-gray-500 text-sm mb-7">
                Fill the form below and we&apos;ll send you a WhatsApp message instantly.
              </p>
              <ContactForm waLink={config.waLink} phone={config.phone} clinicName={config.name} primaryColor={config.data.color} />
            </div>

            {/* Map + Info */}
            <div className="flex flex-col gap-6">
              <div className="rounded-2xl overflow-hidden shadow-md aspect-[4/3]">
                <iframe
                  src={mapSrc}
                  className="w-full h-full border-0"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Clinic location"
                />
              </div>
              <div className="bg-white rounded-2xl p-6 border border-gray-100 flex flex-col gap-4">
                {[
                  { icon: '📍', label: 'Address',   value: config.address },
                  { icon: '🕐', label: 'Hours',     value: 'Mon–Sat: 9 AM – 8 PM | Sunday: 10 AM – 2 PM' },
                  { icon: '⭐', label: 'Rating',    value: `${config.rating} / 5.0 on Google` },
                ].map(({ icon, label, value }) => (
                  <div key={label} className="flex gap-3 items-start">
                    <span className="text-xl shrink-0 mt-0.5">{icon}</span>
                    <div>
                      <p className="text-xs text-gray-400 font-bold uppercase tracking-wide mb-0.5">{label}</p>
                      <p className="text-sm text-gray-700">{value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer config={config} />
      <StickyCTA waLink={config.waLink} callLink={config.callLink} />
    </>
  )
}
