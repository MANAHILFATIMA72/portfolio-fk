'use client'

import { Container } from '@/components/common/container'
import { FadeIn, ScaleIn } from '@/components/motion'
import { profileData } from '@/lib/data/profile'
import { motion } from 'framer-motion'

export function ContactSection() {
  return (
    <section id="contact" className="relative py-24 md:py-40 overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-3xl" />
      </div>

      <Container>
        <FadeIn direction="up">
          <div className="relative z-10 text-center space-y-12 max-w-3xl mx-auto">
            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/30"
              >
                <span className="text-xs font-semibold text-blue-400 uppercase tracking-widest">
                  Get in Touch
                </span>
              </motion.div>

              <h2 className="text-5xl md:text-7xl font-bold tracking-tight leading-tight">
                Let&apos;s Work Together
              </h2>

              <p className="text-xl text-gray-400 leading-relaxed max-w-2xl mx-auto">
                I&apos;m always interested in hearing about new projects, collaborations, and opportunities. Feel free to reach out!
              </p>
            </div>

            {/* Contact Options */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-8">
              {/* Email */}
              <ScaleIn delay={0.1}>
                <motion.a
                  href={`mailto:${profileData.email}`}
                  whileHover={{ scale: 1.05, y: -5 }}
                  whileTap={{ scale: 0.95 }}
                  className="group glass rounded-2xl p-8 border border-white/10 hover:border-blue-500/40 transition-all duration-300"
                >
                  <div className="flex items-center gap-4">
                    <div className="text-4xl">✉️</div>
                    <div className="text-left">
                      <p className="text-sm text-gray-400">Send me an email</p>
                      <p className="text-lg font-semibold text-white group-hover:text-blue-400 transition-colors">
                        {profileData.email}
                      </p>
                    </div>
                  </div>
                </motion.a>
              </ScaleIn>

              {/* Calendar */}
              <ScaleIn delay={0.2}>
                <motion.button
                  whileHover={{ scale: 1.05, y: -5 }}
                  whileTap={{ scale: 0.95 }}
                  className="group glass rounded-2xl p-8 border border-white/10 hover:border-blue-500/40 transition-all duration-300 text-left w-full"
                >
                  <div className="flex items-center gap-4">
                    <div className="text-4xl">📅</div>
                    <div className="text-left">
                      <p className="text-sm text-gray-400">Schedule a call</p>
                      <p className="text-lg font-semibold text-white group-hover:text-blue-400 transition-colors">
                        Book a meeting
                      </p>
                    </div>
                  </div>
                </motion.button>
              </ScaleIn>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
              <motion.a
                href={`mailto:${profileData.email}`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 rounded-xl bg-blue-500 text-white font-semibold hover:bg-blue-600 transition-colors inline-block"
              >
                Send Email
              </motion.a>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 rounded-xl border border-white/20 text-white font-semibold hover:bg-white/10 transition-colors"
              >
                Schedule Call
              </motion.button>
            </div>

            {/* Social Links */}
            <div className="pt-12 border-t border-white/10">
              <p className="text-sm text-gray-400 mb-6 uppercase tracking-wider font-semibold">
                Connect on social media
              </p>
              <div className="flex gap-4 justify-center flex-wrap">
                {profileData.social.map((link) => (
                  <motion.a
                    key={link.label}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-4 py-2 rounded-full glass border border-white/10 text-gray-300 hover:text-white hover:border-blue-500/40 transition-all"
                    aria-label={link.label}
                  >
                    <span className="text-sm font-medium">{link.label}</span>
                  </motion.a>
                ))}
              </div>
            </div>
          </div>
        </FadeIn>
      </Container>
    </section>
  )
}
