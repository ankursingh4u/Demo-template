'use client'

import { useState, type FormEvent } from 'react'

interface ContactFormProps {
  waLink: string
  phone: string
  clinicName: string
  primaryColor: string
}

export default function ContactForm({ waLink, phone, clinicName, primaryColor }: ContactFormProps) {
  const [name,    setName]    = useState('')
  const [userPhone, setUserPhone] = useState('')
  const [message, setMessage] = useState('')

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    const text = `Hi, my name is ${name}. ${message} My phone: ${userPhone}`
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(text)}`
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  const inputClass =
    'w-full px-4 py-3.5 rounded-xl border border-gray-200 text-sm text-gray-800 outline-none transition-all focus:border-[var(--field-focus)] focus:shadow-[0_0_0_3px_var(--field-shadow)]'

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4" style={{ '--field-focus': primaryColor, '--field-shadow': primaryColor + '22' } as React.CSSProperties}>
      <div>
        <label className="block text-xs font-bold text-gray-600 mb-1.5 uppercase tracking-wide">
          Your Name <span className="text-red-400">*</span>
        </label>
        <input
          type="text"
          required
          placeholder="e.g. Rahul Sharma"
          value={name}
          onChange={e => setName(e.target.value)}
          className={inputClass}
        />
      </div>

      <div>
        <label className="block text-xs font-bold text-gray-600 mb-1.5 uppercase tracking-wide">
          Phone Number <span className="text-red-400">*</span>
        </label>
        <input
          type="tel"
          required
          placeholder="e.g. 9876543210"
          value={userPhone}
          onChange={e => setUserPhone(e.target.value)}
          className={inputClass}
        />
      </div>

      <div>
        <label className="block text-xs font-bold text-gray-600 mb-1.5 uppercase tracking-wide">
          Message
        </label>
        <textarea
          rows={4}
          placeholder={`I want to book an appointment at ${clinicName}...`}
          value={message}
          onChange={e => setMessage(e.target.value)}
          className={inputClass + ' resize-none'}
        />
      </div>

      <button
        type="submit"
        className="w-full bg-[#25D366] hover:bg-[#128C7E] text-white font-bold py-4 rounded-full text-base transition-all hover:-translate-y-0.5 shadow-[0_4px_16px_rgba(37,211,102,0.35)] flex items-center justify-center gap-2 mt-2"
      >
        📱 Send via WhatsApp
      </button>
      <p className="text-center text-xs text-gray-400">
        This opens WhatsApp with your message pre-filled
      </p>
    </form>
  )
}
