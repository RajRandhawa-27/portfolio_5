"use client";

import type React from "react";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Mail, Send } from "lucide-react";

interface ContactSectionProps {
  data: any;
}

interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
  budget: string;
}

export default function ContactSection({ data }: ContactSectionProps) {
  const [isMounted, setIsMounted] = useState(false);
  const [formData, setFormData] = useState<ContactFormData>({
    name: "",
    email: "",
    subject: "",
    message: "",
    budget: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  // Ensure component is mounted before using scroll animations
  useEffect(() => {
    setIsMounted(true);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Create email with form data
    const emailSubject = encodeURIComponent(
      formData.subject || "Project Inquiry"
    );
    const emailBody = encodeURIComponent(`
Name: ${formData.name}
Email: ${formData.email}
Budget: ${formData.budget}

Message:
${formData.message}
    `);

    // Open email client with pre-filled data
    const toEmail = data.email || "";
    const mailtoLink = `mailto:${toEmail}?subject=${emailSubject}&body=${emailBody}`;
    window.open(mailtoLink);

    // Reset form
    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
      budget: "",
    });

    setIsSubmitting(false);
  };

  // Don't render animations until component is mounted
  if (!isMounted) {
    return (
      <section id="contact" className="py-32 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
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
          </div>
          {/* Rest of the static content */}
        </div>
      </section>
    );
  }

  return (
    <section id="contact" className="py-32 relative">
      <div className="max-w-7xl mx-auto px-6">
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

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Method */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            viewport={{ once: true, margin: "-100px" }}
          >
            <h3 className="text-3xl font-bold text-white mb-8">Get In Touch</h3>

            <div className="space-y-6">
              <motion.div
                className="cursor-hover group p-6 bg-gradient-to-br from-white/5 to-white/[0.02] border border-white/10 rounded-2xl backdrop-blur-sm hover:border-purple-500/30 transition-all duration-500"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                viewport={{ once: true, margin: "-50px" }}
                whileHover={{ y: -5, scale: 1.02 }}
              >
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-white font-semibold text-lg">Email</h4>
                    <p className="text-purple-400 font-medium">{data.email}</p>
                  </div>
                  <motion.a
                    href={`mailto:${data.email}`}
                    className="px-4 py-2 bg-white/10 text-white text-sm rounded-lg hover:bg-white/20 transition-colors"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Send Email
                  </motion.a>
                </div>
              </motion.div>
            </div>

            {/* Static Additional Info */}
            <motion.div
              className="p-6 bg-gradient-to-br from-purple-600/10 to-blue-600/10 border border-purple-500/20 rounded-2xl"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true, margin: "-50px" }}
            >
              <div className="flex items-start space-x-4">
                <Mail className="w-6 h-6 text-purple-400 mt-1" />
                <div>
                  <h4 className="text-white font-semibold mb-2">
                    Quick Response
                  </h4>
                  <p className="text-white/70 text-sm leading-relaxed">
                    I typically respond to all inquiries within 24 hours. For
                    urgent projects, feel free to email directly.
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Contact Form */}
          {data.showForm && (
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{
                duration: 0.8,
                delay: 0.2,
                ease: [0.76, 0, 0.24, 1],
              }}
              viewport={{ once: true, margin: "-100px" }}
            >
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-white/80 text-sm font-medium mb-2"
                    >
                      Full Name *
                    </label>
                    <input
                      id="name"
                      type="text"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-purple-500/50 focus:bg-white/10 transition-all duration-300"
                      placeholder="John Doe"
                      required
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-white/80 text-sm font-medium mb-2"
                    >
                      Email Address *
                    </label>
                    <input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-purple-500/50 focus:bg-white/10 transition-all duration-300"
                      placeholder="john@example.com"
                      required
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="subject"
                      className="block text-white/80 text-sm font-medium mb-2"
                    >
                      Subject *
                    </label>
                    <input
                      id="subject"
                      type="text"
                      value={formData.subject}
                      onChange={(e) =>
                        setFormData({ ...formData, subject: e.target.value })
                      }
                      className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-purple-500/50 focus:bg-white/10 transition-all duration-300"
                      placeholder="Project Discussion"
                      required
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="budget"
                      className="block text-white/80 text-sm font-medium mb-2"
                    >
                      Budget Range
                    </label>
                    <select
                      id="budget"
                      value={formData.budget}
                      onChange={(e) =>
                        setFormData({ ...formData, budget: e.target.value })
                      }
                      className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white focus:outline-none focus:border-purple-500/50 focus:bg-white/10 transition-all duration-300"
                    >
                      <option value="" className="bg-slate-900">
                        Select budget
                      </option>
                      <option value="5k-10k" className="bg-slate-900">
                        $5k - $10k
                      </option>
                      <option value="10k-25k" className="bg-slate-900">
                        $10k - $25k
                      </option>
                      <option value="25k-50k" className="bg-slate-900">
                        $25k - $50k
                      </option>
                      <option value="50k+" className="bg-slate-900">
                        $50k+
                      </option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-white/80 text-sm font-medium mb-2"
                  >
                    Project Details *
                  </label>
                  <textarea
                    id="message"
                    rows={6}
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-purple-500/50 focus:bg-white/10 transition-all duration-300 resize-none"
                    placeholder="Tell me about your project, goals, and timeline..."
                    required
                  />
                </div>

                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  className="cursor-hover w-full px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl font-semibold text-lg relative overflow-hidden disabled:opacity-50 disabled:cursor-not-allowed"
                  whileHover={{
                    scale: isSubmitting ? 1 : 1.02,
                    y: isSubmitting ? 0 : -2,
                  }}
                  whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
                >
                  <span className="relative z-10 flex items-center justify-center space-x-2">
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5" />
                        <span>Send Message</span>
                      </>
                    )}
                  </span>
                  {!isSubmitting && (
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600"
                      initial={{ x: "100%" }}
                      whileHover={{ x: "0%" }}
                      transition={{ duration: 0.3 }}
                    />
                  )}
                </motion.button>
              </form>

              <motion.p
                className="text-white/60 text-sm mt-6 text-center"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                viewport={{ once: true, margin: "-50px" }}
              >
                By submitting this form, you agree to our privacy policy and
                terms of service.
              </motion.p>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
