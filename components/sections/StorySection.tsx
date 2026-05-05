import ScrollReveal from '@/components/ui/ScrollReveal'
import type { ClinicConfig } from '@/lib/types'

export default function StorySection({ config }: { config: ClinicConfig }) {
  const milestones = [
    { year: '2009', label: 'Clinic Founded',          desc: 'Started with a single room and one mission — affordable, honest healthcare for all.' },
    { year: '2013', label: 'First 1,000 Patients',    desc: 'Word spread fast. Patients came from across the city because of the care they received.' },
    { year: '2018', label: 'Expanded Facilities',     desc: 'Moved to a larger space with modern diagnostic equipment and a full support team.' },
    { year: '2024', label: `${config.patients}+ Patients`, desc: 'Today, thousands of families trust us as their first call for any health concern.' },
  ]

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Decorative blob */}
      <div
        className="absolute -right-40 top-0 w-[500px] h-[500px] rounded-full opacity-5 blur-3xl pointer-events-none"
        style={{ background: config.data.color }}
      />

      <div className="relative max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Left — story text */}
          <ScrollReveal direction="left">
            <p className="text-sm font-bold uppercase tracking-widest mb-4" style={{ color: config.data.color }}>
              Our Story
            </p>
            <h2 className="text-4xl sm:text-5xl font-black text-gray-900 leading-tight mb-6">
              Built on Trust,<br />Grown on Results.
            </h2>
            <p className="text-gray-500 text-lg leading-relaxed mb-5">
              {config.name} was founded with a belief that every patient deserves to be heard,
              understood, and treated with the same care a doctor would give their own family.
            </p>
            <p className="text-gray-500 leading-relaxed mb-5">
              Over the years, we&apos;ve served thousands of patients across {config.city} — from
              newborns to senior citizens, from routine checkups to complex conditions. Each patient
              has shaped how we practice medicine.
            </p>
            <p className="text-gray-500 leading-relaxed">
              We don&apos;t just treat illness. We build relationships. Many of our patients have been
              with us for over a decade — and that loyalty is the greatest honour we could receive.
            </p>
          </ScrollReveal>

          {/* Right — milestone timeline */}
          <ScrollReveal direction="right">
            <div className="relative pl-6 border-l-2" style={{ borderColor: config.data.color + '30' }}>
              {milestones.map(({ year, label, desc }, i) => (
                <div key={year} className="relative mb-10 last:mb-0">
                  {/* Dot */}
                  <div
                    className="absolute -left-[25px] top-1 w-5 h-5 rounded-full border-4 bg-white"
                    style={{ borderColor: config.data.color }}
                  />
                  <div
                    className="inline-block text-xs font-black px-3 py-1 rounded-full mb-2 text-white"
                    style={{ background: config.data.color }}
                  >
                    {year}
                  </div>
                  <h4 className="font-black text-gray-900 text-lg mb-1">{label}</h4>
                  <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
