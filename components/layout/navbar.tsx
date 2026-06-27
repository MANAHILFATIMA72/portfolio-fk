'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Container } from '@/components/common/container'
import { cn } from '@/lib/utils'

const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
]

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.23, 1, 0.320, 1] }}
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-500 backdrop-blur-md',
          isScrolled
            ? 'glass border-b border-white/15 bg-black/50'
            : 'glass bg-black/40 border-b border-transparent'
        )}
      >
        <Container>
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link href="/">
              <motion.div
                whileHover={{ scale: 1.08, rotate: 5 }}
                whileTap={{ scale: 0.92 }}
                className="text-lg font-bold tracking-tighter gradient-text"
              >
                MF
              </motion.div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-2">
              {navItems.map((item) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  whileHover={{ y: -2 }}
                  whileTap={{ y: 0 }}
                  className={cn(
                    'px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-300',
                    'text-gray-400 hover:text-white hover:bg-white/8'
                  )}
                >
                  {item.label}
                </motion.a>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="hidden md:flex items-center gap-3">
              <motion.a
                href="/resume/manahil-fatima-resume.pdf"
                download
                whileHover={{ y: -2 }}
                whileTap={{ y: 0 }}
                className="px-5 py-2.5 rounded-lg glass border border-white/20 text-white font-medium text-sm hover:border-white/40 transition-all duration-300"
              >
                Resume
              </motion.a>
              <motion.a
                href="#contact"
                whileHover={{ y: -2, boxShadow: '0 12px 24px rgba(59, 130, 246, 0.2)' }}
                whileTap={{ y: 0 }}
                className="px-6 py-2.5 rounded-lg bg-gradient-to-r from-white to-gray-100 text-black font-semibold text-sm hover:shadow-lg transition-all duration-300"
              >
                Contact
              </motion.a>
            </div>

            {/* Mobile Menu Button */}
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-white/10"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d={isOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'}
                />
              </svg>
            </motion.button>
          </div>

          {/* Mobile Navigation */}
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="md:hidden pb-4 space-y-2"
            >
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="block px-4 py-3 rounded-lg hover:bg-white/10 text-gray-300 hover:text-white transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#contact"
                className="block px-4 py-3 rounded-lg bg-white text-black font-medium hover:bg-gray-100 transition-colors"
                onClick={() => setIsOpen(false)}
              >
                Get in Touch
              </a>
            </motion.div>
          )}
        </Container>
      </motion.nav>
    </>
  )
}
