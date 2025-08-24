"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

interface AboutSectionProps {
  data: any;
}

export default function AboutSection({ data }: AboutSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section ref={sectionRef} id="about" className="py-32 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            viewport={{ once: true, margin: "-100px" }}
          >
            {data.title && (
              <h2 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                {data.title}
              </h2>
            )}

            {data.subtitle && (
              <p className="text-xl text-white/70">{data.subtitle}</p>
            )}

            {data.content && (
              <div className="space-y-6 text-lg text-white/70 leading-relaxed">
                <p>{data.content}</p>
              </div>
            )}

            <motion.a
              href="#contact"
              className="cursor-hover px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full font-semibold text-lg inline-block"
              whileHover={{ scale: 1.05, y: -5 }}
              whileTap={{ scale: 0.95 }}
            >
              Contact Me
            </motion.a>
          </motion.div>

          {/* Right Content */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.76, 0, 0.24, 1] }}
            viewport={{ once: true, margin: "-100px" }}
          >
            {/* Profile Image */}
            {data.image && (
              <div className="relative">
                <div className="relative w-80 h-80 mx-auto rounded-3xl overflow-hidden">
                  <Image
                    src={data.image}
                    alt="Profile"
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-purple-600/20 to-transparent" />
                </div>
                <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full blur-xl opacity-60" />
                <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-gradient-to-r from-pink-600 to-purple-600 rounded-full blur-xl opacity-40" />
              </div>
            )}

            {/* Stats */}
            {data.stats && data.stats.length > 0 && (
              <div className="grid grid-cols-2 gap-6">
                {data.stats.map((stat: any, index: number) => {
                  return (
                    <motion.div
                      key={stat.label}
                      className="text-center p-6 bg-gradient-to-br from-white/5 to-white/[0.02] border border-white/10 rounded-2xl backdrop-blur-sm"
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      viewport={{ once: true, margin: "-50px" }}
                    >
                      <div className="text-3xl font-bold text-white mb-2">
                        {stat.value}
                      </div>
                      <div className="text-white/70 text-sm">{stat.label}</div>
                    </motion.div>
                  );
                })}
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
