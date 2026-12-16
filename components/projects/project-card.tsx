'use client'

import { motion } from 'framer-motion'
import { ArrowUpRightIcon, GithubIcon } from '@/components/common/brand-icons'
import type { Project } from '@/lib/types'

const categoryLabel: Record<Project['category'], string> = {
  game: 'Game',
  web: 'Web',
  mobile: 'Mobile',
}

const coverGradient: Record<Project['category'], string> = {
  game: 'from-purple-600/30 via-blue-600/10 to-transparent',
  web: 'from-blue-600/30 via-cyan-600/10 to-transparent',
  mobile: 'from-cyan-600/30 via-emerald-600/10 to-transparent',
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
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] transition-colors hover:border-blue-500/40"
    >
      {/* Cover */}
      <div className={`relative aspect-[16/9] overflow-hidden bg-gradient-to-br ${coverGradient[project.category]}`}>
        {media?.video ? (
          <video
            src={media.video}
            className="h-full w-full object-cover"
            muted
            loop
            playsInline
            autoPlay
            preload="metadata"
          />
        ) : media?.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={media.image} alt={`${project.title} screenshot`} className="h-full w-full object-cover" loading="lazy" />
        ) : (
          <div className="flex h-full items-center justify-center">
            <span className="text-6xl transition-transform duration-300 group-hover:scale-110" aria-hidden="true">
              {project.icon}
            </span>
          </div>
        )}

        <div className="absolute left-3 top-3 flex gap-2">
          <span className="rounded-full bg-black/60 px-2.5 py-1 text-xs font-medium text-white backdrop-blur">
            {categoryLabel[project.category]}
          </span>
          {project.shipped && (
            <span className="rounded-full bg-emerald-500/80 px-2.5 py-1 text-xs font-medium text-white backdrop-blur">
              Shipped
            </span>
          )}
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5 md:p-6">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="text-xl font-semibold text-white">{project.title}</h3>
          {project.year && <span className="shrink-0 text-xs text-gray-500">{project.year}</span>}
        </div>
        <p className="mt-1 text-sm text-gray-400">{project.tagline}</p>
        <p className="mt-3 text-xs font-medium uppercase tracking-wider text-blue-300/80">{project.role}</p>

        <ul className="mt-3 space-y-2">
          {project.highlights.map((h) => (
            <li key={h} className="flex gap-2.5 text-sm leading-relaxed text-gray-300">
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gray-500" />
              {h}
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-5">
          <div className="flex flex-wrap gap-1.5">
            {project.tech.map((t) => (
              <span key={t} className="rounded-md bg-white/5 px-2 py-0.5 text-xs text-gray-300">
                {t}
              </span>
            ))}
          </div>

          {(links.live || links.playStore || links.github) && (
            <div className="mt-4 flex flex-wrap gap-4 border-t border-white/10 pt-4 text-sm font-medium">
              {links.playStore && (
                <a href={links.playStore} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-blue-300 hover:text-blue-200">
                  Google Play <ArrowUpRightIcon className="h-4 w-4" />
                </a>
              )}
              {links.live && (
                <a href={links.live} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-blue-300 hover:text-blue-200">
                  Live demo <ArrowUpRightIcon className="h-4 w-4" />
                </a>
              )}
              {links.github && (
                <a href={links.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-gray-300 hover:text-white">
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
