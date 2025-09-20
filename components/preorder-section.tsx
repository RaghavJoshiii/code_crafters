"use client"

import type React from "react"
import { motion, useMotionValue, useSpring } from "framer-motion"
import { useRef, useState } from "react"

export function PreorderSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pb-32">
      <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black">
        <div className="absolute inset-0 bg-gradient-radial from-white/8 via-transparent to-transparent" />
        <motion.div
          className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-blue-400/30 to-transparent"
          animate={{
            opacity: [0.3, 0.8, 0.3],
            scaleY: [0.8, 1.2, 0.8],
          }}
          transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY }}
        />
        <motion.div
          className="absolute top-0 right-1/3 w-px h-full bg-gradient-to-b from-transparent via-purple-400/30 to-transparent"
          animate={{
            opacity: [0.8, 0.3, 0.8],
            scaleY: [1.2, 0.8, 1.2],
          }}
          transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY, delay: 2 }}
        />
        <motion.div
          className="absolute top-0 left-2/3 w-px h-full bg-gradient-to-b from-transparent via-pink-400/20 to-transparent"
          animate={{
            opacity: [0.2, 0.6, 0.2],
            scaleY: [1, 1.5, 1],
          }}
          transition={{ duration: 6, repeat: Number.POSITIVE_INFINITY, delay: 1 }}
        />

        <motion.div
          className="absolute top-1/3 left-1/5 w-2 h-2 bg-blue-400/60 rounded-full blur-sm"
          animate={{
            y: [0, -100, 0],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 8,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-1/3 right-1/5 w-1 h-1 bg-purple-400/80 rounded-full blur-sm"
          animate={{
            y: [0, 80, 0],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 6,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
            delay: 3,
          }}
        />
      </div>

      <div className="relative z-10 container mx-auto px-4 text-center">
        <motion.div
          className="relative h-[500px] mb-16 flex items-center justify-center"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
          viewport={{ once: true }}
        >
          <motion.img
            src="/realistic-black-smartphone-floating-with-subtle-ro.jpg"
            alt="Nova X Pro"
            className="w-auto h-full max-h-[400px] object-contain filter drop-shadow-2xl"
            animate={{
              rotateY: [0, 360],
              y: [0, -10, 0],
            }}
            transition={{
              rotateY: { duration: 20, repeat: Number.POSITIVE_INFINITY, ease: "linear" },
              y: { duration: 3, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" },
            }}
          />

          <motion.div
            className="absolute inset-0 bg-gradient-radial from-white/15 via-transparent to-transparent blur-3xl pointer-events-none"
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 4,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
          />
        </motion.div>

        <motion.h2
          className="text-5xl lg:text-7xl font-light text-white mb-8 leading-tight tracking-tight"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          Reserve the Future Today
        </motion.h2>

        <motion.p
          className="text-xl text-gray-300 mb-16 max-w-2xl mx-auto leading-relaxed font-light"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          Be among the first to experience the next generation of mobile innovation.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <MagneticButton />
        </motion.div>

        <motion.div
          className="mt-32 pt-16 border-t border-white/10 flex flex-wrap justify-center gap-8 lg:gap-16 text-base text-gray-300"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
        >
          <motion.div
            className="flex items-center gap-3 group cursor-pointer"
            whileHover={{ scale: 1.05, y: -2 }}
            transition={{ duration: 0.2 }}
          >
            <motion.div
              className="w-1 h-8 bg-gradient-to-b from-blue-400 to-purple-500"
              whileHover={{ height: 40 }}
              transition={{ duration: 0.2 }}
            />
            <span className="font-light group-hover:text-white transition-colors duration-200">
              Free worldwide shipping
            </span>
          </motion.div>
          <motion.div
            className="flex items-center gap-3 group cursor-pointer"
            whileHover={{ scale: 1.05, y: -2 }}
            transition={{ duration: 0.2 }}
          >
            <motion.div
              className="w-1 h-8 bg-gradient-to-b from-blue-400 to-purple-500"
              whileHover={{ height: 40 }}
              transition={{ duration: 0.2 }}
            />
            <span className="font-light group-hover:text-white transition-colors duration-200">
              30-day return policy
            </span>
          </motion.div>
          <motion.div
            className="flex items-center gap-3 group cursor-pointer"
            whileHover={{ scale: 1.05, y: -2 }}
            transition={{ duration: 0.2 }}
          >
            <motion.div
              className="w-1 h-8 bg-gradient-to-b from-blue-400 to-purple-500"
              whileHover={{ height: 40 }}
              transition={{ duration: 0.2 }}
            />
            <span className="font-light group-hover:text-white transition-colors duration-200">2-year warranty</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

function MagneticButton() {
  const buttonRef = useRef<HTMLButtonElement>(null)
  const [isHovered, setIsHovered] = useState(false)

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const springConfig = { damping: 25, stiffness: 400 }
  const x = useSpring(mouseX, springConfig)
  const y = useSpring(mouseY, springConfig)

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!buttonRef.current) return

    const rect = buttonRef.current.getBoundingClientRect()
    const centerX = rect.left + rect.width / 2
    const centerY = rect.top + rect.height / 2

    mouseX.set((e.clientX - centerX) * 0.2)
    mouseY.set((e.clientY - centerY) * 0.2)
  }

  const handleMouseLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
    setIsHovered(false)
  }

  return (
    <motion.div
      className="relative inline-block"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={() => setIsHovered(true)}
    >
      <motion.button
        ref={buttonRef}
        className="relative group px-12 py-5 text-xl font-medium text-black bg-white rounded-full overflow-hidden transition-all duration-300"
        style={{ x, y }}
        whileTap={{ scale: 0.95 }}
        whileHover={{ scale: 1.05 }}
      >
        <span className="relative z-10">Pre-order Now</span>

        {isHovered && (
          <motion.div
            className="absolute inset-0 bg-white rounded-full blur-2xl opacity-50"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1.5, opacity: 0.5 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ duration: 0.3 }}
          />
        )}
      </motion.button>
    </motion.div>
  )
}
