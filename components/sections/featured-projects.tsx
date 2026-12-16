'use client'

import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { Container } from '@/components/common/container'
import { SectionHeader, sectionClass } from '@/components/common/section-header'
import { GithubIcon } from '@/components/common/brand-icons'
import { ProjectCard } from '@/components/projects/project-card'
import { projects } from '@/lib/data/projects'
import { profileData } from '@/lib/data/profile'
import type { ProjectCategory } from '@/lib/types'
import { cn } from '@/lib/utils'

type Filter = 'all' | ProjectCategory

const filters: { id: Filter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'game', label: 'Games' },
  { id: 'web', label: 'Web' },
  { id: 'mobile', label: 'Mobile' },
]

export function FeaturedProjectsSection() {
  const [filter, setFilter] = useState<Filter>('all')
  const visible = filter === 'all' ? projects : projects.filter((p) => p.category === filter)

  return (
    <section id="projects" className={sectionClass}>
      <Container>
        <SectionHeader
          eyebrow="Projects"
          title="Things I’ve built"
          description="Games, web platforms and mobile apps, from studio releases to my final year project."
          className="mb-8 md:mb-8"
        />

        <div>
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects">
            {filters.map((f) => {
              const count = f.id === 'all' ? projects.length : projects.filter((p) => p.category === f.id).length
              return (
                <button
                  key={f.id}
                  role="tab"
                  aria-selected={filter === f.id}
                  onClick={() => setFilter(f.id)}
                  className={cn(
                    'rounded-full border px-4 py-1.5 text-sm font-medium transition-colors',
                    filter === f.id
                      ? 'border-white bg-white text-black'
                      : 'border-white/15 text-gray-300 hover:border-white/40 hover:text-white'
                  )}
                >
                  {f.label} <span className="text-gray-500">{count}</span>
                </button>
              )
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </AnimatePresence>
        </div>

        <div className="mt-10 text-center">
          <a
            href={profileData.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white transition hover:border-white/40 hover:bg-white/10"
          >
            <GithubIcon className="h-4 w-4" />
            More on GitHub
          </a>
        </div>
      </Container>
    </section>
  )
}
