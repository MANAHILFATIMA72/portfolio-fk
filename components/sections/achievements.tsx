'use client'

import { Container } from '@/components/common/container'
import { FadeIn, StaggerContainer, StaggerItem } from '@/components/motion'
import { achievements } from '@/lib/data/achievements'
import { motion } from 'framer-motion'

export function AchievementsSection() {
  const categoryColors = {
    academic: { bg: 'from-blue-500/10', border: 'border-blue-500/30' },
    hackathon: { bg: 'from-purple-500/10', border: 'border-purple-500/30' },
    certification: { bg: 'from-cyan-500/10', border: 'border-cyan-500/30' },
    competition: { bg: 'from-green-500/10', border: 'border-green-500/30' },
  }

  return (
    <section id="achievements" className="relative py-12 md:py-16 overflow-hidden">
      <Container>
        {/* Section Header */}
        <FadeIn direction="up">
          <div className="space-y-3 mb-12">
            <div className="flex items-center gap-3">
              <div className="w-2 h-8 rounded-full bg-gradient-to-b from-cyan-500 to-purple-500" />
              <p className="text-xs font-bold text-cyan-400 uppercase tracking-widest">Achievements</p>
            </div>
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-tight">Recognition & Awards</h2>
            <p className="text-lg md:text-xl text-gray-400 mt-3">Accomplishments throughout my journey</p>
          </div>
        </FadeIn>

        {/* Achievements Grid */}
        <StaggerContainer staggerDelay={0.1} className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          {achievements.map((achievement) => {
            const colors = categoryColors[achievement.category]
            return (
              <StaggerItem key={achievement.id}>
                <motion.div
                  whileHover={{ scale: 1.06, y: -8, boxShadow: '0 20px 48px rgba(59, 130, 246, 0.25)' }}
                  transition={{ duration: 0.3, type: 'spring', stiffness: 300 }}
                  className="group relative glass rounded-2xl p-8 border border-white/12 hover:border-blue-500/50 transition-all duration-300 overflow-hidden card-shadow"
                >
                  {/* Category Badge */}
                  <motion.div 
                    whileHover={{ backgroundColor: 'rgba(59, 130, 246, 0.15)' }}
                    className="absolute top-0 right-0 px-4 py-1.5 bg-gradient-to-r from-blue-500/10 to-transparent border-l border-b border-blue-500/30 rounded-bl-lg transition-all duration-300"
                  >
                    <span className="text-xs font-bold text-blue-400 uppercase tracking-widest">
                      {achievement.category}
                    </span>
                  </motion.div>

                  <div className="flex items-start gap-4 pr-20">
                    {/* Icon */}
                    <motion.div
                      whileHover={{ scale: 1.2, rotate: 5 }}
                      className="text-4xl flex-shrink-0 mt-1"
                    >
                      {achievement.icon}
                    </motion.div>

                    {/* Content */}
                    <div className="flex-1 min-w-0 space-y-2">
                      <h3 className="text-lg font-bold text-white group-hover:text-blue-300 transition-colors">
                        {achievement.title}
                      </h3>

                      <p className="text-sm text-gray-400">{achievement.date}</p>

                      <p className="text-gray-300 text-sm leading-relaxed">
                        {achievement.description}
                      </p>

                      {achievement.details && (
                        <div className="flex flex-wrap gap-1.5 pt-2">
                          {achievement.details.map((detail) => (
                            <span
                              key={detail}
                              className="text-xs px-2 py-1 rounded-full bg-white/5 border border-white/10 text-gray-300"
                            >
                              {detail}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Hover gradient overlay */}
                  <div className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${colors.bg} to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none`} />
                </motion.div>
              </StaggerItem>
            )
          })}
        </StaggerContainer>
      </Container>
    </section>
  )
}
