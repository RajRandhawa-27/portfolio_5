"use client"

import { motion } from "framer-motion"

export default function ParticleSystem() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Floating luxury particles */}
      {[...Array(30)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            width: Math.random() * 4 + 1,
            height: Math.random() * 4 + 1,
            background:
              i % 3 === 0
                ? "linear-gradient(45deg, #FFD700, #FFA500)"
                : i % 3 === 1
                  ? "linear-gradient(45deg, #C0C0C0, #E5E5E5)"
                  : "linear-gradient(45deg, #DAA520, #B8860B)",
            boxShadow:
              i % 3 === 0
                ? "0 0 10px rgba(255, 215, 0, 0.5)"
                : i % 3 === 1
                  ? "0 0 8px rgba(192, 192, 192, 0.4)"
                  : "0 0 6px rgba(218, 165, 32, 0.3)",
          }}
          animate={{
            y: [0, -100 - Math.random() * 100, 0],
            x: [0, Math.random() * 50 - 25, 0],
            opacity: [0, 1, 0],
            scale: [0, 1, 0],
            rotate: [0, 360],
          }}
          transition={{
            duration: 4 + Math.random() * 4,
            repeat: Number.POSITIVE_INFINITY,
            delay: Math.random() * 3,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Elegant geometric shapes */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={`geo-${i}`}
          className="absolute border rounded-lg"
          style={{
            left: `${15 + i * 12}%`,
            top: `${10 + i * 10}%`,
            width: 60 + Math.random() * 40,
            height: 60 + Math.random() * 40,
            borderColor: i % 2 === 0 ? "rgba(255, 215, 0, 0.2)" : "rgba(192, 192, 192, 0.15)",
            borderWidth: 1,
          }}
          animate={{
            rotate: [0, 360],
            scale: [1, 1.1, 1],
            opacity: [0.1, 0.3, 0.1],
          }}
          transition={{
            duration: 20 + i * 3,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
          }}
        />
      ))}

      {/* Luxury sparkles */}
      {[...Array(15)].map((_, i) => (
        <motion.div
          key={`sparkle-${i}`}
          className="absolute"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            scale: [0, 1, 0],
            rotate: [0, 180, 360],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 2,
            repeat: Number.POSITIVE_INFINITY,
            delay: Math.random() * 4,
            ease: "easeInOut",
          }}
        >
          <div className="w-2 h-2 bg-gradient-to-r from-amber-400 to-yellow-300 transform rotate-45 shadow-lg shadow-amber-400/50" />
        </motion.div>
      ))}
    </div>
  )
}
