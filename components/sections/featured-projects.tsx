'use client'

import { Container } from '@/components/common/container'
import { SectionHeader } from '@/components/common/section-header'
import { FadeIn } from '@/components/motion'
import { featuredProjects } from '@/lib/data/projects'
import { ProjectCard } from '@/components/projects/project-card'
import { motion } from 'framer-motion'

export function FeaturedProjectsSection() {
  return (
    <section id="projects" className="relative overflow-hidden">
      {/* Section Intro */}
      <Container className="py-24 md:py-40">
        <FadeIn direction="up">
          <SectionHeader
            title="Featured Projects"
            subtitle="Premium product showcases"
          />
        </FadeIn>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-8 max-w-2xl text-lg text-gray-300 leading-relaxed"
        >
          A collection of premium projects showcasing my work across different domains. Each project demonstrates
          thoughtful design, clean engineering, and a focus on user experience. Scroll through to explore.
        </motion.p>
      </Container>

      {/* Projects */}
      <div className="relative">
        {featuredProjects.map((project, index) => (
          <div key={project.id}>
            <Container className={index === 0 ? '' : 'pt-0'}>
              <ProjectCard project={project} index={index} />
            </Container>

            {/* Divider between projects */}
            {index < featuredProjects.length - 1 && (
              <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent my-8" />
            )}
          </div>
        ))}
      </div>

      {/* CTA Section */}
      <Container className="py-24 md:py-40">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center space-y-8 max-w-2xl mx-auto"
        >
          <div className="space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold">See more projects</h2>
            <p className="text-lg text-gray-400">
              Interested in seeing additional work or discussing a new project?
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 rounded-lg bg-blue-500 text-white font-semibold hover:bg-blue-600 transition-colors inline-block"
            >
              Visit GitHub
            </motion.a>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 rounded-lg border border-white/20 text-white font-semibold hover:bg-white/10 transition-colors inline-block"
            >
              Get in Touch
            </motion.a>
          </div>
        </motion.div>
      </Container>
    </section>
  )
}
