import { Container } from '@/components/common/container'
import { SectionHeader } from '@/components/common/section-header'
import { FadeIn, StaggerContainer, StaggerItem } from '@/components/motion'
import { skillsData } from '@/lib/data/profile'

export function SkillsSection() {
  return (
    <section id="skills" className="relative py-24 md:py-32">
      <Container>
        <FadeIn>
          <SectionHeader
            subtitle="Expertise"
            title="Skills & Tools"
            description="Technologies and tools I use to build amazing products"
          />
        </FadeIn>

        <StaggerContainer className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillsData.map((skill) => (
            <StaggerItem key={skill.category}>
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">{skill.category}</h3>
                <div className="flex flex-wrap gap-3">
                  {skill.items.map((item) => (
                    <span
                      key={item}
                      className="px-4 py-2 rounded-lg glass hover:border-white/30 transition-all duration-300 text-sm font-medium"
                    >
                      {item}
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
