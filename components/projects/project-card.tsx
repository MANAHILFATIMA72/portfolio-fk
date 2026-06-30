'use client'

import { motion } from 'framer-motion'
import { DeviceMockup } from './device-mockups'
import type { Project } from '@/lib/types'

interface ProjectCardProps {
  project: Project
  index: number
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const isEven = index % 2 === 0

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.8,
        staggerChildren: 0.15,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, x: isEven ? -40 : 40 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-200px' }}
      className="relative min-h-screen flex items-center py-32"
    >
      {/* Premium background gradient effect */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 bg-gradient-to-b from-blue-500/8 via-transparent to-purple-500/8 rounded-3xl pointer-events-none" />
      
      {/* Floating glow elements */}
      <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-500/20 rounded-full blur-3xl opacity-0 group-hover:opacity-30 transition-opacity duration-700 pointer-events-none" />
      <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl opacity-0 group-hover:opacity-20 transition-opacity duration-700 pointer-events-none" />

      {/* Project Grid */}
      <div className="relative w-full grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center">
        {/* Left Content - Content on odd projects (0, 2, 4...), Media on even */}
        <motion.div
          variants={itemVariants}
          className={`space-y-8 ${!isEven ? 'lg:order-2' : ''}`}
        >
          {/* Project Tag */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="inline-flex items-center gap-3 px-4 py-2.5 rounded-full bg-gradient-to-r from-blue-500/20 to-cyan-500/10 border border-blue-500/40 w-fit backdrop-blur-sm"
            >
              <span className="text-xs font-bold text-blue-300 uppercase tracking-wider">
                {project.category}
              </span>
              <span className="text-xs text-gray-500">•</span>
              <span className="text-xs text-gray-400 font-medium">{project.year}</span>
            </motion.div>

            {/* Title & Tagline */}
            <div className="space-y-4">
              <h2 className="text-6xl md:text-7xl lg:text-8xl font-bold tracking-tighter leading-tight">
                <span className="bg-gradient-to-r from-white via-blue-100 to-white bg-clip-text text-transparent">
                  {project.title}
                </span>
              </h2>
              <p className="text-xl md:text-2xl text-gray-400 font-light leading-relaxed">{project.tagline}</p>
            </div>
          </motion.div>

          {/* Overview */}
          <p className="text-lg text-gray-300 leading-relaxed max-w-lg">
            {project.overview}
          </p>

          {/* Problem Solved */}
          <div className="space-y-2 pt-4">
            <p className="text-sm font-semibold text-gray-400 uppercase tracking-wider">The Challenge</p>
            <p className="text-base text-gray-300 leading-relaxed max-w-lg">{project.problemSolved}</p>
          </div>

          {/* My Role */}
          <div className="space-y-2 pt-4">
            <p className="text-sm font-semibold text-gray-400 uppercase tracking-wider">My Role</p>
            <p className="text-base text-gray-300 leading-relaxed max-w-lg">{project.myRole}</p>
          </div>

          {/* Features */}
          <div className="space-y-4 pt-6">
            <p className="text-sm font-semibold text-gray-400 uppercase tracking-wider">Key Features</p>
            <div className="space-y-3">
              {project.features.map((feature) => (
                <motion.div
                  key={feature.title}
                  whileHover={{ x: 6 }}
                  className="flex gap-3 group cursor-default"
                >
                  <div className="text-xl pt-1">{feature.icon}</div>
                  <div>
                    <p className="font-semibold text-white group-hover:text-blue-400 transition-colors">
                      {feature.title}
                    </p>
                    <p className="text-sm text-gray-400">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Technologies */}
          <div className="space-y-4 pt-6 border-t border-white/10">
            <p className="text-sm font-semibold text-gray-400 uppercase tracking-wider">Technologies</p>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <motion.span
                  key={tech}
                  whileHover={{ scale: 1.05, backgroundColor: 'rgba(59, 130, 246, 0.2)' }}
                  className="px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-xs font-medium text-blue-300 transition-colors hover:border-blue-500/50"
                >
                  {tech}
                </motion.span>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-3 pt-10">
            {project.links.live && (
              <motion.a
                href={project.links.live}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -3, boxShadow: '0 12px 24px rgba(59, 130, 246, 0.3)' }}
                whileTap={{ y: 0 }}
                className="px-7 py-3.5 rounded-lg bg-gradient-to-r from-blue-500 to-blue-600 text-white font-semibold hover:shadow-lg transition-all duration-300"
              >
                View Live Demo
              </motion.a>
            )}
            {project.links.github && (
              <motion.a
                href={project.links.github}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -3, backgroundColor: 'rgba(255, 255, 255, 0.15)' }}
                whileTap={{ y: 0 }}
                className="px-7 py-3.5 rounded-lg glass border border-white/20 text-white font-semibold hover:border-white/40 transition-all duration-300"
              >
                View GitHub
              </motion.a>
            )}
            {project.links.caseStudy && (
              <motion.a
                href={project.links.caseStudy}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -3, backgroundColor: 'rgba(255, 255, 255, 0.15)' }}
                whileTap={{ y: 0 }}
                className="px-7 py-3.5 rounded-lg glass border border-white/20 text-white font-semibold hover:border-white/40 transition-all duration-300"
              >
                Read Case Study
              </motion.a>
            )}
          </div>
        </motion.div>

        {/* Right Content - Media on odd projects, Content on even */}
        <motion.div
          variants={itemVariants}
          className={`hidden lg:flex items-center justify-center ${isEven ? 'lg:order-2' : ''}`}
        >
          <DeviceMockup
            type={project.media.type}
            placeholder={project.media.placeholder}
            description={project.media.description}
            delay={0.3}
            videoSrc={project.videoSrc}
          />
        </motion.div>

        {/* Mobile Media - Show on small screens */}
        <motion.div
          variants={itemVariants}
          className="lg:hidden mt-12"
        >
          <DeviceMockup
            type={project.media.type}
            placeholder={project.media.placeholder}
            description={project.media.description}
            videoSrc={project.videoSrc}
          />
        </motion.div>
      </div>
    </motion.div>
  )
}
