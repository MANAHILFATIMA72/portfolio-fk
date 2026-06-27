'use client'

import { Container } from '@/components/common/container'
import { FadeIn, StaggerContainer, StaggerItem } from '@/components/motion'
import { skillsCategories } from '@/lib/data/skills'
import { motion } from 'framer-motion'

export function SkillsSection() {
  return (
    <section id="skills" className="relative py-24 md:py-40 overflow-hidden">
      <Container>
        {/* Section Header */}
        <FadeIn direction="up">
          <div className="space-y-4 mb-16">
            <p className="text-sm font-semibold text-blue-400 uppercase tracking-wider">Skills</p>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">Technologies & Tools</h2>
            <p className="text-lg text-gray-400 mt-4">The tech stack I work with every day</p>
          </div>
        </FadeIn>

        {/* Skills Categories */}
        <StaggerContainer staggerDelay={0.1}>
          {skillsCategories.map((category, index) => (
            <StaggerItem key={category.category}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true, margin: '-100px' }}
                className="mb-14"
              >
                {/* Category Title */}
                <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-3">
                  <span className="w-1 h-6 bg-gradient-to-b from-blue-500 to-cyan-500 rounded-full" />
                  {category.category}
                </h3>

                {/* Skills Grid */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                  {category.skills.map((skill) => (
                    <motion.div
                      key={skill}
                      whileHover={{ scale: 1.08, y: -3 }}
                      whileTap={{ scale: 0.95 }}
                      className="group"
                    >
                      <div className="glass rounded-lg px-4 py-2.5 text-center border border-white/10 hover:border-blue-500/40 transition-all duration-300 cursor-default">
                        <p className="text-sm font-medium text-white group-hover:text-blue-300 transition-colors truncate">
                          {skill}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {index < skillsCategories.length - 1 && (
                  <div className="mt-10 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
                )}
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </Container>
    </section>
  )
}
