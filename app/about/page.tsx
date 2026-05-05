import type { Metadata } from 'next'
import Link from 'next/link'
import { buildClinicConfig } from '@/lib/clinic-config'
import type { SearchParams } from '@/lib/types'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import StickyCTA from '@/components/ui/StickyCTA'

import StorySection from '@/components/sections/StorySection'
import MissionSection from '@/components/sections/MissionSection'

const DOCTOR_EMOJI: Record<string, string> = { dental: '👨‍⚕️', skin: '👩‍⚕️', general: '👨‍⚕️', generic: '👨‍⚕️' }

interface Props { searchParams: Promise<SearchParams> }

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const params = await searchParams
  const config = buildClinicConfig(params)
  return {
    title: `About ${config.name} | ${config.type} Clinic in ${config.city}`,
    description: `Learn about ${config.name} — a trusted ${config.type} clinic in ${config.city} with ${config.experience}+ years of experience.`,
  }
}

export default async function AboutPage({ searchParams }: Props) {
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
            {' / '}About
          </p>
          <h1 className="text-4xl sm:text-5xl font-black text-gray-900 mb-3">About Us</h1>
          <p className="text-gray-500 text-lg">{config.name} — {config.city}</p>
        </div>
      </section>

      {/* Doctor Card */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-5">
          <div
            className="rounded-3xl p-8 sm:p-14 border border-gray-100 grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-10 items-start mb-14"
            style={{ background: config.data.colorLight }}
          >
            <div className="flex flex-col items-center gap-5">
              <div
                className="w-44 h-44 rounded-full flex items-center justify-center text-7xl border-4 bg-white"
                style={{ borderColor: config.data.color }}
              >
                {DOCTOR_EMOJI[config.typeKey]}
              </div>
              <div className="text-center">
                <div
                  className="inline-block text-white text-xs font-bold px-4 py-1.5 rounded-full mb-2"
                  style={{ background: config.data.color }}
                >
                  Lead Specialist
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-black text-gray-900 mb-2">{config.doctor}</h2>
              <p className="font-semibold mb-1" style={{ color: config.data.color }}>{config.data.doctorQuals}</p>
              <p className="text-sm text-gray-500 mb-5">{config.experience}+ Years of Experience</p>
              <p className="text-gray-600 leading-relaxed mb-6">{config.data.doctorBio}</p>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-7">
                {[
                  { icon: '🎓', label: 'Qualified',     value: config.data.doctorQuals.split(',')[0] },
                  { icon: '⏳', label: 'Experience',    value: `${config.experience}+ Years`          },
                  { icon: '👥', label: 'Patients',      value: `${config.patients}+ Treated`          },
                  { icon: '⭐', label: 'Google Rating', value: config.rating + ' Stars'              },
                  { icon: '🏥', label: 'Specialty',     value: config.type                           },
                  { icon: '📍', label: 'Location',      value: config.city                           },
                ].map(({ icon, label, value }) => (
                  <div key={label} className="bg-white rounded-xl p-4 text-center shadow-sm">
                    <div className="text-2xl mb-1">{icon}</div>
                    <div className="text-xs text-gray-400 mb-0.5">{label}</div>
                    <div className="text-sm font-bold text-gray-800">{value}</div>
                  </div>
                ))}
              </div>

              <a
                href={config.waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#128C7E] text-white font-bold px-7 py-4 rounded-full transition-all hover:-translate-y-0.5"
              >
                📱 Book Appointment
              </a>
            </div>
          </div>

        </div>
      </section>

      <StorySection config={config} />
      <MissionSection config={config} />

      {/* CTA */}
      <section style={{ background: config.data.color }} className="py-16">
        <div className="max-w-6xl mx-auto px-5 text-center">
          <h2 className="text-3xl font-black text-white mb-3">Ready to Experience the Difference?</h2>
          <p className="text-white/80 mb-8">Book your appointment at {config.name} today</p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a href={config.waLink} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#128C7E] text-white font-bold px-8 py-4 rounded-full transition-all">
              📱 Book on WhatsApp
            </a>
            <a href={config.callLink}
              className="inline-flex items-center gap-2 bg-white/15 hover:bg-white/25 border-2 border-white text-white font-bold px-8 py-4 rounded-full transition-all">
              📞 Call Now
            </a>
          </div>
        </div>
      </section>

      <Footer config={config} />
      <StickyCTA waLink={config.waLink} callLink={config.callLink} />
    </>
  )
}
