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

        <div className="space-y-6">
          {experienceData.map((job) => (
            <FadeIn key={job.id}>
              <article className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 md:p-8">
                <div className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between">
                  <div>
                    <h3 className="text-xl font-semibold text-white">{job.role}</h3>
                    <p className="mt-1 text-gray-300">
                      {job.company}
                      {job.product && <span className="text-gray-500"> · {job.product}</span>}
                    </p>
                  </div>
                  <p className="shrink-0 text-sm text-gray-400 md:text-right">
                    {job.period}
                    <br className="hidden md:block" />
                    <span className="md:hidden"> · </span>
                    {job.location}
                  </p>
                </div>

                <p className="mt-4 text-gray-400">{job.summary}</p>

                <ul className="mt-4 space-y-2.5">
                  {job.highlights.map((h) => (
                    <li key={h} className="flex gap-3 text-sm leading-relaxed text-gray-300 md:text-base">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400" />
                      {h}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-col gap-4 border-t border-white/10 pt-5 md:flex-row md:items-center md:justify-between">
                  <div className="flex flex-wrap gap-2">
                    {job.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-blue-500/25 bg-blue-500/10 px-2.5 py-1 text-xs font-medium text-blue-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  {job.link && (
                    <a
                      href={job.link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-blue-300 hover:text-blue-200"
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
