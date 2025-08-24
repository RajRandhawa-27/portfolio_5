import type React from "react"
import type { Metadata } from "next"
import { Inter, Space_Grotesk } from "next/font/google"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
})

export const metadata: Metadata = {
  title: "NEXUS | Premium Creative Developer Portfolio",
  description:
    "Crafting exceptional digital experiences with cutting-edge technology and stunning design. Premium web development services.",
  keywords: [
    "creative developer",
    "premium web development",
    "next.js developer",
    "ui/ux design",
    "framer motion",
    "react developer",
    "typescript",
    "modern web design",
  ],
  authors: [{ name: "NEXUS" }],
  openGraph: {
    title: "NEXUS | Premium Creative Developer Portfolio",
    description: "Crafting exceptional digital experiences with cutting-edge technology and stunning design.",
    type: "website",
    images: [
      {
        url: "/placeholder.svg?height=630&width=1200",
        width: 1200,
        height: 630,
        alt: "NEXUS Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "NEXUS | Premium Creative Developer",
    description: "Crafting exceptional digital experiences with cutting-edge technology and stunning design.",
    images: ["/placeholder.svg?height=630&width=1200"],
  },
  robots: {
    index: true,
    follow: true,
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} ${spaceGrotesk.variable} font-sans antialiased`}>{children}</body>
    </html>
  )
}
