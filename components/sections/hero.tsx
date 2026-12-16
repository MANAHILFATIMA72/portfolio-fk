'use client'

import { motion } from 'framer-motion'
import { Container } from '@/components/common/container'
import { socialIcon, DownloadIcon, ArrowUpRightIcon } from '@/components/common/brand-icons'
import { profileData } from '@/lib/data/profile'
import { experienceData } from '@/lib/data/profile'

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' as const } },
}

export function HeroSection() {
  const [primaryCv, secondaryCv] = profileData.resumes
  const job = experienceData[0]

  return (
    <section id="hero" className="relative overflow-hidden pt-16 pb-20 md:pt-24 md:pb-28">
      {/* Soft background glow */}
      <div className="pointer-events-none absolute inset-0 -z-0">
        <div className="absolute -top-24 left-0 h-80 w-80 rounded-full bg-blue-600/15 blur-3xl" />
        <div className="absolute top-1/3 right-0 h-80 w-80 rounded-full bg-cyan-500/10 blur-3xl" />
      </div>

      <Container>
        <div className="relative grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
          {/* Left: intro */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{ visible: { transition: { staggerChildren: 0.08 } } }}
          >
            <motion.p
              variants={fadeUp}
              className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Open to roles and internships
            </motion.p>

            <motion.h1
              variants={fadeUp}
              className="mt-5 text-5xl font-bold tracking-tight text-white md:text-6xl lg:text-7xl"
            >
              {profileData.name}
            </motion.h1>

            <motion.p variants={fadeUp} className="mt-4 text-lg font-medium text-blue-300 md:text-xl">
              {profileData.title}
            </motion.p>

            <motion.p variants={fadeUp} className="mt-5 max-w-xl text-base leading-relaxed text-gray-400 md:text-lg">
              {profileData.bio}
            </motion.p>

            <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-3">
              <a
                href="#projects"
                className="inline-flex items-center rounded-lg bg-white px-6 py-3 text-sm font-semibold text-black transition hover:bg-gray-200"
              >
                View Projects
              </a>
              <a
                href={primaryCv.url}
                download
                className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:border-white/40 hover:bg-white/10"
              >
                <DownloadIcon className="h-4 w-4" />
                {primaryCv.label}
              </a>
              <a
                href={secondaryCv.url}
                download
                className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:border-white/40 hover:bg-white/10"
              >
                <DownloadIcon className="h-4 w-4" />
                {secondaryCv.label}
              </a>
            </motion.div>

            <motion.div variants={fadeUp} className="mt-8 flex items-center gap-3">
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
                    className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-gray-400 transition hover:border-blue-500/50 hover:text-white"
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                )
              })}
              <span className="ml-2 text-sm text-gray-500">{profileData.location}</span>
            </motion.div>
          </motion.div>

          {/* Right: highlight card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-sm md:p-8"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-500">Latest role</p>
            <p className="mt-3 text-lg font-semibold text-white">{job.role}</p>
            <p className="text-sm text-gray-400">
              {job.company} · {job.period}
            </p>
            {job.link && (
              <a
                href={job.link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-blue-300 hover:text-blue-200"
              >
                {job.link.label}
                <ArrowUpRightIcon className="h-4 w-4" />
              </a>
            )}

            <div className="mt-6 grid grid-cols-3 gap-4 border-t border-white/10 pt-6">
              {profileData.highlights.map((h) => (
                <div key={h.label}>
                  <p className="text-2xl font-bold text-white md:text-3xl">{h.value}</p>
                  <p className="mt-1 text-xs leading-snug text-gray-400">{h.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  )
}
