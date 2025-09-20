"use client"

import { useState, useEffect } from "react"
import { Hero } from "@/components/hero"
import { FeatureSection } from "@/components/feature-section"
import { PreorderSection } from "@/components/preorder-section"
import { Footer } from "@/components/footer"

export default function Home() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }

    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  return (
    <main className="relative">
      <div
        className="fixed inset-0 pointer-events-none z-50"
        style={{
          background: `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(59, 130, 246, 0.15), rgba(147, 51, 234, 0.1), transparent 50%)`,
        }}
      />

      <div>
        <Hero />
        <FeatureSection />
        <PreorderSection />
        <Footer />
      </div>
    </main>
  )
}
