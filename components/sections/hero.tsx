'use client'

import { Container } from '@/components/common/container'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { profileData } from '@/lib/data/profile'

export function HeroSection() {
  const roles = ['Software Engineering Student', 'Full-Stack Developer', 'Mobile Developer', 'AI Enthusiast']

  const codeSnippets = [
    {
      id: 1,
      code: 'const buildGreatProducts = () => {',
      delay: 0,
      yOffset: 0,
    },
    {
      id: 2,
      code: 'return <passion + expertise />',
      delay: 0.2,
      yOffset: 1,
    },
    {
      id: 3,
      code: '}',
      delay: 0.4,
      yOffset: 2,
    },
    {
      id: 4,
      code: 'async function solveProblems() {}',
      delay: 0.1,
      yOffset: 3,
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  }

  return (
    <section id="hero" className="relative min-h-[85vh] flex items-center overflow-hidden pt-20 md:pt-0">
      {/* Premium Aurora Background */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Aurora gradients */}
        <div className="absolute top-0 -left-1/4 w-96 h-96 bg-blue-600/15 rounded-full blur-3xl animate-pulse" />
        <div className="absolute top-1/3 -right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
        
        {/* Subtle grid texture */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.02)_1px,transparent_1px)] bg-[size:50px_50px]" />
      </div>

      <Container>
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center min-h-[75vh]">
          {/* Left Content */}
          <motion.div
            className="space-y-8"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Name */}
            <motion.div variants={itemVariants} className="space-y-3">
              <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold tracking-tighter leading-tight">
                <span className="bg-gradient-to-br from-white via-blue-100 to-white bg-clip-text text-transparent">
                  Manahil Fatima
                </span>
              </h1>
            </motion.div>

            {/* Roles */}
            <motion.div variants={itemVariants} className="space-y-2.5 pt-4">
              {roles.map((role, idx) => (
                <motion.div key={idx} whileHover={{ x: 4 }} className="text-base md:text-lg text-gray-300 font-medium flex items-center gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                  {role}
                </motion.div>
              ))}
            </motion.div>

            {/* Introduction */}
            <motion.p
              variants={itemVariants}
              className="text-lg md:text-xl text-gray-400 leading-relaxed max-w-lg"
            >
              I build real software products that solve practical problems. Focused on creating scalable, user-centric solutions that matter. Currently learning new technologies and contributing to open source.
            </motion.p>

            {/* Primary Buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 pt-8"
            >
              <motion.div whileHover={{ y: -3 }} whileTap={{ y: 0 }}>
                <Link
                  href="#projects"
                  className="px-8 py-4 rounded-lg bg-gradient-to-r from-white to-gray-100 text-black font-semibold shadow-lg hover:shadow-xl transition-all duration-300 inline-block text-center"
                >
                  View Projects
                </Link>
              </motion.div>
              <motion.div whileHover={{ y: -3 }} whileTap={{ y: 0 }}>
                <a
                  href={profileData.resume}
                  download
                  className="px-8 py-4 rounded-lg glass border border-white/30 text-white font-semibold hover:border-white/50 transition-all duration-300 inline-block text-center"
                >
                  Download Resume
                </a>
              </motion.div>
            </motion.div>

            {/* Secondary Links */}
            <motion.div
              variants={itemVariants}
              className="flex items-center gap-6 pt-8 flex-wrap"
            >
              {profileData.social.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.url}
                  target={social.url.startsWith('http') ? '_blank' : undefined}
                  rel={social.url.startsWith('http') ? 'noopener noreferrer' : undefined}
                  download={social.label === 'Resume'}
                  whileHover={{ scale: 1.15, y: -3 }}
                  whileTap={{ scale: 0.95 }}
                  className="text-gray-400 hover:text-white transition-colors font-medium text-sm"
                >
                  {social.label}
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Side - Interactive Developer Elements */}
          <div className="hidden lg:block relative h-full min-h-[600px] flex items-center justify-center">
            {/* Central Container for Code Snippets */}
            <div className="relative w-full max-w-md">
              {/* Code snippets - grouped vertically in center */}
              <div className="space-y-3">
                {codeSnippets.map((snippet) => (
                  <motion.div
                    key={snippet.id}
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: snippet.delay + 0.3, duration: 0.8 }}
                  >
                    <motion.div
                      animate={{ x: [0, 10, 0] }}
                      transition={{ duration: 4, delay: snippet.delay, repeat: Infinity }}
                      className="px-5 py-3 rounded-lg bg-gradient-to-r from-blue-500/10 to-cyan-500/10 border border-blue-500/40 backdrop-blur-md hover:border-blue-400/60 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/20"
                    >
                      <code className="font-mono text-sm text-blue-300 whitespace-nowrap">{snippet.code}</code>
                    </motion.div>
                  </motion.div>
                ))}
              </div>

              {/* Glow effect around code */}
              <motion.div
                className="absolute -inset-12 rounded-2xl bg-gradient-to-r from-blue-500/10 to-cyan-500/10 blur-3xl -z-10"
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 3, repeat: Infinity }}
              />

              {/* Central glowing element behind */}
              <motion.div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-20"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              >
                <div className="w-80 h-80 rounded-full bg-gradient-to-r from-blue-500/15 to-cyan-500/15 blur-3xl" />
              </motion.div>

              {/* Tech badges around code */}
              <motion.div
                className="absolute -top-16 left-1/2 -translate-x-1/2"
                animate={{ y: [0, 15, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
              >
                <div className="px-6 py-2 rounded-full glass border border-blue-500/30 text-xs font-medium text-blue-300 whitespace-nowrap">
                  React • TypeScript • Next.js
                </div>
              </motion.div>

              {/* Secondary tech badge */}
              <motion.div
                className="absolute -bottom-14 left-1/2 -translate-x-1/2"
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 5, repeat: Infinity, delay: 0.5 }}
              >
                <div className="px-6 py-2 rounded-full glass border border-cyan-500/30 text-xs font-medium text-cyan-300 whitespace-nowrap">
                  AI • Mobile • Full-Stack
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 12, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <div className="flex flex-col items-center gap-2">
            <p className="text-xs text-gray-500 uppercase tracking-widest">Scroll to explore</p>
            <svg
              className="w-5 h-5 text-white/40"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 14l-7 7m0 0l-7-7m7 7V3"
              />
            </svg>
          </div>
        </motion.div>
      </Container>
    </section>
  )
}
