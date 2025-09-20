import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import "./globals.css"

export const metadata: Metadata = {
  title: "Nova X Pro - Redefining Innovation",
  description:
    "Experience the future of mobile technology with the Nova X Pro. Power meets elegance in our most advanced smartphone yet.",
  generator: "v0.app",
  keywords: ["smartphone", "mobile", "technology", "innovation", "AI camera", "5G"],
  authors: [{ name: "Nova Technologies" }],
  openGraph: {
    title: "Nova X Pro - Redefining Innovation",
    description: "Experience the future of mobile technology with the Nova X Pro.",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable} antialiased`}>
        <Suspense fallback={null}>{children}</Suspense>
        <Analytics />
      </body>
    </html>
  )
}
