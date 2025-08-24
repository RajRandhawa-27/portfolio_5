"use client"

import { motion, type MotionValue } from "framer-motion"

interface ScrollProgressProps {
  progress: MotionValue<number>
}

export default function ScrollProgress({ progress }: ScrollProgressProps) {
  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 origin-left z-50"
      style={{ scaleX: progress }}
    />
  )
}
