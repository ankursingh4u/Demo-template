'use client'

import type { ServiceItem } from '@/lib/types'

interface Props {
  service: ServiceItem
  waLink: string
  color: string
  colorLight: string
}

export default function ServiceCard({ service, waLink, color, colorLight }: Props) {
  return (
    <div
      className="group bg-white rounded-2xl p-7 border border-gray-100 transition-all duration-300 cursor-pointer h-full flex flex-col"
      style={{ boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}
      onMouseEnter={e => {
        const el = e.currentTarget as HTMLElement
        el.style.transform = 'translateY(-8px)'
        el.style.boxShadow = `0 20px 40px ${color}25`
        el.style.borderColor = color + '40'
      }}
      onMouseLeave={e => {
        const el = e.currentTarget as HTMLElement
        el.style.transform = 'translateY(0)'
        el.style.boxShadow = '0 2px 12px rgba(0,0,0,0.06)'
        el.style.borderColor = 'rgb(243 244 246)'
      }}
    >
      <div
        className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl mb-5 transition-transform group-hover:scale-110"
        style={{ background: colorLight }}
      >
        {service.icon}
      </div>
      <h3 className="text-base font-bold text-gray-900 mb-2">{service.title}</h3>
      <p className="text-sm text-gray-500 mb-4 flex-1 leading-relaxed">{service.desc}</p>
      <div className="flex items-center justify-between">
        <span className="text-sm font-semibold" style={{ color }}>{service.price}</span>
        <a
          href={waLink}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs font-bold px-4 py-2 rounded-full text-white"
          style={{ background: '#25D366' }}
          onClick={e => e.stopPropagation()}
        >
          Book →
        </a>
      </div>
    </div>
  )
}
