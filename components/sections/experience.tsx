'use client'

import { Container } from '@/components/common/container'
import { SectionHeader, sectionClass } from '@/components/common/section-header'
import { ArrowUpRightIcon } from '@/components/common/brand-icons'
import { FadeIn } from '@/components/motion'
import { experienceData } from '@/lib/data/profile'

export function ExperienceSection() {
  return (
    <section id="experience" className={sectionClass}>
      <Container>
        <SectionHeader eyebrow="Experience" title="Where I’ve worked" />

        <div className="space-y-5">
          {experienceData.map((job) => (
            <FadeIn key={job.id}>
              <article className="card relative overflow-hidden p-6 md:p-8">
                <div className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-indigo-500 to-violet-500" />
                <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 text-lg font-bold text-white">
                      S
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-slate-900">{job.role}</h3>
                      <p className="mt-0.5 text-slate-600">
                        {job.company}
                        {job.product && <span className="text-slate-400"> · {job.product}</span>}
                      </p>
                    </div>
                  </div>
                  <div className="flex shrink-0 flex-wrap gap-2 md:justify-end">
                    <span className="chip">{job.period}</span>
                    <span className="chip-muted rounded-full px-2.5 py-1">{job.location}</span>
                  </div>
                </div>

                <p className="mt-5 text-slate-600">{job.summary}</p>

                <ul className="mt-3 space-y-2">
                  {job.highlights.map((h) => (
                    <li key={h} className="flex gap-3 text-sm leading-relaxed text-slate-700 md:text-[15px]">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500" />
                      {h}
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-col gap-4 border-t border-slate-100 pt-5 md:flex-row md:items-center md:justify-between">
                  <div className="flex flex-wrap gap-2">
                    {job.tech.map((t) => (
                      <span key={t} className="chip">
                        {t}
                      </span>
                    ))}
                  </div>
                  {job.link && (
                    <a
                      href={job.link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-indigo-700 hover:text-indigo-900"
                    >
                      {job.link.label}
                      <ArrowUpRightIcon className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  )
}
