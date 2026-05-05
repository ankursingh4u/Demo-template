'use client'

import { useEffect, useRef, useState } from 'react'
import type { ClinicConfig } from '@/lib/types'

function useCountUp(target: number, duration = 1600) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  const started = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true
          const start = performance.now()
          const tick = (now: number) => {
            const p = Math.min((now - start) / duration, 1)
            const ease = 1 - Math.pow(1 - p, 3)
            setCount(Math.floor(ease * target))
            if (p < 1) requestAnimationFrame(tick)
            else setCount(target)
          }
          requestAnimationFrame(tick)
        }
      },
      { threshold: 0.3 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [target, duration])

  return { count, ref }
}

function CountStat({ value, label }: { value: string; label: string }) {
  const num = parseInt(value.replace(/\D/g, '')) || 0
  const suffix = value.replace(/[\d,]/g, '')
  const { count, ref } = useCountUp(num)
  const display = count >= 1000 ? count.toLocaleString('en-IN') : count

  return (
    <div ref={ref} className="text-center text-white">
      <div className="text-3xl sm:text-4xl font-black mb-1 tabular-nums">
        {display}{suffix}
      </div>
      <div className="text-sm opacity-75">{label}</div>
    </div>
  )
}

export default function TrustBar({ config }: { config: ClinicConfig }) {
  return (
    <section
      className="relative py-12 overflow-hidden"
      style={{ background: `linear-gradient(135deg, ${config.data.color}, ${config.data.colorDark})` }}
    >
      {/* Decorative circles */}
      <div className="absolute -top-12 -right-12 w-48 h-48 rounded-full opacity-10"
        style={{ background: 'white' }} />
      <div className="absolute -bottom-8 -left-8 w-32 h-32 rounded-full opacity-10"
        style={{ background: 'white' }} />

      <div className="relative max-w-6xl mx-auto px-5">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
          <CountStat value={`${config.rating}`} label="Google Rating ⭐" />
          <CountStat value={`${config.patients.replace(',', '')}+`} label="Patients Treated" />
          <CountStat value={`${config.experience}+`} label="Years Experience" />
          <div className="text-center text-white">
            <div className="text-3xl sm:text-4xl font-black mb-1">100%</div>
            <div className="text-sm opacity-75">Satisfaction Rate</div>
          </div>
        </div>
      </div>
    </section>
  )
}
