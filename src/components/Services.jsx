"use client";

import { Monitor, Server, Smartphone, Sparkles, Database, Cloud } from "lucide-react";
import { useCursor } from "../context/CursorContext";
import { motion } from "framer-motion";

const services = [
  {
    icon: <Monitor size={28} />,
    title: "Frontend Development",
    description:
      "Building responsive, performant web applications with React, Next.js, and modern CSS frameworks. Focus on seamless user experiences.",
    tags: ["React", "Next.js", "Tailwind CSS"],
  },
  {
    icon: <Server size={28} />,
    title: "Backend Development",
    description:
      "Designing scalable APIs and server architectures. Expertise in Node.js, Express, and database management for robust applications.",
    tags: ["Node.js", "Express", "REST APIs"],
  },
  {
    icon: <Smartphone size={28} />,
    title: "Responsive Design",
    description:
      "Creating pixel-perfect interfaces that work flawlessly across all devices. Mobile-first approach with accessibility in mind.",
    tags: ["Mobile-First", "Accessibility", "UI/UX"],
  },
  {
    icon: <Database size={28} />,
    title: "Database Architecture",
    description:
      "Designing efficient database schemas and optimizing queries. Experience with both SQL and NoSQL solutions.",
    tags: ["PostgreSQL", "MongoDB", "Redis"],
  },
  {
    icon: <Cloud size={28} />,
    title: "Cloud & DevOps",
    description:
      "Deploying and managing applications on cloud platforms. CI/CD pipelines, containerization, and infrastructure as code.",
    tags: ["AWS", "Docker", "GitHub Actions"],
  },
  {
    icon: <Sparkles size={28} />,
    title: "UI/UX Design",
    description:
      "Crafting intuitive user interfaces with attention to detail. From wireframes to high-fidelity prototypes and design systems.",
    tags: ["Figma", "Prototyping", "Design Systems"],
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

const Services = () => {
  const { textEnter, textLeave } = useCursor();

  return (
    <section id="services" className="py-16 lg:py-20 px-6 relative overflow-hidden scroll-mt-16">
      {/* Section divider */}
      <div className="section-divider mb-12 lg:mb-16" />

      {/* Background accent */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-neon-purple/5 blur-[120px] rounded-full -translate-y-1/2 pointer-events-none" />
      <div className="absolute top-1/3 right-0 w-80 h-80 bg-neon-cyan/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="text-neon-cyan text-xs tracking-[0.3em] uppercase mb-3 block">
            What Clients Get
          </span>
          <h2
            className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight"
            onMouseEnter={textEnter}
            onMouseLeave={textLeave}
          >
            Services <span className="text-gradient-cyan-purple">Built to Sell</span>
          </h2>
          <p className="text-zinc-400 max-w-xl mx-auto text-sm md:text-base font-light">
            I build high-end digital experiences that are designed to look credible,
            feel smooth, and make it easier for clients to choose you.
          </p>
        </div>

        {/* Services Grid */}
        <motion.div 
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          {services.map((service, index) => (
            <motion.div 
              key={index} 
              className="group relative h-full"
              variants={cardVariants}
            >
              <div
                className="h-full p-8 bg-zinc-900/10 backdrop-blur-md border border-white/5 rounded-2xl overflow-hidden transition-all duration-300 hover:border-neon-cyan/20 hover:bg-zinc-900/30 flex flex-col justify-between"
                onMouseEnter={textEnter}
                onMouseLeave={textLeave}
              >
                <div>
                  {/* Icon container */}
                  <div className="relative mb-6 inline-block">
                    <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-gradient-to-br from-neon-cyan/15 to-neon-purple/15 text-neon-cyan group-hover:scale-105 transition-transform duration-300">
                      {service.icon}
                    </div>
                  </div>

                  {/* Content */}
                  <h3 className="text-lg font-semibold text-white mb-2.5 group-hover:text-neon-cyan transition-colors duration-300 tracking-wide">
                    {service.title}
                  </h3>
                  <p className="text-zinc-400 text-xs md:text-sm leading-relaxed mb-6 font-light">
                    {service.description}
                  </p>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mt-auto">
                  {service.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="text-[10px] px-2.5 py-1 bg-white/5 text-zinc-400 rounded-full border border-white/5 group-hover:border-neon-cyan/15 group-hover:text-zinc-300 transition-all duration-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Hover gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-neon-cyan/3 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none rounded-2xl" />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <div className="text-center mt-12">
          <p className="text-zinc-400 text-sm font-light mb-6">
            Need a site that feels like a premium brand experience? Let’s talk.
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-6 py-3 border border-zinc-800 text-xs uppercase tracking-wider font-semibold text-zinc-300 rounded-full hover:border-neon-cyan/50 hover:text-neon-cyan hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
            onMouseEnter={textEnter}
            onMouseLeave={textLeave}
          >
            Start a Conversation
            <span className="text-neon-cyan font-bold">→</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Services;
