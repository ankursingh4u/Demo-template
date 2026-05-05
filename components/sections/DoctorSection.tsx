import ScrollReveal from '@/components/ui/ScrollReveal'
import type { ClinicConfig } from '@/lib/types'

const DOCTOR_EMOJI: Record<string, string> = { dental: '👨‍⚕️', skin: '👩‍⚕️', general: '👨‍⚕️' }

export default function DoctorSection({ config }: { config: ClinicConfig }) {
  return (
    <section id="doctor" className="py-24 bg-white relative overflow-hidden">
      <div
        className="absolute -left-32 top-1/2 -translate-y-1/2 w-96 h-96 rounded-full opacity-5 blur-3xl pointer-events-none"
        style={{ background: config.data.color }}
      />

      <div className="relative max-w-6xl mx-auto px-5">
        <ScrollReveal className="text-center mb-14">
          <p className="text-sm font-bold uppercase tracking-widest mb-3" style={{ color: config.data.color }}>
            Our Specialist
          </p>
          <h2 className="text-4xl sm:text-5xl font-black text-gray-900 mb-4">Meet The Doctor</h2>
          <p className="text-gray-500 text-lg">Expert care with a compassionate approach</p>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left — avatar + credentials */}
          <ScrollReveal direction="left">
            <div className="flex flex-col items-center lg:items-start gap-6">
              {/* Avatar */}
              <div className="relative">
                <div
                  className="w-52 h-52 rounded-[30%_70%_70%_30%/30%_30%_70%_70%] flex items-center justify-center text-8xl"
                  style={{ background: `linear-gradient(135deg, ${config.data.colorLight}, ${config.data.color}33)` }}
                >
                  {DOCTOR_EMOJI[config.typeKey]}
                </div>
                {/* Badge */}
                <div
                  className="absolute -bottom-3 -right-3 text-white text-xs font-black px-4 py-2 rounded-full shadow-lg"
                  style={{ background: config.data.color }}
                >
                  Lead Specialist
                </div>
              </div>

              {/* Stats row */}
              <div className="flex gap-8">
                {[
                  { v: config.experience + '+', l: 'Years Exp' },
                  { v: config.patients + '+',   l: 'Patients'  },
                  { v: config.rating + '★',     l: 'Rating'    },
                ].map(({ v, l }) => (
                  <div key={l} className="text-center">
                    <div className="text-2xl font-black text-gray-900">{v}</div>
                    <div className="text-xs text-gray-400">{l}</div>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* Right — info */}
          <ScrollReveal direction="right">
            <div>
              <h3 className="text-3xl font-black text-gray-900 mb-2">{config.doctor}</h3>
              <p className="font-semibold mb-1 text-lg" style={{ color: config.data.color }}>
                {config.data.doctorQuals}
              </p>
              <p className="text-gray-400 text-sm mb-6">{config.type} Specialist · {config.city}</p>

              <p className="text-gray-600 leading-relaxed mb-8 text-base">{config.data.doctorBio}</p>

              {/* Skills */}
              <div className="flex flex-wrap gap-2 mb-8">
                {['Advanced Procedures', 'Pain-Free Treatment', 'Modern Equipment', 'Personalized Care', 'Follow-Up Support'].map(tag => (
                  <span
                    key={tag}
                    className="text-xs font-semibold px-3 py-1.5 rounded-full"
                    style={{ background: config.data.colorLight, color: config.data.colorDark }}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <a
                href={config.waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 text-white font-bold px-8 py-4 rounded-full text-base transition-all hover:-translate-y-1 shadow-lg hover:shadow-xl"
                style={{
                  background: 'linear-gradient(135deg, #25D366, #128C7E)',
                  boxShadow: '0 6px 20px rgba(37,211,102,0.35)',
                }}
              >
                📱 Book with {config.doctor.split(' ')[1] || 'Doctor'}
              </a>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
