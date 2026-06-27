'use client'

import { Container } from '@/components/common/container'
import { SectionHeader } from '@/components/common/section-header'
import { FadeIn, StaggerContainer, StaggerItem, ScaleIn } from '@/components/motion'
import { motion } from 'framer-motion'

export function GitHubStatsSection() {
  const stats = [
    {
      id: 1,
      label: 'Public Repositories',
      value: '24',
      icon: '📚',
      trend: '+3 this year',
    },
    {
      id: 2,
      label: 'Total Contributions',
      value: '1.2K',
      icon: '💪',
      trend: '+15% growth',
    },
    {
      id: 3,
      label: 'Stars Received',
      value: '842',
      icon: '⭐',
      trend: '+125 this month',
    },
    {
      id: 4,
      label: 'Followers',
      value: '342',
      icon: '👥',
      trend: '+42 this month',
    },
  ]

  return (
    <section id="github-stats" className="relative py-24 md:py-40 overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" />
      </div>

      <Container>
        <FadeIn direction="up">
          <SectionHeader 
            title="GitHub Statistics" 
            subtitle="Open source contributions and community impact"
          />
        </FadeIn>

        <StaggerContainer staggerDelay={0.12} className="mt-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat) => (
            <StaggerItem key={stat.id}>
              <motion.div
                whileHover={{ scale: 1.05, y: -8 }}
                transition={{ duration: 0.3 }}
                className="group relative"
              >
                {/* Card */}
                <div className="relative glass rounded-2xl p-8 border border-white/10 hover:border-blue-500/40 transition-all duration-300 h-full overflow-hidden">
                  {/* Background gradient on hover */}
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  {/* Content */}
                  <div className="relative z-10 flex flex-col justify-between h-full">
                    {/* Icon */}
                    <motion.div
                      className="text-5xl mb-4"
                      whileHover={{ rotate: 10, scale: 1.1 }}
                    >
                      {stat.icon}
                    </motion.div>

                    {/* Value */}
                    <div className="space-y-2 flex-1">
                      <motion.div
                        initial={{ scale: 0.8, opacity: 0 }}
                        whileInView={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.5 }}
                        className="text-4xl md:text-5xl font-bold text-white"
                      >
                        {stat.value}
                      </motion.div>
                      <p className="text-sm text-gray-300 font-medium">{stat.label}</p>
                    </div>

                    {/* Trend */}
                    <div className="flex items-center gap-2 pt-4 text-xs text-green-400 font-semibold">
                      <span className="relative flex h-1.5 w-1.5">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400" />
                        <span className="relative inline-flex h-full w-full rounded-full bg-green-400/50" />
                      </span>
                      {stat.trend}
                    </div>
                  </div>
                </div>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Call to action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true, margin: '-100px' }}
          className="mt-20 text-center"
        >
          <motion.a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl border border-white/20 text-white font-semibold hover:bg-white/10 transition-colors"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v 3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
            </svg>
            Visit GitHub Profile
          </motion.a>
        </motion.div>
      </Container>
    </section>
  )
}
