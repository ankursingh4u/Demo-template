import ScrollReveal from '@/components/ui/ScrollReveal'
import type { ClinicConfig } from '@/lib/types'

export default function BookingCTA({ config }: { config: ClinicConfig }) {
  return (
    <section id="book" className="py-24 relative overflow-hidden">
      {/* Animated gradient background */}
      <div
        className="absolute inset-0 gradient-animate"
        style={{
          background: `linear-gradient(-45deg, ${config.data.color}, ${config.data.colorDark}, #1a1a2e, ${config.data.color}cc)`,
          backgroundSize: '400% 400%',
        }}
      />

      {/* Decorative circles */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-10"
        style={{ background: 'radial-gradient(circle, white, transparent)' }} />
      <div className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full opacity-10"
        style={{ background: 'radial-gradient(circle, white, transparent)' }} />

      <div className="relative max-w-4xl mx-auto px-5 text-center">
        <ScrollReveal>
          <div className="inline-flex items-center gap-2 bg-white/15 border border-white/25 text-white text-xs font-bold px-4 py-2 rounded-full mb-6">
            <span className="w-2 h-2 bg-[#25D366] rounded-full animate-pulse" />
            Quick Appointment Booking
          </div>

          <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">
            Book at {config.name}
          </h2>
          <p className="text-white/70 text-lg mb-10">
            One tap to WhatsApp — no forms, no queues, instant confirmation
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={config.waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="relative inline-flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#128C7E] text-white font-black px-10 py-5 rounded-full text-lg shadow-[0_8px_32px_rgba(37,211,102,0.5)] hover:shadow-[0_12px_40px_rgba(37,211,102,0.6)] hover:-translate-y-1 transition-all"
            >
              📱 Book on WhatsApp
            </a>
            <a
              href={config.callLink}
              className="inline-flex items-center justify-center gap-3 bg-white/10 hover:bg-white/20 border-2 border-white/40 hover:border-white/70 text-white font-black px-10 py-5 rounded-full text-lg hover:-translate-y-1 transition-all backdrop-blur"
            >
              📞 Call Now
            </a>
          </div>

          {/* Social proof */}
          <div className="flex items-center justify-center gap-6 mt-10 text-white/60 text-sm">
            <span>⭐ {config.rating} Rating</span>
            <span>·</span>
            <span>👥 {config.patients}+ Patients</span>
            <span>·</span>
            <span>🕐 Quick Response</span>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
