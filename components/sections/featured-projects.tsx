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
          className="mb-6"
        />

        <div className="inline-flex flex-wrap gap-1 rounded-xl border border-slate-200 bg-white p-1 shadow-sm" role="tablist" aria-label="Filter projects">
          {filters.map((f) => {
            const count = f.id === 'all' ? projects.length : projects.filter((p) => p.category === f.id).length
            const active = filter === f.id
            return (
              <button
                key={f.id}
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(f.id)}
                className={cn(
                  'rounded-lg px-3 py-1.5 text-[13px] font-semibold transition-colors sm:px-4 sm:text-sm',
                  active ? 'bg-indigo-600 text-white shadow' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                )}
              >
                {f.label} <span className={active ? 'text-indigo-200' : 'text-slate-400'}>{count}</span>
              </button>
            )
          })}
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </AnimatePresence>
        </div>

        <div className="mt-8 text-center">
          <a href={profileData.github} target="_blank" rel="noopener noreferrer" className="btn-outline">
            <GithubIcon className="h-4 w-4" />
            More on GitHub
          </a>
        </div>
      </Container>
    </section>
  )
}
