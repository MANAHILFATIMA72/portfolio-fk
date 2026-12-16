'use client'

import { Container } from '@/components/common/container'
import { SectionHeader, sectionClass } from '@/components/common/section-header'
import { StaggerContainer, StaggerItem } from '@/components/motion'
import { achievements } from '@/lib/data/achievements'

export function AchievementsSection() {
  return (
    <section id="achievements" className={sectionClass}>
      <Container>
        <SectionHeader eyebrow="Achievements" title="Recognition & activities" />

        <StaggerContainer staggerDelay={0.05} className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {achievements.map((a) => (
            <StaggerItem key={a.id} className="h-full">
              <div className="card card-hover flex h-full gap-4 p-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-50 to-violet-100 text-2xl" aria-hidden="true">
                  {a.icon}
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                    <h3 className="font-semibold text-slate-900">{a.title}</h3>
                    <span className="text-xs font-medium text-slate-400">{a.date}</span>
                  </div>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">{a.description}</p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </Container>
    </section>
  )
}
