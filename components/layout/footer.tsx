import { Container } from '@/components/common/container'
import { socialIcon } from '@/components/common/brand-icons'
import { profileData } from '@/lib/data/profile'

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white/60 backdrop-blur">
      <Container className="flex flex-col items-center justify-between gap-4 py-6 text-sm text-slate-500 md:flex-row">
        <p>
          © {new Date().getFullYear()} {profileData.name} · {profileData.location}
        </p>
        <div className="flex items-center gap-1">
          {profileData.social.map((s) => {
            const Icon = socialIcon[s.icon]
            const external = s.url.startsWith('http')
            return (
              <a
                key={s.label}
                href={s.url}
                target={external ? '_blank' : undefined}
                rel={external ? 'noopener noreferrer' : undefined}
                aria-label={s.label}
                title={s.label}
                className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 transition hover:bg-indigo-50 hover:text-indigo-600"
              >
                <Icon className="h-4 w-4" />
              </a>
            )
          })}
        </div>
      </Container>
    </footer>
  )
}
