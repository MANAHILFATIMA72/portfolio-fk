'use client'

import { Container } from '@/components/common/container'
import { SectionHeader, sectionClass } from '@/components/common/section-header'
import { StaggerContainer, StaggerItem } from '@/components/motion'
import { skillsCategories } from '@/lib/data/skills'

export function SkillsSection() {
  return (
    <section id="skills" className={sectionClass}>
      <Container>
        <SectionHeader eyebrow="Skills" title="Technologies & tools" description="What I use to build games, web apps and mobile apps." />

        <StaggerContainer staggerDelay={0.06} className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {skillsCategories.map((cat) => (
            <StaggerItem key={cat.category} className="h-full">
              <div className="h-full rounded-xl border border-white/10 bg-white/[0.03] p-5 transition-colors hover:border-blue-500/40">
                <h3 className="text-sm font-semibold text-white">{cat.category}</h3>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {cat.skills.map((skill) => (
                    <span key={skill} className="rounded-md bg-white/5 px-2 py-1 text-xs text-gray-300">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </Container>
    </section>
  )
}
