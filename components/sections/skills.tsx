'use client'

import { Container } from '@/components/common/container'
import { SectionHeader, sectionClass } from '@/components/common/section-header'
import { StaggerContainer, StaggerItem } from '@/components/motion'
import { skillsCategories } from '@/lib/data/skills'

const icons = ['🎮', '🎨', '⚙️', '📱', '🗄️', '💻', '🛠️', '🤖']

export function SkillsSection() {
  return (
    <section id="skills" className={sectionClass}>
      <Container>
        <SectionHeader eyebrow="Skills" title="Technologies & tools" description="What I use to build games, web apps and mobile apps." />

        <StaggerContainer staggerDelay={0.05} className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {skillsCategories.map((cat, i) => (
            <StaggerItem key={cat.category} className="h-full">
              <div className="card card-hover h-full p-5">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-50 text-lg" aria-hidden="true">
                    {icons[i % icons.length]}
                  </span>
                  <h3 className="text-sm font-bold text-slate-900">{cat.category}</h3>
                </div>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {cat.skills.map((skill) => (
                    <span key={skill} className="chip-muted">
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
