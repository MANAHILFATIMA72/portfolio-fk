'use client'

import { motion } from 'framer-motion'

interface DeviceMockupProps {
  type: 'mobile' | 'laptop' | 'desktop' | 'tablet' | 'image' | 'video' | 'gallery' | 'diagram'
  placeholder: string
  description?: string
  delay?: number
  videoSrc?: string
}

export function DeviceMockup({ type, placeholder, description, delay = 0, videoSrc }: DeviceMockupProps) {
  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { delay, duration: 0.6 },
    },
  }

  const iPhoneVariants = {
    hover: { scale: 1.02, rotateZ: -2 },
  }

  const laptopVariants = {
    hover: { scale: 1.02, rotateY: -5 },
  }

  // iPhone Mockup
  if (type === 'mobile') {
    return (
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        whileHover="hover"
        viewport={{ once: true, margin: '-100px' }}
        className="w-full max-w-sm mx-auto"
      >
        <div className="relative aspect-[9/19.5] rounded-[3rem] border-8 border-black/50 bg-gradient-to-b from-gray-800 to-black shadow-2xl overflow-hidden">
          {/* Notch */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-7 bg-black rounded-b-3xl z-10" />

          {/* Screen */}
          <div className="absolute inset-0 bg-gradient-to-b from-blue-500/20 via-black to-purple-500/20 flex items-center justify-center">
            <div className="text-center space-y-4 p-8">
              <div className="text-6xl">{placeholder}</div>
              {description && <p className="text-white text-sm font-medium">{description}</p>}
            </div>
          </div>

          {/* Bottom home indicator */}
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-32 h-1 rounded-full bg-black/30" />
        </div>
      </motion.div>
    )
  }

  // Laptop Mockup
  if (type === 'laptop') {
    return (
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        whileHover="hover"
        viewport={{ once: true, margin: '-100px' }}
        className="w-full max-w-2xl mx-auto"
      >
        <div className="relative">
          {/* Screen */}
          <div className="rounded-t-2xl border-8 border-black/50 bg-gradient-to-b from-blue-500/10 via-black to-purple-500/10 aspect-video flex items-center justify-center shadow-2xl overflow-hidden">
            <div className="text-center space-y-3">
              <div className="text-7xl">{placeholder}</div>
              {description && <p className="text-gray-300 text-sm">{description}</p>}
            </div>
          </div>

          {/* Bezel */}
          <div className="bg-gradient-to-b from-black to-gray-900 h-6 rounded-b-2xl border-8 border-t-0 border-black/50 shadow-xl">
            <div className="flex items-center justify-center h-full">
              <div className="w-24 h-2 rounded-full bg-black/20" />
            </div>
          </div>

          {/* Stand */}
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-full w-32 h-8 bg-gradient-to-b from-gray-800 to-gray-900 rounded-b-lg" />
        </div>
      </motion.div>
    )
  }

  // Desktop/Tablet Mockup
  if (type === 'desktop' || type === 'tablet') {
    const isTablet = type === 'tablet'
    return (
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        whileHover="hover"
        viewport={{ once: true, margin: '-100px' }}
        className={`w-full ${isTablet ? 'max-w-sm' : 'max-w-3xl'} mx-auto`}
      >
        <div className="relative">
          {/* Screen */}
          <div
            className={`rounded-2xl border-8 border-black/50 bg-gradient-to-b from-blue-500/10 via-black to-purple-500/10 flex items-center justify-center shadow-2xl overflow-hidden ${
              isTablet ? 'aspect-[4/5]' : 'aspect-video'
            }`}
          >
            <div className="text-center space-y-3">
              <div className="text-7xl">{placeholder}</div>
              {description && <p className="text-gray-300 text-sm">{description}</p>}
            </div>
          </div>

          {/* Bezel for tablet */}
          {isTablet && (
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-2 w-16 h-2 rounded-full bg-gray-700" />
          )}
        </div>
      </motion.div>
    )
  }

  // Video
  if (type === 'video') {
    return (
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        className="w-full max-w-3xl mx-auto"
      >
        <div className="rounded-2xl glass border border-white/10 aspect-video flex items-center justify-center shadow-2xl overflow-hidden">
          {videoSrc ? (
            <video
              src={videoSrc}
              controls
              autoPlay
              loop
              muted
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="text-center space-y-3">
              <div className="text-7xl">{placeholder}</div>
              {description && <p className="text-gray-300 text-sm">{description}</p>}
            </div>
          )}
        </div>
      </motion.div>
    )
  }

  // Image Gallery
  if (type === 'gallery') {
    return (
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        className="w-full"
      >
        <div className="grid grid-cols-2 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="rounded-xl glass border border-white/10 aspect-square flex items-center justify-center text-4xl"
            >
              {placeholder}
            </motion.div>
          ))}
        </div>
      </motion.div>
    )
  }

  // Diagram
  if (type === 'diagram') {
    return (
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        className="w-full"
      >
        <div className="rounded-2xl glass border border-white/10 p-12 aspect-video flex flex-col items-center justify-center space-y-6">
          <div className="text-6xl">{placeholder}</div>
          {description && <p className="text-gray-300 text-center">{description}</p>}
          <div className="flex items-center gap-4">
            <div className="w-8 h-8 rounded-full bg-blue-500/30 border border-blue-400" />
            <div className="w-16 h-0.5 bg-gradient-to-r from-blue-400 to-transparent" />
            <div className="w-8 h-8 rounded-full bg-purple-500/30 border border-purple-400" />
            <div className="w-16 h-0.5 bg-gradient-to-r from-purple-400 to-transparent" />
            <div className="w-8 h-8 rounded-full bg-blue-500/30 border border-blue-400" />
          </div>
        </div>
      </motion.div>
    )
  }

  // Default: Large image/video placeholder
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-100px' }}
      className="w-full"
    >
      <div className="rounded-2xl glass border border-white/10 aspect-video flex flex-col items-center justify-center text-7xl space-y-4">
        {placeholder}
        {description && <p className="text-sm text-gray-300">{description}</p>}
      </div>
    </motion.div>
  )
}
