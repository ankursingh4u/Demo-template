import { TESTIMONIALS } from '@/lib/clinic-data'
import ScrollReveal from '@/components/ui/ScrollReveal'
import type { ClinicConfig } from '@/lib/types'

export default function Testimonials({ config }: { config: ClinicConfig }) {
  return (
    <section className="py-24 bg-gray-900 relative overflow-hidden">
      {/* Background glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] opacity-10 blur-3xl pointer-events-none"
        style={{ background: config.data.color }}
      />

      <div className="relative max-w-6xl mx-auto px-5">
        <ScrollReveal className="text-center mb-14">
          <p className="text-sm font-bold uppercase tracking-widest mb-3" style={{ color: config.data.color }}>
            Patient Stories
          </p>
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">What Our Patients Say</h2>
          <p className="text-gray-400 text-lg">Real reviews from real patients in {config.city}</p>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {TESTIMONIALS.slice(0, 4).map(({ name, stars, text, city }, i) => (
            <ScrollReveal key={name} delay={i * 100}>
              <div className="group relative bg-white/5 backdrop-blur border border-white/10 rounded-2xl p-7 hover:bg-white/10 hover:border-white/20 transition-all duration-300 hover:-translate-y-1">
                {/* Quote mark */}
                <div
                  className="absolute top-5 right-6 text-6xl font-black opacity-20 leading-none"
                  style={{ color: config.data.color }}
                >
                  "
                </div>

                <div className="text-amber-400 text-base tracking-widest mb-4">
                  {'★'.repeat(stars)}
                </div>
                <p className="text-gray-300 text-sm leading-relaxed mb-6 italic">"{text}"</p>
                <div className="flex items-center gap-3">
                  <div
                    className="w-11 h-11 rounded-full flex items-center justify-center text-white font-black text-base shrink-0"
                    style={{ background: `linear-gradient(135deg, ${config.data.color}, ${config.data.colorDark})` }}
                  >
                    {name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-bold text-sm text-white">{name}</div>
                    <div className="text-xs text-gray-500">{city}</div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
