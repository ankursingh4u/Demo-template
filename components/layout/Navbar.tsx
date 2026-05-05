'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

interface NavbarProps {
  clinicName: string
  icon: string
  waLink: string
}

export default function Navbar({ clinicName, icon, waLink }: NavbarProps) {
  const [open, setOpen]       = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    { href: '/#home',     label: 'Home'     },
    { href: '/services',  label: 'Services'  },
    { href: '/about',     label: 'About'     },
    { href: '/contact',   label: 'Contact'   },
  ]

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 h-[68px] bg-white/95 backdrop-blur-sm transition-all duration-200 ${
        scrolled ? 'border-b border-gray-100 shadow-sm' : 'border-b border-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 h-full flex items-center gap-6">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 font-black text-lg text-gray-900 shrink-0">
          <span className="text-2xl">{icon}</span>
          <span className="hidden sm:block">{clinicName}</span>
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-7 ml-auto">
          {links.map(l => (
            <Link
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-gray-600 hover:text-[var(--primary)] transition-colors"
            >
              {l.label}
            </Link>
          ))}
        </div>

        {/* Desktop CTA */}
        <a
          href={waLink}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#128C7E] text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-all ml-4 shrink-0"
        >
          📱 WhatsApp
        </a>

        {/* Hamburger */}
        <button
          className="md:hidden ml-auto text-2xl text-gray-700 leading-none"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-white border-b border-gray-100 shadow-md">
          {links.map(l => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block px-6 py-4 text-sm font-medium text-gray-700 border-b border-gray-50 hover:text-[var(--primary)]"
            >
              {l.label}
            </Link>
          ))}
          <div className="p-4">
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-[#25D366] text-white font-semibold py-3 rounded-full w-full"
            >
              📱 Book on WhatsApp
            </a>
          </div>
        </div>
      )}
    </nav>
  )
}
