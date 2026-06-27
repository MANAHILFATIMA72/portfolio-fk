'use client'

import { Container } from '@/components/common/container'
import { SectionHeader } from '@/components/common/section-header'
import { FadeIn, StaggerContainer, StaggerItem } from '@/components/motion'
import { motion } from 'framer-motion'

export function FeaturedProjectsSection() {
  const projects = [
    {
      id: 1,
      title: 'Project One',
      subtitle: 'Premium Product Showcase',
      description: 'Large interactive project presentation',
    },
    {
      id: 2,
      title: 'Project Two',
      subtitle: 'Premium Product Showcase',
      description: 'Large interactive project presentation',
    },
    {
      id: 3,
      title: 'Project Three',
      subtitle: 'Premium Product Showcase',
      description: 'Large interactive project presentation',
    },
  ]

  return (
    <section id="projects" className="relative py-24 md:py-40 overflow-hidden">
      <Container>
        <FadeIn direction="up">
          <SectionHeader 
            title="Featured Projects" 
            subtitle="Premium interactive showcases"
          />
        </FadeIn>

        <StaggerContainer staggerDelay={0.2} className="mt-20 space-y-0">
          {projects.map((project, index) => (
            <StaggerItem key={project.id}>
              <motion.div
                className="group relative"
                whileHover={{ scale: 1.01 }}
                transition={{ duration: 0.3 }}
              >
                {/* Project Showcase Container */}
                <div className="relative min-h-screen flex items-center py-12">
                  {/* Background gradient */}
                  <div className="absolute inset-0 bg-gradient-to-b from-blue-500/5 via-transparent to-purple-500/5 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

                  <div className="relative w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                    {/* Left Content */}
                    <motion.div
                      className="space-y-8"
                      initial={{ opacity: 0, x: -30 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.6, delay: 0.1 }}
                      viewport={{ once: true, margin: '-100px' }}
                    >
                      <div className="space-y-4">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 w-fit">
                          <span className="text-xs font-semibold text-blue-400 uppercase tracking-wider">
                            Featured Project
                          </span>
                        </div>

                        <h2 className="text-5xl md:text-6xl font-bold tracking-tight leading-tight">
                          {project.title}
                        </h2>

                        <p className="text-lg text-gray-400">{project.subtitle}</p>
                      </div>

                      <p className="text-lg text-gray-300 leading-relaxed max-w-lg">
                        {project.description}
                      </p>

                      {/* Project Links */}
                      <div className="flex flex-wrap gap-4 pt-4">
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="px-6 py-3 rounded-lg bg-blue-500 text-white font-medium hover:bg-blue-600 transition-colors"
                        >
                          View Live Demo
                        </motion.button>
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="px-6 py-3 rounded-lg border border-white/20 text-white font-medium hover:bg-white/10 transition-colors"
                        >
                          View on GitHub
                        </motion.button>
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="px-6 py-3 rounded-lg border border-white/20 text-white font-medium hover:bg-white/10 transition-colors"
                        >
                          Case Study
                        </motion.button>
                      </div>

                      {/* Tech Stack Preview */}
                      <div className="pt-8 space-y-3">
                        <p className="text-sm font-semibold text-gray-300 uppercase tracking-wider">Tech Stack</p>
                        <div className="flex flex-wrap gap-2">
                          {['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'].map((tech) => (
                            <span
                              key={tech}
                              className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sm text-gray-300"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.div>

                    {/* Right Showcase Area - Ready for Images/Videos */}
                    <motion.div
                      className="hidden lg:flex items-center justify-center"
                      initial={{ opacity: 0, x: 30 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.6, delay: 0.2 }}
                      viewport={{ once: true, margin: '-100px' }}
                    >
                      <div className="relative w-full aspect-video">
                        {/* Glass frame */}
                        <div className="absolute inset-0 glass rounded-2xl border border-white/20" />

                        {/* Placeholder for project showcase */}
                        <div className="relative h-full flex flex-col items-center justify-center gap-6 p-8">
                          <div className="text-center space-y-3">
                            <div className="text-5xl">🎨</div>
                            <div>
                              <p className="font-semibold text-white">Project Showcase</p>
                              <p className="text-sm text-gray-400">
                                Image Carousel • Video Mockup • Interactive Demo
                              </p>
                            </div>
                          </div>

                          {/* Carousel indicator */}
                          <div className="flex gap-2 pt-4">
                            {[...Array(3)].map((_, i) => (
                              <div
                                key={i}
                                className={`h-1 rounded-full transition-all ${
                                  i === 0 ? 'w-6 bg-blue-400' : 'w-2 bg-white/20'
                                }`}
                              />
                            ))}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  </div>

                  {/* Mobile Mockup - Visible on smaller screens */}
                  <motion.div
                    className="lg:hidden mt-12"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    viewport={{ once: true, margin: '-100px' }}
                  >
                    <div className="relative aspect-video rounded-2xl glass border border-white/20 flex items-center justify-center">
                      <div className="text-center space-y-3">
                        <div className="text-4xl">🎨</div>
                        <p className="text-sm text-gray-400">Project Showcase Coming Soon</p>
                      </div>
                    </div>
                  </motion.div>
                </div>

                {/* Divider between projects */}
                {index < projects.length - 1 && (
                  <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent my-12" />
                )}
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </Container>
    </section>
  )
}
