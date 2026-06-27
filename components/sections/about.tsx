'use client'

import { Container } from '@/components/common/container'
import { FadeIn, StaggerContainer, StaggerItem } from '@/components/motion'
import { aboutData } from '@/lib/data/about'
import { motion } from 'framer-motion'

export function AboutSection() {
  return (
    <section id="about" className="relative py-32 md:py-48 overflow-hidden">
      <Container>
        {/* Section Header */}
        <FadeIn direction="up">
          <div className="space-y-6 mb-24">
            <div className="flex items-center gap-3">
              <div className="w-2 h-8 rounded-full bg-gradient-to-b from-blue-500 to-cyan-500" />
              <p className="text-xs font-bold text-blue-400 uppercase tracking-widest">About</p>
            </div>
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-tight">Who I Am</h2>
          </div>
        </FadeIn>

        {/* Introduction */}
        <FadeIn direction="up" delay={0.1}>
          <p className="text-xl md:text-2xl text-gray-200 leading-relaxed max-w-4xl font-light">
            {aboutData.intro}
          </p>
        </FadeIn>

        {/* Summary */}
        <FadeIn direction="up" delay={0.2}>
          <p className="text-lg text-gray-400 leading-relaxed max-w-4xl mt-8">
            {aboutData.summary}
          </p>
        </FadeIn>

        {/* Quick Facts Grid */}
        <div className="mt-24">
          <div className="flex items-center gap-3 mb-12">
            <div className="w-1.5 h-6 rounded-full bg-gradient-to-b from-cyan-500 to-transparent" />
            <p className="text-xs font-bold text-cyan-400 uppercase tracking-widest">Quick Facts</p>
          </div>
          <StaggerContainer staggerDelay={0.08}>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {aboutData.quickFacts.map((fact) => (
                <StaggerItem key={fact.label}>
                  <motion.div
                    whileHover={{ scale: 1.08, y: -6, boxShadow: '0 12px 32px rgba(59, 130, 246, 0.2)' }}
                    transition={{ duration: 0.3 }}
                    className="group glass rounded-lg p-6 border border-white/12 hover:border-blue-500/50 text-center transition-all duration-300 card-shadow"
                  >
                    <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-3">
                      {fact.label}
                    </p>
                    <p className="text-lg md:text-xl font-bold text-white group-hover:text-blue-300 transition-colors">
                      {fact.value}
                    </p>
                  </motion.div>
                </StaggerItem>
              ))}
            </div>
          </StaggerContainer>
        </div>
      </Container>
    </section>
  )
}
