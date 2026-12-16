'use client'

import { motion } from 'framer-motion'
import { Container } from '@/components/common/container'
import { socialIcon, DownloadIcon, ArrowUpRightIcon } from '@/components/common/brand-icons'
import { profileData, experienceData } from '@/lib/data/profile'

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' as const } },
}

export function HeroSection() {
  const job = experienceData[0]
  const [firstName, ...rest] = profileData.name.split(' ')

  return (
    <section id="hero" className="relative pt-12 pb-12 md:pt-20 md:pb-16">
      <Container>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.3fr_1fr] lg:gap-14">
          {/* Left: intro */}
          <motion.div initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.08 } } }}>
            <motion.p
              variants={fadeUp}
              className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              Open to roles and internships
            </motion.p>

            <motion.h1 variants={fadeUp} className="mt-5 text-5xl font-extrabold tracking-tight text-slate-900 md:text-6xl lg:text-7xl">
              {firstName} <span className="text-gradient">{rest.join(' ')}</span>
            </motion.h1>

            <motion.p variants={fadeUp} className="mt-4 text-lg font-semibold text-slate-700 md:text-xl">
              {profileData.title}
            </motion.p>

            <motion.p variants={fadeUp} className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 md:text-lg">
              {profileData.bio}
            </motion.p>

            <motion.div variants={fadeUp} className="mt-7 flex flex-wrap items-center gap-3">
              <a href="#projects" className="btn-solid">
                View my work
                <ArrowUpRightIcon className="h-4 w-4" />
              </a>
              {profileData.resumes.map((cv) => (
                <a key={cv.url} href={cv.url} download className="btn-outline">
                  <DownloadIcon className="h-4 w-4" />
                  {cv.label}
                </a>
              ))}
            </motion.div>

            <motion.div variants={fadeUp} className="mt-7 flex items-center gap-2">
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
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 shadow-sm transition hover:-translate-y-0.5 hover:border-indigo-300 hover:text-indigo-600"
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                )
              })}
              <span className="ml-2 text-sm text-slate-500">📍 {profileData.location}</span>
            </motion.div>
          </motion.div>

          {/* Right: highlight card */}
          <motion.div
            initial={{ opacity: 0, y: 24, rotate: 1 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="relative"
          >
            <div className="absolute -inset-3 rounded-[28px] bg-gradient-to-br from-indigo-400/30 via-violet-400/20 to-pink-300/30 blur-2xl" />
            <div className="card relative overflow-hidden p-6 md:p-7">
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-indigo-500 via-violet-500 to-pink-500" />
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Latest role</p>
              <div className="mt-3 flex items-start gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-2xl">🎮</div>
                <div>
                  <p className="font-semibold text-slate-900">{job.role}</p>
                  <p className="text-sm text-slate-500">
                    {job.company} · {job.period}
                  </p>
                </div>
              </div>
              {job.link && (
                <a
                  href={job.link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3 text-sm font-medium text-indigo-700 transition hover:bg-indigo-50"
                >
                  <span>💎 {job.link.label}</span>
                  <ArrowUpRightIcon className="h-4 w-4" />
                </a>
              )}

              <div className="mt-5 grid grid-cols-3 gap-3">
                {profileData.highlights.map((h) => (
                  <div key={h.label} className="rounded-xl border border-slate-100 bg-slate-50/60 p-3">
                    <p className="text-2xl font-bold text-slate-900">{h.value}</p>
                    <p className="mt-1 text-[11px] leading-snug text-slate-500">{h.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  )
}
