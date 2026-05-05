import ScrollReveal from '@/components/ui/ScrollReveal'
import type { ClinicConfig } from '@/lib/types'

export default function MissionSection({ config }: { config: ClinicConfig }) {
  const cards = [
    {
      icon: '🎯',
      label: 'Our Mission',
      heading: 'Care Without Compromise',
      body: 'To deliver compassionate, evidence-based healthcare that treats the whole person — not just the condition. Every patient walks out of here better informed, better treated, and genuinely cared for.',
    },
    {
      icon: '🔭',
      label: 'Our Vision',
      heading: 'The Most Trusted Clinic in ' + config.city,
      body: 'To be the clinic every family in ' + config.city + ' calls first — for a checkup, an emergency, or simply a second opinion. Where trust is built appointment by appointment.',
    },
    {
      icon: '❤️',
      label: 'Our Values',
      heading: 'Honesty · Empathy · Excellence',
      body: 'We believe in honest diagnoses, clear pricing, and genuine empathy. We never recommend a test or treatment that isn\'t truly needed. Your trust is our greatest asset.',
    },
  ]

  return (
    <section
      className="py-24 relative overflow-hidden"
      style={{ background: `linear-gradient(160deg, ${config.data.colorLight} 0%, #ffffff 50%, ${config.data.colorLight}80 100%)` }}
    >
      {/* BG text watermark */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
        <span className="text-[200px] font-black opacity-[0.025] text-gray-900 leading-none">
          CARE
        </span>
      </div>

      <div className="relative max-w-6xl mx-auto px-6">
        <ScrollReveal className="text-center mb-16">
          <p className="text-sm font-bold uppercase tracking-widest mb-3" style={{ color: config.data.color }}>
            What Drives Us
          </p>
          <h2 className="text-4xl sm:text-5xl font-black text-gray-900 mb-4">
            Mission, Vision & Values
          </h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto">
            Three principles that guide every decision we make at {config.name}.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {cards.map(({ icon, label, heading, body }, i) => (
            <ScrollReveal key={label} delay={i * 120}>
              <div className="group bg-white rounded-3xl p-8 shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 h-full flex flex-col">
                {/* Icon circle */}
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mb-6 transition-transform group-hover:scale-110"
                  style={{ background: config.data.colorLight }}
                >
                  {icon}
                </div>
                <div
                  className="text-xs font-black uppercase tracking-widest mb-2"
                  style={{ color: config.data.color }}
                >
                  {label}
                </div>
                <h3 className="text-xl font-black text-gray-900 mb-4 leading-snug">{heading}</h3>
                <p className="text-gray-500 text-sm leading-relaxed flex-1">{body}</p>

                {/* Bottom accent */}
                <div
                  className="mt-6 h-1 rounded-full w-0 group-hover:w-full transition-all duration-500"
                  style={{ background: config.data.color }}
                />
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
