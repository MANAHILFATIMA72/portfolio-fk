'use client'

import { Container } from '@/components/common/container'
import { SectionHeader } from '@/components/common/section-header'
import { FadeIn, StaggerContainer, StaggerItem } from '@/components/motion'
import { motion } from 'framer-motion'

export function AchievementsSection() {
  const achievements = [
    {
      id: 1,
      title: 'Award Title',
      organization: 'Organization Name',
      date: '2024',
      description: 'Achievement description and impact',
      icon: '🏆',
    },
    {
      id: 2,
      title: 'Award Title',
      organization: 'Organization Name',
      date: '2023',
      description: 'Achievement description and impact',
      icon: '⭐',
    },
    {
      id: 3,
      title: 'Award Title',
      organization: 'Organization Name',
      date: '2023',
      description: 'Achievement description and impact',
      icon: '🎯',
    },
    {
      id: 4,
      title: 'Award Title',
      organization: 'Organization Name',
      date: '2022',
      description: 'Achievement description and impact',
      icon: '🚀',
    },
  ]

  return (
    <section id="achievements" className="relative py-24 md:py-40 overflow-hidden">
      <Container>
        <FadeIn direction="up">
          <SectionHeader 
            title="Achievements" 
            subtitle="Recognition and milestones"
          />
        </FadeIn>

        <StaggerContainer staggerDelay={0.1} className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-6">
          {achievements.map((achievement) => (
            <StaggerItem key={achievement.id}>
              <motion.div
                whileHover={{ scale: 1.03, y: -5 }}
                transition={{ duration: 0.3 }}
                className="group glass rounded-2xl p-8 border border-white/10 hover:border-blue-500/30 transition-all duration-300 cursor-pointer"
              >
                <div className="flex items-start gap-4">
                  {/* Icon */}
                  <motion.div
                    whileHover={{ scale: 1.2, rotate: 10 }}
                    className="text-4xl flex-shrink-0 mt-1"
                  >
                    {achievement.icon}
                  </motion.div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <h3 className="text-lg font-bold text-white group-hover:text-blue-400 transition-colors">
                        {achievement.title}
                      </h3>
                      <span className="text-sm text-gray-400 whitespace-nowrap flex-shrink-0">
                        {achievement.date}
                      </span>
                    </div>

                    <p className="text-sm text-blue-400 font-semibold mb-3">
                      {achievement.organization}
                    </p>

                    <p className="text-gray-300 text-sm leading-relaxed">
                      {achievement.description}
                    </p>
                  </div>
                </div>

                {/* Hover gradient */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-500/0 via-blue-500/0 to-blue-500/0 group-hover:from-blue-500/5 group-hover:via-blue-500/2 group-hover:to-transparent transition-all duration-700 pointer-events-none" />
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </Container>
    </section>
  )
}
