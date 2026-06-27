import { Container } from '@/components/common/container'
import { SectionHeader } from '@/components/common/section-header'
import { FadeIn } from '@/components/motion'

export function AboutSection() {
  return (
    <section id="about" className="relative py-24 md:py-32">
      <Container>
        <FadeIn>
          <SectionHeader
            subtitle="About Me"
            title="Who Am I?"
            description="Learn more about my background, skills, and approach to design and development"
          />
        </FadeIn>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-12">
          <FadeIn delay={0.1} direction="left">
            <div className="space-y-6">
              <p className="text-lg text-gray-300 leading-relaxed">
                I&apos;m a senior product designer and frontend engineer with 8+ years of experience building digital products. My passion lies at the intersection of beautiful design and robust engineering.
              </p>
              <p className="text-lg text-gray-300 leading-relaxed">
                I&apos;ve worked with leading companies including Vercel, Linear, and Stripe, where I&apos;ve led design initiatives and built scalable systems.
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={0.2} direction="right">
            <div className="space-y-6">
              <div className="glass p-6 rounded-xl">
                <h3 className="font-semibold mb-2">Design First</h3>
                <p className="text-gray-400 text-sm">
                  Every pixel is intentional. I believe in designing with accessibility and performance in mind.
                </p>
              </div>
              <div className="glass p-6 rounded-xl">
                <h3 className="font-semibold mb-2">Engineering Excellence</h3>
                <p className="text-gray-400 text-sm">
                  Code should be clean, maintainable, and performant. I write TypeScript and follow best practices.
                </p>
              </div>
            </div>
          </FadeIn>
        </div>
      </Container>
    </section>
  )
}
