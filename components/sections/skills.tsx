'use client'

import { Container } from '@/components/common/container'
import { FadeIn, StaggerContainer, StaggerItem } from '@/components/motion'
import { skillsCategories } from '@/lib/data/skills'
import { motion } from 'framer-motion'

export function SkillsSection() {
  return (
    <section id="skills" className="relative py-32 md:py-48 overflow-hidden">
      <Container>
        {/* Section Header */}
        <FadeIn direction="up">
          <div className="space-y-6 mb-24">
            <div className="flex items-center gap-3">
              <div className="w-2 h-8 rounded-full bg-gradient-to-b from-purple-500 to-blue-500" />
              <p className="text-xs font-bold text-purple-400 uppercase tracking-widest">Skills</p>
            </div>
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-tight">Technologies & Tools</h2>
            <p className="text-lg md:text-xl text-gray-400 mt-6">The tech stack I work with every day</p>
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
                className="mb-16"
              >
                {/* Category Title */}
                <h3 className="text-lg md:text-xl font-bold text-white mb-8 flex items-center gap-4">
                  <span className="w-1.5 h-7 rounded-full bg-gradient-to-b from-purple-500 to-blue-500" />
                  {category.category}
                </h3>

                {/* Skills Grid */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {category.skills.map((skill) => (
                    <motion.div
                      key={skill}
                      whileHover={{ scale: 1.1, y: -4 }}
                      whileTap={{ scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                      className="group"
                    >
                      <div className="glass rounded-lg px-4 py-3 text-center border border-white/12 hover:border-blue-500/50 transition-all duration-300 cursor-default card-shadow group-hover:card-shadow-lg">
                        <p className="text-sm font-semibold text-white group-hover:text-blue-300 transition-colors truncate">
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
