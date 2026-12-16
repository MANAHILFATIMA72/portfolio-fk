'use client'

import { useState, useEffect } from 'react'
import { Container } from '@/components/common/container'
import { DownloadIcon } from '@/components/common/brand-icons'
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

  const cv = profileData.resumes[0]

  return (
    <nav
      className={cn(
        'fixed inset-x-0 top-0 z-50 border-b backdrop-blur-md transition-colors duration-300',
        isScrolled || isOpen ? 'border-white/10 bg-black/70' : 'border-transparent bg-black/30'
      )}
    >
      <Container>
        <div className="flex h-16 items-center justify-between">
          <a href="#hero" className="text-lg font-bold tracking-tight gradient-text">
            MF
          </a>

          <div className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="rounded-lg px-3 py-2 text-sm font-medium text-gray-400 transition-colors hover:bg-white/5 hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </div>

          <a
            href={cv.url}
            download
            className="hidden items-center gap-2 rounded-lg bg-white px-4 py-2 text-sm font-semibold text-black transition hover:bg-gray-200 md:inline-flex"
          >
            <DownloadIcon className="h-4 w-4" />
            CV
          </a>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="rounded-lg p-2 hover:bg-white/10 md:hidden"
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
                className="block rounded-lg px-4 py-2.5 text-gray-300 transition-colors hover:bg-white/10 hover:text-white"
              >
                {item.label}
              </a>
            ))}
            {profileData.resumes.map((r) => (
              <a
                key={r.url}
                href={r.url}
                download
                onClick={() => setIsOpen(false)}
                className="block rounded-lg px-4 py-2.5 text-gray-300 transition-colors hover:bg-white/10 hover:text-white"
              >
                Download {r.label}
              </a>
            ))}
          </div>
        )}
      </Container>
    </nav>
  )
}
