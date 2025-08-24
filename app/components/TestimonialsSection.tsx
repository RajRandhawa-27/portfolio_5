"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import Image from "next/image";

interface TestimonialsSectionProps {
  data: any;
}

export default function TestimonialsSection({
  data,
}: TestimonialsSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % data.testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + data.testimonials.length) % data.testimonials.length
    );
  };

  // Don't render if no testimonials
  if (!data.testimonials || data.testimonials.length === 0) {
    return null;
  }

  return (
    <section ref={sectionRef} className="py-32 relative" id="testimonials">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          viewport={{ once: true, margin: "-100px" }}
        >
          {data.title && (
            <h2 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              {data.title}
            </h2>
          )}
          {data.subtitle && (
            <p className="text-xl text-white/70 max-w-3xl mx-auto">
              {data.subtitle}
            </p>
          )}
        </motion.div>

        <div className="relative">
          {/* Main Testimonial */}
          <motion.div
            className="bg-gradient-to-br from-white/5 to-white/[0.02] border border-white/10 rounded-3xl p-8 md:p-12 backdrop-blur-sm"
            key={currentIndex}
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="flex flex-col md:flex-row items-center gap-8">
              {/* Quote Icon */}
              <div className="flex-shrink-0">
                <div className="w-16 h-16 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full flex items-center justify-center">
                  <Quote className="w-8 h-8 text-white" />
                </div>
              </div>

              {/* Content */}
              <div className="flex-1 text-center md:text-left">
                {/* Stars */}
                <div className="flex justify-center md:justify-start space-x-1 mb-6">
                  {[...Array(data.testimonials[currentIndex].rating)].map(
                    (_, i) => (
                      <Star
                        key={i}
                        className="w-5 h-5 fill-yellow-400 text-yellow-400"
                      />
                    )
                  )}
                </div>

                {/* Testimonial Text */}
                <blockquote className="text-xl md:text-2xl text-white/90 leading-relaxed mb-8 italic">
                  "{data.testimonials[currentIndex].content}"
                </blockquote>

                {/* Author Info */}
                <div className="flex items-center justify-center md:justify-start space-x-4">
                  <div className="relative w-16 h-16 rounded-full overflow-hidden">
                    <Image
                      src={
                        data.testimonials[currentIndex].avatar ||
                        "/placeholder.svg"
                      }
                      alt={data.testimonials[currentIndex].name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <div className="text-white font-semibold text-lg">
                      {data.testimonials[currentIndex].name}
                    </div>
                    <div className="text-white/60">
                      {data.testimonials[currentIndex].role}
                    </div>
                    <div className="text-purple-400 text-sm">
                      {data.testimonials[currentIndex].company}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Navigation */}
          {data.testimonials.length > 1 && (
            <div className="flex items-center justify-center space-x-4 mt-8">
              <motion.button
                className="cursor-hover p-3 bg-white/10 border border-white/20 rounded-full hover:bg-white/20 transition-colors"
                onClick={prevTestimonial}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <ChevronLeft className="w-5 h-5 text-white" />
              </motion.button>

              {/* Dots */}
              <div className="flex space-x-2">
                {data.testimonials.map((_: any, index: number) => (
                  <motion.button
                    key={index}
                    className={`w-3 h-3 rounded-full transition-colors ${
                      index === currentIndex
                        ? "bg-purple-500"
                        : "bg-white/20 hover:bg-white/40"
                    }`}
                    onClick={() => setCurrentIndex(index)}
                    whileHover={{ scale: 1.2 }}
                    whileTap={{ scale: 0.8 }}
                  />
                ))}
              </div>

              <motion.button
                className="cursor-hover p-3 bg-white/10 border border-white/20 rounded-full hover:bg-white/20 transition-colors"
                onClick={nextTestimonial}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <ChevronRight className="w-5 h-5 text-white" />
              </motion.button>
            </div>
          )}
        </div>

        {/* Client Logos */}
        <motion.div
          className="mt-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <p className="text-center text-white/60 mb-8">
            Trusted by leading companies
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
            {data.testimonials.map((testimonial: any) => (
              <div
                key={testimonial.company}
                className="text-white/40 text-lg font-semibold"
              >
                {testimonial.company}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
