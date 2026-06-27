'use client'

import { Container } from '@/components/common/container'
import { FadeIn, StaggerContainer, StaggerItem } from '@/components/motion'
import { journeyMilestones } from '@/lib/data/journey'
import { motion } from 'framer-motion'

export function JourneySection() {
  return (
    <section id="journey" className="relative py-32 md:py-48 overflow-hidden">
      <Container>
        {/* Section Header */}
        <FadeIn direction="up">
          <div className="space-y-6 mb-24">
            <div className="flex items-center gap-3">
              <div className="w-2 h-8 rounded-full bg-gradient-to-b from-cyan-500 to-blue-500" />
              <p className="text-xs font-bold text-cyan-400 uppercase tracking-widest">Journey</p>
            </div>
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-tight">Engineering Timeline</h2>
            <p className="text-lg md:text-xl text-gray-400 mt-6">My path from learning to building real products</p>
          </div>
        </FadeIn>

        {/* Timeline */}
        <div className="relative mt-24">
          {/* Vertical Line */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500/60 via-blue-500/30 to-transparent transform -translate-x-1/2" />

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
                  <div className="hidden md:block absolute left-1/2 top-10 w-6 h-6 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 border-4 border-black transform -translate-x-1/2 ring-4 ring-blue-500/30 shadow-lg shadow-blue-500/40" />

                  {/* Card */}
                  <div className={`md:w-1/2 ${index % 2 === 0 ? 'md:mr-auto' : 'md:ml-auto'}`}>
                    <motion.div
                      whileHover={{ scale: 1.04, y: -6, boxShadow: '0 16px 40px rgba(59, 130, 246, 0.2)' }}
                      transition={{ duration: 0.3 }}
                      className="group glass rounded-2xl p-8 border border-white/12 hover:border-blue-500/50 transition-all duration-300 card-shadow"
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
