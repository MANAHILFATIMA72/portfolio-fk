import { Container } from '@/components/common/container'
import { SectionHeader } from '@/components/common/section-header'
import { FadeIn, StaggerContainer, StaggerItem } from '@/components/motion'

export function FeaturedProjectsSection() {
  return (
    <section id="projects" className="relative py-24 md:py-32">
      <Container>
        <FadeIn>
          <SectionHeader
            subtitle="Featured Work"
            title="Selected Projects"
            description="A collection of projects that showcase my skills in design and development"
          />
        </FadeIn>

        <StaggerContainer className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((item) => (
            <StaggerItem key={item}>
              <div className="group glass rounded-xl p-6 hover:border-white/20 transition-all duration-300 cursor-pointer hover:bg-white/10">
                <div className="aspect-video bg-white/5 rounded-lg mb-6 flex items-center justify-center">
                  <p className="text-gray-500">Project {item}</p>
                </div>
                <h3 className="font-semibold mb-2">Project Title</h3>
                <p className="text-gray-400 text-sm mb-4">
                  Project description goes here. Showcase the key features and technologies used.
                </p>
                <div className="flex gap-2 flex-wrap">
                  <span className="text-xs px-3 py-1 rounded-full bg-white/10 text-gray-300">
                    React
                  </span>
                  <span className="text-xs px-3 py-1 rounded-full bg-white/10 text-gray-300">
                    TypeScript
                  </span>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </Container>
    </section>
  )
}
