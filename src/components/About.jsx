"use client";

import { Code2, Palette, Rocket, Coffee } from "lucide-react";
import { useCursor } from "../context/CursorContext";
import { motion } from "framer-motion";

const About = () => {
  const { textEnter, textLeave } = useCursor();

  const highlights = [
    { icon: <Code2 size={20} />, value: "5+", label: "Years Experience" },
    { icon: <Rocket size={20} />, value: "50+", label: "Projects Completed" },
    { icon: <Palette size={20} />, value: "30+", label: "Happy Clients" },
    { icon: <Coffee size={20} />, value: "∞", label: "Cups of Coffee" },
  ];

  return (
    <section id="about" className="py-16 lg:py-20 px-6 relative overflow-hidden scroll-mt-16">
      {/* Section divider */}
      <div className="section-divider mb-12 lg:mb-16" />

      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="text-neon-cyan text-xs tracking-[0.3em] uppercase mb-3 block">
            Get to know me
          </span>
          <h2
            className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight"
            onMouseEnter={textEnter}
            onMouseLeave={textLeave}
          >
            About <span className="text-gradient-cyan-purple">Me</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Text Content */}
          <motion.div 
            className="space-y-6"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-base md:text-lg text-zinc-300 leading-relaxed font-light">
              I&apos;m a passionate{" "}
              <span className="text-white font-medium">Full Stack &amp; Shopify Developer</span>{" "}
              based in India, with a deep love for creating digital experiences and e-commerce
              storefronts that are not just functional, but built to convert.
            </p>

            <p className="text-zinc-400 text-sm md:text-base leading-relaxed font-light">
              With expertise spanning from intuitive frontend interfaces to robust backend
              architectures, I bring ideas to life through clean code and thoughtful design.
              I believe in the power of technology to solve real problems and create meaningful
              connections.
            </p>

            <p className="text-zinc-400 text-sm md:text-base leading-relaxed font-light">
              When I&apos;m not coding, you&apos;ll find me exploring new technologies, contributing to
              open-source projects, or sharing knowledge with the developer community.
              I&apos;m always eager to take on new challenges and collaborate on exciting projects.
            </p>

            {/* Tech Stack Pills */}
            <div className="pt-4">
              <p className="text-zinc-500 text-xs font-semibold mb-3 uppercase tracking-wider">
                Currently working with
              </p>
              <div className="flex flex-wrap gap-2">
                {["Shopify", "Liquid", "React", "Next.js", "TypeScript", "Node.js", "Tailwind", "PostgreSQL"].map(
                  (tech) => (
                    <span
                      key={tech}
                      className="px-3.5 py-1.5 text-xs bg-white/5 border border-white/10 rounded-full text-zinc-300 hover:border-neon-cyan/50 hover:text-neon-cyan transition-all duration-300"
                    >
                      {tech}
                    </span>
                  )
                )}
              </div>
            </div>
          </motion.div>

          {/* Right - Stats */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4">
              {highlights.map((item, index) => (
                <div
                  key={index}
                  className="group relative p-6 bg-zinc-900/20 border border-white/5 rounded-2xl overflow-hidden hover:border-neon-cyan/20 transition-all duration-300"
                  onMouseEnter={textEnter}
                  onMouseLeave={textLeave}
                >
                  <div className="relative z-10">
                    <div className="text-neon-cyan mb-3 group-hover:scale-105 transition-transform duration-300">
                      {item.icon}
                    </div>
                    <div className="text-3xl font-bold text-white mb-0.5 tracking-tight">
                      {item.value}
                    </div>
                    <div className="text-xs text-zinc-500 font-medium tracking-wide uppercase">{item.label}</div>
                  </div>
                  {/* Hover Background Glow */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-neon-cyan/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              ))}
            </div>

            {/* Quote Card */}
            <div className="mt-6 p-6 bg-gradient-to-br from-neon-purple/5 to-neon-cyan/5 border border-white/5 rounded-2xl relative overflow-hidden">
              <div className="absolute -right-6 -bottom-6 w-24 h-24 bg-neon-cyan/5 rounded-full blur-xl pointer-events-none" />
              <blockquote className="text-zinc-300 italic font-light text-sm">
                &ldquo;The best way to predict the future is to create it.&rdquo;
              </blockquote>
              <p className="text-zinc-500 text-xs mt-2 font-medium tracking-wider uppercase">— My Development Philosophy</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
