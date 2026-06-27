import { Container } from '@/components/common/container'
import { SectionHeader } from '@/components/common/section-header'
import { FadeIn, StaggerContainer, StaggerItem } from '@/components/motion'
import { experienceData } from '@/lib/data/profile'

export function ExperienceSection() {
  return (
    <section id="experience" className="relative py-24 md:py-32">
      <Container>
        <FadeIn>
          <SectionHeader
            subtitle="Work History"
            title="Experience"
            description="My professional journey and the companies I&apos;ve worked with"
          />
        </FadeIn>

        <StaggerContainer className="mt-16 space-y-8">
          {experienceData.map((entry) => (
            <StaggerItem key={entry.id}>
              <div className="glass rounded-xl p-8 hover:border-white/20 transition-all duration-300">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-semibold">{entry.role}</h3>
                    <p className="text-blue-400 font-medium">{entry.company}</p>
                  </div>
                  <div className="text-gray-400 text-sm mt-2 md:mt-0">
                    {entry.startDate} — {entry.current ? 'Present' : entry.endDate}
                  </div>
                </div>

                <p className="text-gray-300 mb-4">{entry.description}</p>

                <div className="flex flex-wrap gap-2">
                  {entry.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-3 py-1 rounded-full bg-white/10 text-gray-300"
                    >
                      {tag}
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
