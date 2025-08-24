"use client"

import { motion } from "framer-motion"

interface AmbientLightingProps {
  mousePosition: { x: number; y: number }
}

export default function AmbientLighting({ mousePosition }: AmbientLightingProps) {
  return (
    <div className="fixed inset-0 pointer-events-none z-0">
      {/* Main spotlight following mouse */}
      <motion.div
        className="absolute w-96 h-96 rounded-full opacity-20"
        style={{
          left: mousePosition.x - 192,
          top: mousePosition.y - 192,
          background: `
            radial-gradient(circle, 
              rgba(212, 175, 55, 0.4) 0%, 
              rgba(255, 215, 0, 0.2) 30%, 
              rgba(192, 192, 192, 0.1) 60%, 
              transparent 100%
            )
          `,
          filter: "blur(40px)",
        }}
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.2, 0.3, 0.2],
        }}
        transition={{
          duration: 4,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        }}
      />

      {/* Secondary ambient lights */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full"
        style={{
          background: `
            radial-gradient(circle, 
              rgba(255, 215, 0, 0.1) 0%, 
              rgba(212, 175, 55, 0.05) 50%, 
              transparent 100%
            )
          `,
          filter: "blur(60px)",
        }}
        animate={{
          x: [0, 50, 0],
          y: [0, -30, 0],
          scale: [1, 1.2, 1],
          opacity: [0.1, 0.2, 0.1],
        }}
        transition={{
          duration: 8,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        }}
      />

      <motion.div
        className="absolute bottom-1/4 right-1/4 w-48 h-48 rounded-full"
        style={{
          background: `
            radial-gradient(circle, 
              rgba(192, 192, 192, 0.15) 0%, 
              rgba(169, 169, 169, 0.08) 50%, 
              transparent 100%
            )
          `,
          filter: "blur(50px)",
        }}
        animate={{
          x: [0, -40, 0],
          y: [0, 40, 0],
          scale: [1, 1.3, 1],
          opacity: [0.15, 0.25, 0.15],
        }}
        transition={{
          duration: 10,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        }}
      />

      {/* Corner accent lights */}
      <div className="absolute top-0 left-0 w-32 h-32 bg-gradient-to-br from-amber-400/10 to-transparent blur-2xl" />
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-gray-400/10 to-transparent blur-2xl" />
      <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-yellow-400/10 to-transparent blur-2xl" />
      <div className="absolute bottom-0 right-0 w-32 h-32 bg-gradient-to-tl from-amber-300/10 to-transparent blur-2xl" />
    </div>
  )
}
