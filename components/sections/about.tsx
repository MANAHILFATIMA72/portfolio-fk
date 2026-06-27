'use client'

import { Container } from '@/components/common/container'
import { FadeIn, StaggerContainer, StaggerItem } from '@/components/motion'
import { aboutData } from '@/lib/data/about'
import { motion } from 'framer-motion'

export function AboutSection() {
  return (
    <section id="about" className="relative py-24 md:py-40 overflow-hidden">
      <Container>
        {/* Section Header */}
        <FadeIn direction="up">
          <div className="space-y-4 mb-16">
            <p className="text-sm font-semibold text-blue-400 uppercase tracking-wider">About</p>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">Who I Am</h2>
          </div>
        </FadeIn>

        {/* Introduction */}
        <FadeIn direction="up" delay={0.1}>
          <p className="text-lg md:text-xl text-gray-300 leading-relaxed max-w-3xl">
            {aboutData.intro}
          </p>
        </FadeIn>

        {/* Summary */}
        <FadeIn direction="up" delay={0.2}>
          <p className="text-lg text-gray-400 leading-relaxed max-w-3xl mt-6">
            {aboutData.summary}
          </p>
        </FadeIn>

        {/* Quick Facts Grid */}
        <div className="mt-16">
          <p className="text-sm font-semibold text-blue-400 uppercase tracking-wider mb-8">Quick Facts</p>
          <StaggerContainer staggerDelay={0.08}>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {aboutData.quickFacts.map((fact) => (
                <StaggerItem key={fact.label}>
                  <motion.div
                    whileHover={{ scale: 1.05, y: -4 }}
                    className="group glass rounded-xl p-5 border border-white/10 hover:border-blue-500/40 transition-all duration-300 text-center"
                  >
                    <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-2">
                      {fact.label}
                    </p>
                    <p className="text-sm md:text-base font-semibold text-white group-hover:text-blue-300 transition-colors">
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
