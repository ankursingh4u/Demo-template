import ScrollReveal from '@/components/ui/ScrollReveal'
import type { ClinicConfig } from '@/lib/types'

export default function WhyChooseUs({ config }: { config: ClinicConfig }) {
  return (
    <section
      className="py-24 relative overflow-hidden"
      style={{ background: `linear-gradient(135deg, ${config.data.colorLight}, #ffffff)` }}
    >
      {/* Decorative blobs */}
      <div
        className="absolute -right-32 top-1/2 -translate-y-1/2 w-80 h-80 rounded-full opacity-10 blur-3xl pointer-events-none"
        style={{ background: config.data.color }}
      />

      <div className="relative max-w-6xl mx-auto px-5">
        <ScrollReveal className="text-center mb-14">
          <p className="text-sm font-bold uppercase tracking-widest mb-3" style={{ color: config.data.color }}>
            Our Advantage
          </p>
          <h2 className="text-4xl sm:text-5xl font-black text-gray-900 mb-4">Why Choose Us?</h2>
          <p className="text-gray-500 text-lg">
            Thousands of patients in {config.city} trust us — here&apos;s why
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {config.data.whyChoose.map(({ icon, text }, i) => (
            <ScrollReveal key={text} delay={i * 100}>
              <div className="group bg-white rounded-2xl p-6 text-center shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 h-full">
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mb-4 mx-auto transition-transform group-hover:scale-110"
                  style={{ background: config.data.colorLight }}
                >
                  {icon}
                </div>
                <p className="text-sm font-semibold text-gray-800 leading-snug">{text}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
