'use client'

import { Container } from '@/components/common/container'
import { SectionHeader } from '@/components/common/section-header'
import { FadeIn, StaggerContainer, StaggerItem } from '@/components/motion'
import { experienceData } from '@/lib/data/profile'
import { motion } from 'framer-motion'

export function ExperienceSection() {
  return (
    <section id="experience" className="relative py-24 md:py-40 overflow-hidden">
      <Container>
        <FadeIn direction="up">
          <SectionHeader 
            title="Experience & Education" 
            subtitle="Timeline of professional growth"
          />
        </FadeIn>

        <div className="mt-20">
          {/* Timeline visualization */}
          <div className="relative">
            {/* Vertical line on larger screens */}
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-blue-500/20 via-blue-500/10 to-transparent transform -translate-x-1/2" />

            <StaggerContainer staggerDelay={0.15}>
              {experienceData.map((entry, index) => (
                <StaggerItem key={entry.id}>
                  <motion.div
                    className={`relative mb-12 md:mb-16 ${
                      index % 2 === 0 ? 'md:ml-0 md:pr-1/2' : 'md:ml-1/2 md:pl-1/2'
                    }`}
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.3 }}
                  >
                    {/* Timeline dot */}
                    <div className="hidden md:block absolute left-1/2 top-8 w-4 h-4 rounded-full bg-blue-500 border-4 border-black transform -translate-x-1/2 transition-transform hover:scale-125" />

                    {/* Card */}
                    <div className={`md:w-1/2 ${index % 2 === 0 ? 'md:mr-auto' : 'md:ml-auto'}`}>
                      <div className="glass rounded-2xl p-8 border border-white/10 hover:border-blue-500/30 transition-all duration-300 group">
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex-1">
                            <h3 className="text-2xl font-bold text-white group-hover:text-blue-400 transition-colors">
                              {entry.role}
                            </h3>
                            <p className="text-blue-400 font-semibold mt-1">{entry.company}</p>
                          </div>
                          <div className="text-sm text-gray-400 whitespace-nowrap ml-4">
                            {entry.startDate} — {entry.current ? 'Present' : entry.endDate}
                          </div>
                        </div>

                        <p className="text-gray-300 leading-relaxed mb-6">
                          {entry.description}
                        </p>

                        {/* Skills/Tags */}
                        <div className="flex flex-wrap gap-2">
                          {entry.tags.map((tag) => (
                            <motion.span
                              key={tag}
                              whileHover={{ scale: 1.05 }}
                              className="text-xs px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-300 font-medium hover:bg-blue-500/20 transition-colors cursor-default"
                            >
                              {tag}
                            </motion.span>
                          ))}
                        </div>

                        {/* Current indicator */}
                        {entry.current && (
                          <div className="mt-4 flex items-center gap-2 text-xs text-green-400">
                            <span className="relative flex h-1.5 w-1.5">
                              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400" />
                              <span className="relative inline-flex h-full w-full rounded-full bg-green-400/50" />
                            </span>
                            Currently working here
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Mobile timeline indicator */}
                    <div className="md:hidden absolute -left-8 top-8 w-4 h-4 rounded-full bg-blue-500 border-4 border-black" />
                  </motion.div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </div>
      </Container>
    </section>
  )
}
