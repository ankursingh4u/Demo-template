'use client'

interface Props {
  href: string
  color: string
}

export default function CallButton({ href, color }: Props) {
  return (
    <a
      href={href}
      className="inline-flex items-center gap-2.5 font-bold px-8 py-4 rounded-full text-base border-2 transition-all hover:-translate-y-1"
      style={{ borderColor: color, color }}
      onMouseEnter={e => {
        ;(e.currentTarget as HTMLElement).style.background = color
        ;(e.currentTarget as HTMLElement).style.color = '#fff'
      }}
      onMouseLeave={e => {
        ;(e.currentTarget as HTMLElement).style.background = 'transparent'
        ;(e.currentTarget as HTMLElement).style.color = color
      }}
    >
      📞 Call Now
    </a>
  )
}
