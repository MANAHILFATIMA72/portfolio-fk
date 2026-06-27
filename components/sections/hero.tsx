'use client'

import { Container } from '@/components/common/container'
import Link from 'next/link'
import { motion } from 'framer-motion'

export function HeroSection() {
  const roles = ['Software Engineering Student', 'Full-Stack Developer', 'Mobile Developer', 'AI Enthusiast']

  const codeSnippets = [
    {
      id: 1,
      code: 'const buildGreatProducts = () => {',
      delay: 0,
      position: 'top-20 left-0',
    },
    {
      id: 2,
      code: 'return <passion + expertise />',
      delay: 0.2,
      position: 'top-40 right-10',
    },
    {
      id: 3,
      code: '}',
      delay: 0.4,
      position: 'bottom-32 left-5',
    },
    {
      id: 4,
      code: 'async function solveProblems() {}',
      delay: 0.1,
      position: 'bottom-20 right-0',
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
                  href="/resume.pdf"
                  className="px-8 py-4 rounded-lg glass border border-white/30 text-white font-semibold hover:border-white/50 transition-all duration-300 inline-block text-center"
                >
                  Download Resume
                </a>
              </motion.div>
            </motion.div>

            {/* Secondary Links */}
            <motion.div
              variants={itemVariants}
              className="flex items-center gap-6 pt-8"
            >
              <motion.a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.15, y: -3 }}
                whileTap={{ scale: 0.95 }}
                className="text-gray-400 hover:text-white transition-colors font-medium text-sm"
              >
                GitHub
              </motion.a>
              <motion.a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.15, y: -3 }}
                whileTap={{ scale: 0.95 }}
                className="text-gray-400 hover:text-white transition-colors font-medium text-sm"
              >
                LinkedIn
              </motion.a>
              <motion.a
                href="mailto:hello@example.com"
                whileHover={{ scale: 1.15, y: -3 }}
                whileTap={{ scale: 0.95 }}
                className="text-gray-400 hover:text-white transition-colors font-medium text-sm"
              >
                Email
              </motion.a>
            </motion.div>
          </motion.div>

          {/* Right Side - Interactive Developer Elements */}
          <div className="hidden lg:block relative h-full min-h-[600px]">
            {/* Floating code snippets */}
            {codeSnippets.map((snippet) => (
              <motion.div
                key={snippet.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: snippet.delay + 0.3, duration: 0.8 }}
                className={`absolute ${snippet.position}`}
              >
                <motion.div
                  animate={{ y: [0, -15, 0] }}
                  transition={{ duration: 6, delay: snippet.delay, repeat: Infinity }}
                  className="px-4 py-3 rounded-lg bg-white/5 border border-blue-500/30 backdrop-blur-md"
                >
                  <code className="font-mono text-sm text-blue-300">{snippet.code}</code>
                </motion.div>
              </motion.div>
            ))}

            {/* Central glowing element */}
            <motion.div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            >
              <div className="w-64 h-64 rounded-full bg-gradient-to-r from-blue-500/20 to-cyan-500/20 blur-2xl" />
            </motion.div>

            {/* Tech badge floating */}
            <motion.div
              className="absolute top-20 right-20"
              animate={{ y: [0, 20, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              <div className="px-6 py-3 rounded-full glass border border-blue-500/30 text-sm font-medium text-blue-300">
                React • TypeScript • Next.js
              </div>
            </motion.div>

            {/* Secondary tech badge */}
            <motion.div
              className="absolute bottom-32 left-10"
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 5, repeat: Infinity, delay: 0.5 }}
            >
              <div className="px-6 py-3 rounded-full glass border border-cyan-500/30 text-sm font-medium text-cyan-300">
                AI • Mobile • Full-Stack
              </div>
            </motion.div>

            {/* Decorative geometric shapes */}
            <motion.div
              className="absolute bottom-20 right-10 w-32 h-32 border border-blue-500/20 rounded-lg"
              animate={{ rotate: [0, 5, 0] }}
              transition={{ duration: 6, repeat: Infinity }}
            />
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
