'use client'

import { useState, useEffect } from 'react'
import { Container } from '@/components/common/container'
import { profileData } from '@/lib/data/profile'
import { cn } from '@/lib/utils'

const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Journey', href: '#journey' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
]

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav
      className={cn(
        'fixed inset-x-0 top-0 z-50 border-b backdrop-blur-md transition-all duration-300',
        isScrolled || isOpen ? 'border-slate-200/80 bg-white/80 shadow-sm' : 'border-transparent bg-transparent'
      )}
    >
      <Container>
        <div className="flex h-16 items-center justify-between">
          <a href="#hero" className="flex items-center gap-2 font-bold tracking-tight text-slate-900">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-600 to-violet-600 text-sm text-white">
              MF
            </span>
            <span className="hidden sm:inline">Manahil Fatima</span>
          </a>

          <div className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-indigo-50 hover:text-indigo-700"
              >
                {item.label}
              </a>
            ))}
            <a
              href={profileData.resumes[0].url}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-2 rounded-lg border border-indigo-200 px-3.5 py-1.5 text-sm font-semibold text-indigo-700 transition-colors hover:border-indigo-400 hover:bg-indigo-50"
            >
              Resume
            </a>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="rounded-lg p-2 text-slate-700 hover:bg-slate-100 md:hidden"
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
          >
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d={isOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'}
              />
            </svg>
          </button>
        </div>

        {isOpen && (
          <div className="space-y-1 pb-4 md:hidden">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="block rounded-lg px-4 py-2.5 text-slate-700 transition-colors hover:bg-indigo-50 hover:text-indigo-700"
              >
                {item.label}
              </a>
            ))}
            {profileData.resumes.map((r) => (
              <a
                key={r.url}
                href={r.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsOpen(false)}
                className="block rounded-lg px-4 py-2.5 font-medium text-indigo-700 transition-colors hover:bg-indigo-50"
              >
                {r.label}
              </a>
            ))}
          </div>
        )}
      </Container>
    </nav>
  )
}
