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
                    <motion.div whileHover={{ scale: 1.2 }} className="w-12 h-12 text-blue-400">
                      <svg className="w-full h-full" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                      </svg>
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
                    <motion.div whileHover={{ scale: 1.2 }} className="w-12 h-12 text-green-400">
                      <svg className="w-full h-full" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.272-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.67-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.076 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421-7.403h-.004a9.87 9.87 0 00-5.031 1.378c-1.567.905-2.889 2.236-3.856 3.864-1.185 1.993-1.45 4.244-.74 6.3.815 2.322 2.5 4.125 4.643 5.02 2.143.897 4.617.833 6.74-.19 1.567-.74 2.889-1.838 3.756-3.248 1.096-1.807 1.522-3.928 1.2-6.01-.325-2.085-1.425-3.973-3.03-5.31-1.604-1.337-3.754-2.08-5.968-2.2z" />
                      </svg>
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
