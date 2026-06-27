import { Container } from '@/components/common/container'
import { profileData } from '@/lib/data/profile'
import Link from 'next/link'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="relative border-t border-white/10 bg-black/30">
      <Container className="py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold">
              {profileData.name.split(' ')[0]}
            </h3>
            <p className="text-gray-400 text-sm">
              {profileData.subtitle}
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-semibold text-white">Navigation</h4>
            <nav className="space-y-2">
              {[
                { label: 'About', href: '#about' },
                { label: 'Projects', href: '#projects' },
                { label: 'Experience', href: '#experience' },
              ].map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="block text-gray-400 hover:text-white transition-colors text-sm"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Social Links */}
          <div className="space-y-4">
            <h4 className="font-semibold text-white">Connect</h4>
            <div className="flex gap-4">
              {profileData.social.map((link) => (
                <a
                  key={link.label}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white transition-colors"
                  aria-label={link.label}
                >
                  <div className="w-5 h-5 flex items-center justify-center">
                    <span className="text-sm">{link.icon[0].toUpperCase()}</span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

        {/* Bottom Section */}
        <div className="pt-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <p className="text-gray-500 text-sm">
            © {currentYear} {profileData.name}. All rights reserved.
          </p>
          <p className="text-gray-500 text-sm">
            Designed & built with care
          </p>
        </div>
      </Container>
    </footer>
  )
}
