import Link from 'next/link'
import ScrollReveal from '@/components/ui/ScrollReveal'
import ServiceCard from '@/components/ui/ServiceCard'
import type { ClinicConfig } from '@/lib/types'

export default function ServicesPreview({ config }: { config: ClinicConfig }) {
  return (
    <section id="services" className="py-24 bg-gray-50">
      <div className="max-w-6xl mx-auto px-5">
        <ScrollReveal className="text-center mb-14">
          <p className="text-sm font-bold uppercase tracking-widest mb-3" style={{ color: config.data.color }}>
            What We Offer
          </p>
          <h2 className="text-4xl sm:text-5xl font-black text-gray-900 mb-4">Our Services</h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto">
            Expert care for every patient in {config.city}
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {config.data.services.map((service, i) => {
            const msg = encodeURIComponent(`Hi, I want to book an appointment for ${service.title} at ${config.name}`)
            const waLink = `https://wa.me/${config.phone}?text=${msg}`
            return (
              <ScrollReveal key={service.title} delay={i * 80}>
                <ServiceCard
                  service={service}
                  waLink={waLink}
                  color={config.data.color}
                  colorLight={config.data.colorLight}
                />
              </ScrollReveal>
            )
          })}
        </div>

        <ScrollReveal className="text-center mt-12">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 font-bold px-8 py-4 rounded-full border-2 transition-all hover:-translate-y-0.5"
            style={{ borderColor: config.data.color, color: config.data.color }}
          >
            View All Services →
          </Link>
        </ScrollReveal>
      </div>
    </section>
  )
}
