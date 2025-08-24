"use client"

import { motion } from "framer-motion"

export default function Footer() {
  return (
    <footer className="py-16 border-t border-white/10">
      <div className="max-w-screen-xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <motion.div
            className="text-xl font-light tracking-wider mb-8 md:mb-0"
            whileHover={{ opacity: 0.8 }}
            transition={{ duration: 0.3 }}
          >
            STUDIO
          </motion.div>

          <div className="flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-8">
            <p className="text-white/60 text-sm">© {new Date().getFullYear()} Studio. All rights reserved.</p>

            <div className="flex space-x-6">
              <motion.a
                href="#"
                className="interactive text-sm text-white/60"
                whileHover={{ color: "rgba(255, 255, 255, 1)" }}
                transition={{ duration: 0.3 }}
              >
                Privacy
              </motion.a>
              <motion.a
                href="#"
                className="interactive text-sm text-white/60"
                whileHover={{ color: "rgba(255, 255, 255, 1)" }}
                transition={{ duration: 0.3 }}
              >
                Terms
              </motion.a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
