'use client'

import { Container } from '@/components/common/container'
import { SectionHeader } from '@/components/common/section-header'
import { FadeIn, StaggerContainer, StaggerItem } from '@/components/motion'
import { motion } from 'framer-motion'

export function AboutSection() {
  const highlights = [
    {
      icon: '🎨',
      title: 'Design First',
      description: 'Every pixel is intentional. I believe in designing with accessibility and performance in mind.',
    },
    {
      icon: '⚙️',
      title: 'Engineering Excellence',
      description: 'Code should be clean, maintainable, and performant. I write TypeScript and follow best practices.',
    },
    {
      icon: '🚀',
      title: 'Product Focused',
      description: 'I understand the full product lifecycle and how design and engineering impact user experience.',
    },
    {
      icon: '🤝',
      title: 'Collaboration',
      description: 'I work seamlessly with teams, mentoring junior developers and collaborating with designers.',
    },
  ]

  return (
    <section id="about" className="relative py-24 md:py-40 overflow-hidden">
      <Container>
        <FadeIn direction="up">
          <SectionHeader 
            title="About Me" 
            subtitle="Senior Product Designer & Frontend Engineer"
          />
        </FadeIn>

        {/* Main Content Grid */}
        <div className="mt-20 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Story */}
          <FadeIn direction="left" delay={0.1}>
            <div className="space-y-8">
              <div className="space-y-4">
                <p className="text-xl text-gray-300 leading-relaxed">
                  I&apos;m a senior product designer and frontend engineer with 8+ years of experience building digital products. My passion lies at the intersection of beautiful design and robust engineering.
                </p>
                <p className="text-xl text-gray-300 leading-relaxed">
                  I&apos;ve worked with leading companies including Vercel, Linear, and Stripe, where I&apos;ve led design initiatives and built scalable systems.
                </p>
              </div>

              <div className="space-y-3">
                <p className="text-sm font-semibold text-blue-400 uppercase tracking-wider">
                  Key Strengths
                </p>
                <ul className="space-y-2">
                  {['Full-stack product design', 'React & TypeScript expertise', 'Design Systems', 'User Experience Design'].map((item) => (
                    <motion.li
                      key={item}
                      whileHover={{ x: 4 }}
                      className="flex items-center gap-3 text-gray-300"
                    >
                      <span className="w-2 h-2 rounded-full bg-blue-400" />
                      {item}
                    </motion.li>
                  ))}
                </ul>
              </div>
            </div>
          </FadeIn>

          {/* Right: Highlights Grid */}
          <StaggerContainer staggerDelay={0.1}>
            {highlights.map((highlight) => (
              <StaggerItem key={highlight.title}>
                <motion.div
                  whileHover={{ scale: 1.02, y: -4 }}
                  transition={{ duration: 0.3 }}
                  className="group glass rounded-2xl p-8 border border-white/10 hover:border-blue-500/30 transition-all duration-300 cursor-default"
                >
                  <div className="space-y-3">
                    <motion.div
                      whileHover={{ scale: 1.2, rotate: 5 }}
                      className="text-4xl w-fit"
                    >
                      {highlight.icon}
                    </motion.div>
                    <h3 className="text-lg font-semibold text-white group-hover:text-blue-400 transition-colors">
                      {highlight.title}
                    </h3>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      {highlight.description}
                    </p>
                  </div>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </Container>
    </section>
  )
}
