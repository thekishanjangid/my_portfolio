"use client";

import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import About from '../components/About';
import Services from '../components/Services';
import Skills from '../components/Skills';
import Projects from '../components/Projects';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import CustomCursor from '../components/CustomCursor';
import CanvasBackground from '../components/CanvasBackground';

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-x-hidden selection:bg-neon-cyan/30 selection:text-white">
      {/* High Performance 2D Canvas Background */}
      <CanvasBackground />

      {/* Interactive Elements */}
      <CustomCursor />
      
      {/* Site Header */}
      <Navbar />

      {/* Portfolio Content Sections */}
      <Hero />
      <About />
      <Services />
      <Skills />
      <Projects />
      <Contact />
      
      {/* Site Footer */}
      <Footer />
    </main>
  );
}
