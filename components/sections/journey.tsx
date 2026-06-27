'use client'

import { Container } from '@/components/common/container'
import { FadeIn, StaggerContainer, StaggerItem } from '@/components/motion'
import { journeyMilestones } from '@/lib/data/journey'
import { motion } from 'framer-motion'

export function JourneySection() {
  return (
    <section id="journey" className="relative py-24 md:py-40 overflow-hidden">
      <Container>
        {/* Section Header */}
        <FadeIn direction="up">
          <div className="space-y-4 mb-16">
            <p className="text-sm font-semibold text-blue-400 uppercase tracking-wider">Journey</p>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">Engineering Timeline</h2>
            <p className="text-lg text-gray-400 mt-4">My path from learning to building real products</p>
          </div>
        </FadeIn>

        {/* Timeline */}
        <div className="relative mt-20">
          {/* Vertical Line */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-blue-500/50 via-blue-500/20 to-transparent transform -translate-x-1/2" />

          <StaggerContainer staggerDelay={0.15}>
            {journeyMilestones.map((milestone, index) => (
              <StaggerItem key={milestone.id}>
                <motion.div
                  className={`relative mb-12 md:mb-20 ${
                    index % 2 === 0 ? 'md:ml-0 md:mr-auto md:pr-1/2' : 'md:ml-auto md:pl-1/2'
                  }`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  viewport={{ once: true, margin: '-100px' }}
                >
                  {/* Timeline Dot */}
                  <div className="hidden md:block absolute left-1/2 top-8 w-5 h-5 rounded-full bg-blue-500 border-4 border-black transform -translate-x-1/2 ring-2 ring-blue-500/50" />

                  {/* Card */}
                  <div className={`md:w-1/2 ${index % 2 === 0 ? 'md:mr-auto' : 'md:ml-auto'}`}>
                    <motion.div
                      whileHover={{ scale: 1.02, y: -4 }}
                      className="group glass rounded-2xl p-8 border border-white/10 hover:border-blue-500/40 transition-all duration-300"
                    >
                      <div className="flex items-start gap-4">
                        <div className="text-4xl flex-shrink-0">{milestone.icon}</div>
                        <div className="flex-1 space-y-3">
                          <div className="flex items-baseline gap-3 flex-wrap">
                            <p className="text-sm font-semibold text-blue-400">{milestone.year}</p>
                            <h3 className="text-xl font-bold text-white group-hover:text-blue-300 transition-colors">
                              {milestone.title}
                            </h3>
                          </div>
                          <p className="text-gray-400 leading-relaxed">
                            {milestone.description}
                          </p>
                          <div className="flex flex-wrap gap-2 pt-2">
                            {milestone.tags.map((tag) => (
                              <span
                                key={tag}
                                className="text-xs px-2.5 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-300"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  </div>

                  {/* Mobile Timeline Indicator */}
                  <div className="md:hidden absolute -left-6 top-8 w-4 h-4 rounded-full bg-blue-500 border-4 border-black" />
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </Container>
    </section>
  )
}
