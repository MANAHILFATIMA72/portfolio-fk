'use client'

import { Container } from '@/components/common/container'
import { sectionClass } from '@/components/common/section-header'
import { MailIcon, LinkedinIcon, GithubIcon, WhatsappIcon, DownloadIcon } from '@/components/common/brand-icons'
import { FadeIn } from '@/components/motion'
import { profileData } from '@/lib/data/profile'

export function ContactSection() {
  const channels = [
    { label: 'Email', value: profileData.email, href: `mailto:${profileData.email}`, Icon: MailIcon },
    { label: 'LinkedIn', value: 'manahilfatima-dev', href: profileData.linkedin, Icon: LinkedinIcon },
    { label: 'GitHub', value: 'MANAHILFATIMA72', href: profileData.github, Icon: GithubIcon },
    { label: 'WhatsApp', value: profileData.phone, href: profileData.whatsapp, Icon: WhatsappIcon },
  ]

  return (
    <section id="contact" className={sectionClass}>
      <Container>
        <FadeIn>
          <div className="rounded-3xl border border-white/10 bg-gradient-to-b from-blue-500/10 to-transparent px-6 py-12 text-center md:px-12 md:py-16">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-400">Contact</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white md:text-5xl">Let’s work together</h2>
            <p className="mx-auto mt-4 max-w-xl text-gray-400 md:text-lg">
              I’m looking for Unity, full-stack and Flutter roles and internships. The fastest way to reach me is email.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a
                href={`mailto:${profileData.email}`}
                className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-semibold text-black transition hover:bg-gray-200"
              >
                <MailIcon className="h-4 w-4" />
                Send an email
              </a>
              {profileData.resumes.map((cv) => (
                <a
                  key={cv.url}
                  href={cv.url}
                  download
                  className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:border-white/40 hover:bg-white/10"
                >
                  <DownloadIcon className="h-4 w-4" />
                  {cv.label}
                </a>
              ))}
            </div>

            <div className="mx-auto mt-10 grid max-w-4xl grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {channels.map(({ label, value, href, Icon }) => {
                const external = href.startsWith('http')
                return (
                  <a
                    key={label}
                    href={href}
                    target={external ? '_blank' : undefined}
                    rel={external ? 'noopener noreferrer' : undefined}
                    className="flex items-center gap-3 rounded-xl border border-white/10 bg-black/20 p-4 text-left transition-colors hover:border-blue-500/40"
                  >
                    <Icon className="h-5 w-5 shrink-0 text-blue-300" />
                    <div className="min-w-0">
                      <p className="text-xs text-gray-500">{label}</p>
                      <p className="truncate text-sm font-medium text-white">{value}</p>
                    </div>
                  </a>
                )
              })}
            </div>
          </div>
        </FadeIn>
      </Container>
    </section>
  )
}
