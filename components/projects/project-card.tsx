'use client'

import { useEffect, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { ArrowUpRightIcon, GithubIcon } from '@/components/common/brand-icons'
import type { Project } from '@/lib/types'

const categoryLabel: Record<Project['category'], string> = {
  game: 'Game',
  web: 'Web',
  mobile: 'Mobile',
}

const coverGradient: Record<Project['category'], string> = {
  game: 'from-violet-200 via-fuchsia-100 to-pink-100',
  web: 'from-indigo-200 via-sky-100 to-cyan-100',
  mobile: 'from-emerald-200 via-teal-100 to-cyan-100',
}

/** Downloads and plays the demo only while the card is on screen. */
function VideoCover({ src, label }: { src: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null)
  const inView = useInView(ref, { amount: 0.3 })

  useEffect(() => {
    const video = ref.current
    if (!video) return
    if (inView) video.play().catch(() => {})
    else video.pause()
  }, [inView])

  return <video ref={ref} src={src} aria-label={label} className="h-full w-full object-cover object-top" muted loop playsInline preload="none" />
}

export function ProjectCard({ project }: { project: Project }) {
  const { media, links } = project

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 16 }}
      transition={{ duration: 0.35 }}
      className="card card-hover group flex h-full flex-col overflow-hidden"
    >
      {/* Cover */}
      <div className={`relative aspect-[16/9] overflow-hidden bg-gradient-to-br ${coverGradient[project.category]}`}>
        {media?.video ? (
          <VideoCover src={media.video} label={`${project.title} demo`} />
        ) : media?.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={media.image} alt={`${project.title} screenshot`} className="h-full w-full object-cover object-top" loading="lazy" />
        ) : (
          <div className="flex h-full items-center justify-center">
            <span className="flex h-20 w-20 items-center justify-center rounded-2xl bg-white/70 text-5xl shadow-lg backdrop-blur transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3" aria-hidden="true">
              {project.icon}
            </span>
          </div>
        )}

        <div className="absolute left-3 top-3 flex gap-2">
          <span className="rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold text-slate-700 shadow-sm">
            {categoryLabel[project.category]}
          </span>
          {project.shipped && (
            <span className="rounded-full bg-emerald-500 px-2.5 py-1 text-xs font-semibold text-white shadow-sm">Shipped</span>
          )}
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="text-lg font-bold text-slate-900">{project.title}</h3>
          {project.year && <span className="shrink-0 text-xs font-medium text-slate-400">{project.year}</span>}
        </div>
        <p className="mt-0.5 text-sm text-slate-500">{project.tagline}</p>
        <p className="mt-3 text-[11px] font-semibold uppercase tracking-wider text-indigo-600">{project.role}</p>

        <ul className="mt-2 space-y-1.5">
          {project.highlights.map((h) => (
            <li key={h} className="flex gap-2.5 text-sm leading-relaxed text-slate-600">
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-indigo-400" />
              {h}
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-4">
          <div className="flex flex-wrap gap-1.5">
            {project.tech.map((t) => (
              <span key={t} className="chip-muted">
                {t}
              </span>
            ))}
          </div>

          {(links.live || links.playStore || links.github) && (
            <div className="mt-4 flex flex-wrap gap-4 border-t border-slate-100 pt-3 text-sm font-semibold">
              {links.playStore && (
                <a href={links.playStore} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-indigo-700 hover:text-indigo-900">
                  Google Play <ArrowUpRightIcon className="h-4 w-4" />
                </a>
              )}
              {links.live && (
                <a href={links.live} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-indigo-700 hover:text-indigo-900">
                  Live demo <ArrowUpRightIcon className="h-4 w-4" />
                </a>
              )}
              {links.github && (
                <a href={links.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-slate-600 hover:text-slate-900">
                  <GithubIcon className="h-4 w-4" /> Code
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </motion.article>
  )
}
