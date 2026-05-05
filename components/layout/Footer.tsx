import Link from 'next/link'
import type { ClinicConfig } from '@/lib/types'

export default function Footer({ config }: { config: ClinicConfig }) {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-gray-900 text-gray-400 pt-16 pb-6">
      <div className="max-w-6xl mx-auto px-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-3 text-white font-black text-xl mb-3">
              <span className="text-2xl">{config.data.icon}</span>
              <span>{config.name}</span>
            </div>
            <p className="text-sm leading-relaxed">
              Trusted {config.type} care in {config.city}.<br />
              Your health is our priority.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Quick Links</h4>
            <div className="flex flex-col gap-2.5">
              {[['/#home','Home'],['  /services','Services'],['/about','About'],['/contact','Contact']].map(([href, label]) => (
                <Link key={href} href={href} className="text-sm hover:text-white transition-colors">
                  {label}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Contact Us</h4>
            <div className="flex flex-col gap-2.5 text-sm">
              <a href={config.callLink} className="hover:text-white transition-colors">
                📞 +{config.phone}
              </a>
              <a href={config.waLink} target="_blank" rel="noopener noreferrer" className="hover:text-[#25D366] transition-colors">
                💬 WhatsApp Us
              </a>
              <p>📍 {config.city}</p>
              <p>🕐 Mon–Sat: 9 AM – 8 PM</p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-6 text-center text-xs">
          © {year} {config.name}. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
