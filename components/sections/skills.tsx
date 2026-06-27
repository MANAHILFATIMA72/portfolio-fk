'use client'

import { Container } from '@/components/common/container'
import { SectionHeader } from '@/components/common/section-header'
import { FadeIn, StaggerContainer, StaggerItem } from '@/components/motion'
import { skillsData } from '@/lib/data/profile'
import { motion } from 'framer-motion'

export function SkillsSection() {
  return (
    <section id="skills" className="relative py-24 md:py-40 overflow-hidden">
      <Container>
        <FadeIn direction="up">
          <SectionHeader 
            title="Technical Skills" 
            subtitle="Technologies and tools I use"
          />
        </FadeIn>

        <StaggerContainer staggerDelay={0.12} className="mt-20 space-y-12">
          {skillsData.map((skillGroup, index) => (
            <StaggerItem key={skillGroup.category}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true, margin: '-100px' }}
                className="space-y-6"
              >
                {/* Category Header */}
                <div className="flex items-center gap-3">
                  <div className="flex-1 h-px bg-gradient-to-r from-blue-500/40 to-transparent" />
                  <h3 className="text-2xl font-bold text-white px-4 py-2 rounded-lg bg-white/5">
                    {skillGroup.category}
                  </h3>
                  <div className="flex-1 h-px bg-gradient-to-l from-blue-500/40 to-transparent" />
                </div>

                {/* Skills Grid */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {skillGroup.items.map((skill, skillIndex) => (
                    <motion.div
                      key={skill}
                      whileHover={{ scale: 1.08, y: -5 }}
                      whileTap={{ scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                      custom={skillIndex}
                      className="group"
                    >
                      <div className="glass rounded-xl px-4 py-3 text-center border border-white/10 hover:border-blue-500/40 transition-all duration-300 cursor-default">
                        <p className="text-sm font-semibold text-white group-hover:text-blue-400 transition-colors">
                          {skill}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Divider between groups */}
                {index < skillsData.length - 1 && (
                  <div className="my-8 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
                )}
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Skills Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true, margin: '-100px' }}
          className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {[
            { icon: '💻', label: 'Frontend', value: '8+ years' },
            { icon: '🎨', label: 'Design', value: '8+ years' },
            { icon: '⚡', label: 'Performance', value: 'Specialist' },
          ].map((stat) => (
            <motion.div
              key={stat.label}
              whileHover={{ scale: 1.05, y: -4 }}
              className="glass rounded-2xl p-6 border border-white/10 hover:border-blue-500/30 transition-all text-center"
            >
              <div className="text-3xl mb-3">{stat.icon}</div>
              <p className="text-gray-300 text-sm mb-1">{stat.label}</p>
              <p className="text-lg font-bold text-blue-400">{stat.value}</p>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  )
}
