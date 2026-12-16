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
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 via-violet-600 to-fuchsia-600 px-6 py-10 text-center text-white shadow-xl md:px-12 md:py-14">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.15)_1px,transparent_1px)] bg-[size:20px_20px]" />
            <div className="relative">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-indigo-100">Contact</p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight md:text-5xl">Let’s work together</h2>
              <p className="mx-auto mt-3 max-w-xl text-indigo-100 md:text-lg">
                I’m looking for Unity, full-stack and Flutter roles and internships. The fastest way to reach me is email.
              </p>

              <div className="mt-7 flex flex-wrap justify-center gap-3">
                <a
                  href={`mailto:${profileData.email}`}
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-indigo-700 shadow transition hover:bg-indigo-50"
                >
                  <MailIcon className="h-4 w-4" />
                  Send an email
                </a>
                {profileData.resumes.map((cv) => (
                  <a
                    key={cv.url}
                    href={cv.url}
                    download
                    className="inline-flex items-center gap-2 rounded-xl border border-white/40 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
                  >
                    <DownloadIcon className="h-4 w-4" />
                    {cv.label}
                  </a>
                ))}
              </div>

              <div className="mx-auto mt-8 grid max-w-4xl grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {channels.map(({ label, value, href, Icon }) => {
                  const external = href.startsWith('http')
                  return (
                    <a
                      key={label}
                      href={href}
                      target={external ? '_blank' : undefined}
                      rel={external ? 'noopener noreferrer' : undefined}
                      title={value}
                      className="flex items-center gap-3 rounded-xl bg-white/10 p-4 text-left ring-1 ring-white/20 backdrop-blur transition hover:bg-white/20"
                    >
                      <Icon className="h-5 w-5 shrink-0" />
                      <div className="min-w-0">
                        <p className="text-xs text-indigo-100">{label}</p>
                        <p className="truncate text-sm font-semibold">{value}</p>
                      </div>
                    </a>
                  )
                })}
              </div>
            </div>
          </div>
        </FadeIn>
      </Container>
    </section>
  )
}
