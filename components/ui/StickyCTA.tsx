'use client'

interface StickyCTAProps {
  waLink: string
  callLink: string
}

export default function StickyCTA({ waLink, callLink }: StickyCTAProps) {
  return (
    <>
      {/* Mobile sticky bottom bar */}
      <div className="fixed bottom-0 left-0 right-0 z-50 grid grid-cols-2 h-16 shadow-[0_-4px_20px_rgba(0,0,0,0.15)] md:hidden">
        <a
          href={waLink}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 bg-[#25D366] active:bg-[#128C7E] text-white font-bold text-base"
        >
          📱 WhatsApp
        </a>
        <a
          href={callLink}
          className="flex items-center justify-center gap-2 bg-[#1565C0] active:bg-[#0D47A1] text-white font-bold text-base"
        >
          📞 Call Now
        </a>
      </div>

      {/* Desktop floating WhatsApp button */}
      <a
        href={waLink}
        target="_blank"
        rel="noopener noreferrer"
        title="Chat on WhatsApp"
        aria-label="Chat on WhatsApp"
        className="hidden md:flex fixed bottom-8 right-8 z-50 w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#128C7E] items-center justify-center text-2xl shadow-[0_4px_20px_rgba(37,211,102,0.45)] hover:shadow-[0_6px_28px_rgba(37,211,102,0.55)] hover:scale-110 transition-all"
      >
        📱
      </a>
    </>
  )
}
