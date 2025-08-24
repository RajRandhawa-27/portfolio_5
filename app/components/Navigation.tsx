"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import {
  heroData,
  servicesData,
  projectsData,
  aboutData,
  testimonialsData,
  contactData,
} from "../../data";

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Static navigation items - these are always available
  const staticNavItems = [
    { id: "home", label: "Home", data: heroData },
    { id: "services", label: "Services", data: servicesData },
    { id: "projects", label: "Projects", data: projectsData },
    { id: "about", label: "About", data: aboutData },
    { id: "testimonials", label: "Testimonials", data: testimonialsData },
    { id: "contact", label: "Contact", data: contactData },
  ];

  // Filter nav items based on isRequired from their respective data files
  const visibleNavItems = staticNavItems.filter((item) => {
    return item.data.isRequired === true;
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleHireMeClick = () => {
    const emailSubject = encodeURIComponent(
      "Hiring Inquiry - Portfolio Contact"
    );
    const emailBody = encodeURIComponent(`
Hello,

I came across your portfolio and I'm interested in discussing potential work opportunities with you.

I would like to learn more about your services and discuss how we might work together on a project.

Please let me know your availability and rates.

Best regards,
[Your Name]
    `);

    // Use email from contact data if available, otherwise leave blank
    const toEmail = contactData.email || "";
    const mailtoLink = `mailto:${toEmail}?subject=${emailSubject}&body=${emailBody}`;
    window.open(mailtoLink);
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "py-4 bg-slate-950/80 backdrop-blur-xl border-b border-white/10"
            : "py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <motion.div
            className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent"
            whileHover={{ scale: 1.05 }}
          >
            {heroData.name}
          </motion.div>

          <div className="hidden md:flex items-center space-x-12">
            {visibleNavItems.map((item) => (
              <motion.a
                key={item.id}
                href={`#${item.id}`}
                className="cursor-hover relative text-sm font-medium text-white/80 hover:text-white transition-colors"
                whileHover={{ y: -2 }}
              >
                {item.label}
              </motion.a>
            ))}
          </div>

          <motion.button
            className="cursor-hover hidden md:block px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full text-sm font-medium"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleHireMeClick}
          >
            Hire Me
          </motion.button>

          <motion.button
            className="md:hidden"
            onClick={() => setIsOpen(!isOpen)}
            whileTap={{ scale: 0.95 }}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </motion.button>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 bg-slate-950 z-40 md:hidden"
          >
            <div className="flex flex-col items-center justify-center h-full space-y-8">
              {visibleNavItems.map((item, index) => (
                <motion.a
                  key={item.id}
                  href={`#${item.id}`}
                  className="text-3xl font-light text-white/80 hover:text-white"
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  onClick={() => setIsOpen(false)}
                >
                  {item.label}
                </motion.a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
