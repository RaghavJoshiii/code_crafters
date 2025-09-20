"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"

const features = [
  {
    id: "camera",
    title: "50MP Ultra Vision Camera",
    description:
      "Revolutionary computational photography with AI-enhanced image processing for stunning photos in any light.",
    stats: ["50MP Main Sensor", "Ultra Night Mode", "8K Video Recording"],
    image: "/realistic-black-smartphone-showing-camera-interfac.jpg",
  },
  {
    id: "display",
    title: '6.8" AMOLED, 120Hz Display',
    description: "Immersive edge-to-edge display with ProMotion technology and HDR10+ for incredible visual clarity.",
    stats: ['6.8" AMOLED', "120Hz ProMotion", "HDR10+ Support"],
    image: "/realistic-black-smartphone-with-bright-colorful-di.jpg",
  },
  {
    id: "battery",
    title: "5000mAh with 65W Fast Charging",
    description:
      "All-day battery life with lightning-fast charging technology that powers your day without interruption.",
    stats: ["5000mAh Battery", "65W Fast Charge", "Wireless Charging"],
    image: "/realistic-black-smartphone-showing-battery-chargin.jpg",
  },
  {
    id: "performance",
    title: "Snapdragon XYZ Gen 2 — Built for Power",
    description: "Next-generation processor with dedicated AI engine delivers unmatched performance and efficiency.",
    stats: ["5nm Architecture", "AI Neural Engine", "12GB LPDDR5"],
    image: "/realistic-black-smartphone-with-performance-metric.jpg",
  },
]

export function FeatureSection() {
  return (
    <div className="relative">
      {features.map((feature, index) => (
        <FeatureCard key={feature.id} feature={feature} index={index} />
      ))}
    </div>
  )
}

function FeatureCard({ feature, index }: { feature: (typeof features)[0]; index: number }) {
  const isEven = index % 2 === 0
  const cardRef = useRef<HTMLDivElement>(null)

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"],
  })

  const imageOpacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0])
  const imageScale = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.8, 1, 1, 0.8])
  const imageY = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [100, 0, 0, -100])

  const textOpacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0])
  const textY = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [50, 0, 0, -50])

  return (
    <div ref={cardRef} className="min-h-screen flex items-center justify-center relative">
      <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black">
        <div className="absolute inset-0 bg-gradient-radial from-white/5 via-transparent to-transparent" />
        <motion.div
          className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-gradient-radial from-blue-500/10 via-purple-500/5 to-transparent rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-[300px] h-[300px] bg-gradient-radial from-purple-500/10 via-pink-500/5 to-transparent rounded-full blur-2xl"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.4, 0.2, 0.4],
          }}
          transition={{
            duration: 6,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
            delay: 2,
          }}
        />
      </div>

      <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-16 items-center relative z-10">
        <motion.div
          className={`relative h-[600px] flex items-center justify-center ${isEven ? "lg:order-1" : "lg:order-2"}`}
          style={{ opacity: imageOpacity, scale: imageScale, y: imageY }}
        >
          <motion.img
            src={feature.image}
            alt={feature.title}
            className="w-auto h-full max-h-[500px] object-contain filter drop-shadow-2xl"
            whileHover={{ scale: 1.05, rotateY: 5 }}
            transition={{ duration: 0.3 }}
          />

          <div className="absolute inset-0 bg-gradient-radial from-white/15 via-transparent to-transparent blur-2xl pointer-events-none" />
          <motion.div
            className="absolute inset-0 bg-gradient-radial from-blue-500/20 via-purple-500/10 to-transparent blur-3xl pointer-events-none"
            animate={{
              opacity: [0.3, 0.7, 0.3],
              scale: [0.8, 1.1, 0.8],
            }}
            transition={{
              duration: 4,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
          />
        </motion.div>

        <motion.div
          className={`space-y-8 ${isEven ? "lg:order-2" : "lg:order-1"} ${
            isEven ? "text-left" : "text-right lg:text-right"
          }`}
          style={{ opacity: textOpacity, y: textY }}
        >
          <motion.h2
            className="text-4xl lg:text-5xl font-light text-white leading-tight tracking-tight"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            {feature.title}
          </motion.h2>

          <motion.p
            className="text-lg text-gray-300 leading-relaxed max-w-lg font-light"
            style={{
              marginLeft: isEven ? 0 : "auto",
              marginRight: isEven ? "auto" : 0,
            }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            {feature.description}
          </motion.p>

          <motion.div
            className={`space-y-4 ${isEven ? "items-start" : "items-end"}`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            viewport={{ once: true }}
          >
            {feature.stats.map((stat, statIndex) => (
              <motion.div
                key={stat}
                className={`flex items-center gap-4 ${isEven ? "justify-start" : "justify-end"}`}
                initial={{ opacity: 0, x: isEven ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.8 + statIndex * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
              >
                {isEven ? (
                  <>
                    <motion.div
                      className="w-1 h-6 bg-gradient-to-b from-blue-400 to-purple-500 flex-shrink-0"
                      animate={{
                        height: [24, 32, 24],
                        opacity: [0.7, 1, 0.7],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Number.POSITIVE_INFINITY,
                        delay: statIndex * 0.3,
                      }}
                    />
                    <span className="text-gray-300 font-light text-lg">{stat}</span>
                  </>
                ) : (
                  <>
                    <span className="text-gray-300 font-light text-lg">{stat}</span>
                    <motion.div
                      className="w-1 h-6 bg-gradient-to-b from-blue-400 to-purple-500 flex-shrink-0"
                      animate={{
                        height: [24, 32, 24],
                        opacity: [0.7, 1, 0.7],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Number.POSITIVE_INFINITY,
                        delay: statIndex * 0.3,
                      }}
                    />
                  </>
                )}
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}
