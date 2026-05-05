import CallButton from '@/components/ui/CallButton'
import type { ClinicConfig } from '@/lib/types'

const ILLUSTRATIONS: Record<string, { icons: string[]; label: string }> = {
  dental:  { icons: ['🦷', '😁', '🪥'], label: 'Dental Care' },
  skin:    { icons: ['✨', '💆', '🌸'], label: 'Skin Care'   },
  general: { icons: ['🏥', '❤️', '💊'], label: 'Healthcare'  },
}

export default function Hero({ config }: { config: ClinicConfig }) {
  const illus = ILLUSTRATIONS[config.typeKey] ?? ILLUSTRATIONS.general

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-[68px] overflow-hidden"
      style={{
        background: `linear-gradient(135deg, ${config.data.colorLight} 0%, #ffffff 55%, ${config.data.colorLight}55 100%)`,
      }}
    >
      {/* Blurred blobs */}
      <div
        className="absolute -top-24 -left-24 w-[500px] h-[500px] rounded-full opacity-30 blur-3xl pointer-events-none"
        style={{ background: config.data.color }}
      />
      <div
        className="absolute -bottom-24 -right-24 w-[400px] h-[400px] rounded-full opacity-20 blur-3xl pointer-events-none"
        style={{ background: config.data.colorDark }}
      />

      <div className="relative max-w-6xl mx-auto px-5 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center py-16">

          {/* ── LEFT: Content ── */}
          <div className="order-2 lg:order-1">
            {/* Badge */}
            <div
              className="animate-fade-up inline-flex items-center gap-2 text-xs font-bold px-4 py-2 rounded-full border mb-6"
              style={{ background: config.data.colorLight, color: config.data.colorDark, borderColor: config.data.color + '60' }}
            >
              <span
                className="w-2 h-2 rounded-full animate-pulse"
                style={{ background: config.data.color }}
              />
              Trusted {config.type} Clinic · {config.city}
            </div>

            {/* Headline */}
            <h1 className="animate-fade-up delay-100 text-4xl sm:text-5xl xl:text-6xl font-black text-gray-900 leading-[1.1] mb-5">
              {config.name}
            </h1>

            <p
              className="animate-fade-up delay-200 text-lg sm:text-xl font-semibold mb-4"
              style={{ color: config.data.color }}
            >
              {config.data.label} Specialists in {config.city}
            </p>

            <p className="animate-fade-up delay-300 text-gray-500 text-base mb-10 max-w-md leading-relaxed">
              {config.data.heroDesc}
            </p>

            {/* CTAs */}
            <div className="animate-fade-up delay-400 flex flex-wrap gap-4 mb-10">
              <a
                href={config.waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="relative inline-flex items-center gap-2.5 text-white font-bold px-8 py-4 rounded-full text-base transition-all hover:-translate-y-1 hover:shadow-2xl shadow-lg"
                style={{
                  background: `linear-gradient(135deg, #25D366, #128C7E)`,
                  boxShadow: '0 8px 24px rgba(37,211,102,0.4)',
                }}
              >
                📱 Book on WhatsApp
              </a>
              <CallButton href={config.callLink} color={config.data.color} />
            </div>

            {/* Trust pills */}
            <div className="animate-fade-up delay-500 flex flex-wrap gap-6">
              {[
                { v: config.rating,     suffix: '★',  label: 'Google Rating'      },
                { v: config.patients,   suffix: '+',  label: 'Happy Patients'      },
                { v: config.experience, suffix: '+',  label: 'Years Experience'    },
              ].map(({ v, suffix, label }) => (
                <div key={label} className="flex flex-col">
                  <span className="text-2xl font-black text-gray-900">{v}{suffix}</span>
                  <span className="text-xs text-gray-400 font-medium">{label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* ── RIGHT: Illustration ── */}
          <div className="order-1 lg:order-2 flex justify-center items-center">
            <div className="relative w-80 h-80 sm:w-96 sm:h-96">
              {/* Main circle */}
              <div
                className="absolute inset-0 rounded-[40%_60%_60%_40%/40%_40%_60%_60%] flex items-center justify-center"
                style={{ background: `linear-gradient(135deg, ${config.data.color}22, ${config.data.colorDark}44)` }}
              >
                <span className="text-8xl sm:text-9xl animate-float-slow select-none">
                  {illus.icons[0]}
                </span>
              </div>

              {/* Orbiting icons */}
              <div
                className="absolute -top-4 -right-4 w-20 h-20 rounded-2xl flex items-center justify-center text-4xl shadow-lg animate-float"
                style={{ background: config.data.colorLight, border: `2px solid ${config.data.color}30` }}
              >
                {illus.icons[1]}
              </div>
              <div
                className="absolute -bottom-4 -left-4 w-16 h-16 rounded-2xl flex items-center justify-center text-3xl shadow-lg animate-float-delay"
                style={{ background: config.data.colorLight, border: `2px solid ${config.data.color}30` }}
              >
                {illus.icons[2]}
              </div>

              {/* WhatsApp booking card */}
              <div className="absolute -right-6 bottom-12 glass rounded-2xl px-4 py-3 shadow-xl animate-float-slow flex items-center gap-3 min-w-[160px]">
                <div className="w-9 h-9 bg-[#25D366] rounded-xl flex items-center justify-center text-lg shrink-0">
                  📱
                </div>
                <div>
                  <p className="text-xs font-black text-gray-800">Book Now</p>
                  <p className="text-xs text-gray-400">via WhatsApp</p>
                </div>
              </div>

              {/* Rating card */}
              <div className="absolute -left-8 top-12 glass rounded-2xl px-4 py-3 shadow-xl animate-float flex items-center gap-2">
                <span className="text-amber-400 text-sm">★★★★★</span>
                <span className="text-xs font-black text-gray-800">{config.rating}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50">
        <span className="text-xs text-gray-400 font-medium">Scroll to explore</span>
        <div className="w-5 h-8 border-2 border-gray-300 rounded-full flex justify-center pt-1.5">
          <div className="w-1 h-2 bg-gray-400 rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  )
}
