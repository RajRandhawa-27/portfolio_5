"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Navigation from "./components/Navigation";
import HeroSection from "./components/HeroSection";
import ServicesSection from "./components/ServicesSection";
import ProjectsSection from "./components/ProjectsSection";
import AboutSection from "./components/AboutSection";
import TestimonialsSection from "./components/TestimonialsSection";
import ContactSection from "./components/ContactSection";
import {
  heroData,
  servicesData,
  projectsData,
  aboutData,
  testimonialsData,
  contactData,
} from "../data";
import { shouldRenderComponent } from "../data/utils";

export default function Home() {
  const [isMounted, setIsMounted] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    setIsMounted(true);

    const handleScroll = () => {
      const totalHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = (window.scrollY / totalHeight) * 100;
      setScrollProgress(progress);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!isMounted) {
    return (
      <div className="min-h-screen bg-slate-950">
        <div className="max-w-7xl mx-auto px-6 py-32">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-white">Loading...</h1>
          </div>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-slate-950 relative">
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-600 to-blue-600 z-50"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* Navigation */}
      <Navigation />

      {/* Hero Section */}
      {shouldRenderComponent(heroData.isRequired, heroData) && (
        <HeroSection data={heroData} />
      )}

      {/* Services Section */}
      {shouldRenderComponent(servicesData.isRequired, servicesData) && (
        <ServicesSection data={servicesData} />
      )}

      {/* Projects Section */}
      {shouldRenderComponent(projectsData.isRequired, projectsData) && (
        <ProjectsSection data={projectsData} />
      )}

      {/* About Section */}
      {shouldRenderComponent(aboutData.isRequired, aboutData) && (
        <AboutSection data={aboutData} />
      )}

      {/* Testimonials Section */}
      {shouldRenderComponent(testimonialsData.isRequired, testimonialsData) && (
        <TestimonialsSection data={testimonialsData} />
      )}

      {/* Contact Section */}
      {shouldRenderComponent(contactData.isRequired, contactData) && (
        <ContactSection data={contactData} />
      )}
    </main>
  );
}
