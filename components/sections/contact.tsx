import { Container } from '@/components/common/container'
import { FadeIn } from '@/components/motion'
import { profileData } from '@/lib/data/profile'
import Link from 'next/link'

export function ContactSection() {
  return (
    <section id="contact" className="relative py-24 md:py-32">
      <Container>
        <FadeIn>
          <div className="text-center space-y-8 max-w-2xl mx-auto">
            <div className="space-y-4">
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
                Let&apos;s Work Together
              </h2>
              <p className="text-lg text-gray-400">
                I&apos;m always interested in hearing about new projects and opportunities.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
              <a
                href={`mailto:${profileData.email}`}
                className="px-8 py-3 rounded-lg bg-white text-black font-medium hover:bg-gray-100 transition-colors"
              >
                Send me an Email
              </a>
              <Link
                href="/"
                className="px-8 py-3 rounded-lg border border-white/20 text-white hover:bg-white/10 transition-colors"
              >
                Schedule a Call
              </Link>
            </div>

            <div className="pt-12 border-t border-white/10">
              <p className="text-gray-400 mb-4">Or connect with me on social media:</p>
              <div className="flex gap-4 justify-center">
                {profileData.social.map((link) => (
                  <a
                    key={link.label}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-400 hover:text-white transition-colors"
                    aria-label={link.label}
                  >
                    <span className="text-sm font-medium">{link.label}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </FadeIn>
      </Container>
    </section>
  )
}
