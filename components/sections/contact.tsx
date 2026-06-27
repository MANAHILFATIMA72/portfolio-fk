'use client'

import { Container } from '@/components/common/container'
import { FadeIn, ScaleIn } from '@/components/motion'
import { profileData } from '@/lib/data/profile'
import { motion } from 'framer-motion'

export function ContactSection() {
  return (
    <section id="contact" className="relative py-32 md:py-48 overflow-hidden">
      {/* Premium background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-b from-blue-600/20 to-transparent rounded-full blur-3xl opacity-40" />
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-gradient-to-tl from-cyan-500/10 to-transparent rounded-full blur-3xl opacity-30" />
      </div>

      <Container>
        <FadeIn direction="up">
          <div className="relative z-10 text-center space-y-16 max-w-4xl mx-auto">
            <div className="space-y-8">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-gradient-to-r from-blue-500/20 to-cyan-500/10 border border-blue-500/40 backdrop-blur-sm"
              >
                <span className="text-xs font-bold text-blue-300 uppercase tracking-widest">
                  Get in Touch
                </span>
              </motion.div>

              <h2 className="text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-tight">
                <span className="bg-gradient-to-r from-white via-blue-100 to-white bg-clip-text text-transparent">
                  Let&apos;s Work Together
                </span>
              </h2>

              <p className="text-xl md:text-2xl text-gray-300 leading-relaxed max-w-3xl mx-auto font-light">
                I&apos;m always interested in hearing about new projects, collaborations, and opportunities. Feel free to reach out!
              </p>
            </div>

            {/* Contact Options */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 py-12">
              {/* Email */}
              <ScaleIn delay={0.1}>
                <motion.a
                  href={`mailto:${profileData.email}`}
                  whileHover={{ scale: 1.08, y: -8, boxShadow: '0 20px 48px rgba(59, 130, 246, 0.2)' }}
                  whileTap={{ scale: 0.95 }}
                  className="group glass rounded-2xl p-8 border border-white/12 hover:border-blue-500/50 transition-all duration-300 card-shadow hover:card-shadow-lg"
                >
                  <div className="flex flex-col items-center gap-4 text-center">
                    <motion.div whileHover={{ scale: 1.2 }} className="text-5xl">
                      ✉️
                    </motion.div>
                    <div>
                      <p className="text-xs text-gray-500 uppercase font-semibold tracking-wider mb-1">Email</p>
                      <p className="text-sm font-bold text-white group-hover:text-blue-300 transition-colors break-all">
                        {profileData.email}
                      </p>
                    </div>
                  </div>
                </motion.a>
              </ScaleIn>

              {/* WhatsApp */}
              <ScaleIn delay={0.15}>
                <motion.a
                  href={`https://wa.me/923253539735?text=Hi%20Manahil`}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.08, y: -8, boxShadow: '0 20px 48px rgba(34, 197, 94, 0.2)' }}
                  whileTap={{ scale: 0.95 }}
                  className="group glass rounded-2xl p-8 border border-white/12 hover:border-green-500/50 transition-all duration-300 card-shadow hover:card-shadow-lg"
                >
                  <div className="flex flex-col items-center gap-4 text-center">
                    <motion.div whileHover={{ scale: 1.2 }} className="text-5xl">
                      💬
                    </motion.div>
                    <div>
                      <p className="text-xs text-gray-500 uppercase font-semibold tracking-wider mb-1">WhatsApp</p>
                      <p className="text-sm font-bold text-white group-hover:text-green-300 transition-colors">
                        +92 325 3539735
                      </p>
                    </div>
                  </div>
                </motion.a>
              </ScaleIn>

              {/* Phone */}
              <ScaleIn delay={0.2}>
                <motion.a
                  href={`tel:+923253539735`}
                  whileHover={{ scale: 1.08, y: -8, boxShadow: '0 20px 48px rgba(59, 130, 246, 0.2)' }}
                  whileTap={{ scale: 0.95 }}
                  className="group glass rounded-2xl p-8 border border-white/12 hover:border-blue-500/50 transition-all duration-300 card-shadow hover:card-shadow-lg"
                >
                  <div className="flex flex-col items-center gap-4 text-center">
                    <motion.div whileHover={{ scale: 1.2 }} className="text-5xl">
                      📞
                    </motion.div>
                    <div>
                      <p className="text-xs text-gray-500 uppercase font-semibold tracking-wider mb-1">Call Me</p>
                      <p className="text-sm font-bold text-white group-hover:text-blue-300 transition-colors">
                        +92 325 3539735
                      </p>
                    </div>
                  </div>
                </motion.a>
              </ScaleIn>

              {/* Calendar */}
              <ScaleIn delay={0.25}>
                <motion.button
                  whileHover={{ scale: 1.08, y: -8, boxShadow: '0 20px 48px rgba(59, 130, 246, 0.2)' }}
                  whileTap={{ scale: 0.95 }}
                  className="group glass rounded-2xl p-8 border border-white/12 hover:border-blue-500/50 transition-all duration-300 card-shadow hover:card-shadow-lg"
                >
                  <div className="flex flex-col items-center gap-4 text-center">
                    <motion.div whileHover={{ scale: 1.2, rotate: 5 }} className="text-5xl">
                      📅
                    </motion.div>
                    <div>
                      <p className="text-xs text-gray-500 uppercase font-semibold tracking-wider mb-1">Schedule</p>
                      <p className="text-sm font-bold text-white group-hover:text-blue-300 transition-colors">
                        Book a call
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
                whileHover={{ y: -3, boxShadow: '0 16px 32px rgba(59, 130, 246, 0.3)' }}
                whileTap={{ y: 0 }}
                className="px-8 py-4 rounded-lg bg-gradient-to-r from-blue-500 to-blue-600 text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-300 inline-block"
              >
                Send Email
              </motion.a>
              <motion.button
                whileHover={{ y: -3, backgroundColor: 'rgba(255, 255, 255, 0.15)' }}
                whileTap={{ y: 0 }}
                className="px-8 py-4 rounded-lg glass border border-white/30 text-white font-semibold hover:border-white/50 transition-all duration-300"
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
