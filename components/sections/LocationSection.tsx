import type { ClinicConfig } from '@/lib/types'

export default function LocationSection({ config }: { config: ClinicConfig }) {
  const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(config.name + ' ' + config.city)}&output=embed&z=15`

  return (
    <section id="location" className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-5">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-black text-gray-900 mb-3">Find Us</h2>
          <p className="text-gray-500">Visit {config.name} in {config.city}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          {/* Map */}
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

          {/* Info */}
          <div className="flex flex-col gap-6">
            {[
              { icon: '📍', label: 'Address',   content: config.address },
              { icon: '🕐', label: 'Clinic Hours', content: 'Mon–Sat: 9:00 AM – 8:00 PM\nSunday: 10:00 AM – 2:00 PM' },
              { icon: '📞', label: 'Phone',     content: `+${config.phone}`, href: config.callLink },
              { icon: '💬', label: 'WhatsApp',  content: 'Instant appointment booking', href: config.waLink, wa: true },
            ].map(({ icon, label, content, href, wa }) => (
              <div key={label} className="flex gap-4 items-start">
                <span className="text-2xl shrink-0 mt-0.5">{icon}</span>
                <div>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-1">{label}</p>
                  {href ? (
                    <a
                      href={href}
                      target={wa ? '_blank' : undefined}
                      rel={wa ? 'noopener noreferrer' : undefined}
                      className="text-sm font-semibold hover:underline"
                      style={{ color: wa ? '#25D366' : config.data.color }}
                    >
                      {content}
                    </a>
                  ) : (
                    <p className="text-sm text-gray-700 whitespace-pre-line">{content}</p>
                  )}
                </div>
              </div>
            ))}

            <a
              href={config.waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#128C7E] text-white font-bold px-7 py-4 rounded-full transition-all hover:-translate-y-0.5 shadow-[0_4px_16px_rgba(37,211,102,0.35)] mt-2 w-fit"
            >
              📱 Book on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
