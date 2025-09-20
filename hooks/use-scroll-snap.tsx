"use client"

import { useEffect } from "react"

export function useScrollSnap() {
  useEffect(() => {
    const style = document.createElement("style")
    style.textContent = `
      html {
        scroll-snap-type: y mandatory;
        scroll-behavior: smooth;
      }
      
      .snap-start {
        scroll-snap-align: start;
      }
      
      .snap-center {
        scroll-snap-align: center;
      }
    `
    document.head.appendChild(style)

    return () => {
      document.head.removeChild(style)
    }
  }, [])
}
