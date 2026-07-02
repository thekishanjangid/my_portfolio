"use client";

import { ExternalLink, Github, ArrowUpRight } from "lucide-react";
import { useCursor } from "../context/CursorContext";
import { motion } from "framer-motion";
import Image from "next/image";

const projects = [
  {
    title: "Neha Enterprises",
    description:
      "A premium Next.js e-commerce storefront for industrial machinery and supplies, featuring dynamic process timelines, responsive UI layouts, and automated components.",
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    image: "/projects/nehaenterprises.png",
    featured: true,
    live: "https://www.nehaenterprises.store/",
  },
  {
    title: "Dhandhara Developers",
    description:
      "An elite, high-performance web presence showcasing ultra-luxury residential real estate and modern architectural landmarks for visionary investors.",
    tech: ["Next.js", "React", "Framer Motion", "Tailwind CSS"],
    image: "/projects/dhandhara.png",
    featured: true,
    live: "https://dhandhara-developers-project.vercel.app/",
  },
  {
    title: "Leedsphere",
    description:
      "A collaborative workspace platform for design and engineering teams to consolidate messages, Figmas, and async critique threads in a unified flow.",
    tech: ["React", "Node.js", "Figma API", "Tailwind CSS"],
    image: "/projects/leedsphere.png",
    featured: false,
    live: "https://www.leedsphere.com/",
  },
  {
    title: "Crivient",
    description:
      "A modern CRM dashboard designed for growing businesses to manage sales pipelines, organize customer data, and track real-time analytics.",
    tech: ["React", "Express", "Node.js", "MongoDB"],
    image: "/projects/crivient.png",
    featured: false,
    live: "https://www.crivient.com/",
  },
];

const Projects = () => {
  const { textEnter, textLeave } = useCursor();

  return (
    <section id="projects" className="py-24 lg:py-32 px-6 relative overflow-hidden">
      {/* Section divider */}
      <div className="section-divider mb-20" />

      {/* Background Elements */}
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-neon-cyan/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-neon-cyan text-xs tracking-[0.3em] uppercase mb-3 block">
            Proof of Work
          </span>
          <h2
            className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight"
            onMouseEnter={textEnter}
            onMouseLeave={textLeave}
          >
            Selected <span className="text-gradient-cyan-purple">Projects</span>
          </h2>
          <p className="text-zinc-400 max-w-xl mx-auto text-sm md:text-base font-light">
            A selection of custom web systems and modern platforms built for businesses and startup teams.
          </p>
        </div>

        {/* Featured Projects - Large Cards */}
        <div className="space-y-12 mb-12">
          {projects
            .filter((p) => p.featured)
            .map((project, index) => (
              <motion.div 
                key={index} 
                className="group relative"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
              >
                <div
                  className={`grid lg:grid-cols-2 gap-8 p-6 lg:p-8 bg-zinc-900/10 backdrop-blur-md border border-white/5 rounded-3xl overflow-hidden hover:border-neon-cyan/20 transition-all duration-500`}
                >
                  {/* Project Preview */}
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`relative h-56 lg:h-auto rounded-2xl overflow-hidden min-h-[220px] block ${
                      index % 2 === 1 ? "lg:order-2" : ""
                    }`}
                    onMouseEnter={textEnter}
                    onMouseLeave={textLeave}
                  >
                    {project.image.startsWith("linear-gradient") ? (
                      <div
                        className="absolute inset-0 group-hover:scale-105 transition-transform duration-700"
                        style={{ background: project.image }}
                      />
                    ) : (
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="absolute inset-0 w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                      />
                    )}
                    {/* Overlay Pattern */}
                    <div className="absolute inset-0 opacity-20">
                      <div
                        className="w-full h-full"
                        style={{
                          backgroundImage: `radial-gradient(circle at 2px 2px, rgba(255,255,255,0.15) 1px, transparent 0)`,
                          backgroundSize: "24px 24px",
                        }}
                      />
                    </div>
                    {/* Project Title Overlay */}
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <span className="text-3xl font-black text-white/5 tracking-widest uppercase">
                        {project.title.split(" ")[0]}
                      </span>
                    </div>
                    {/* Hover overlay */}
                    <div className="absolute inset-0 bg-neon-cyan/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                  </a>

                  {/* Project Info */}
                  <div
                    className={`flex flex-col justify-center py-4 ${
                      index % 2 === 1 ? "lg:order-1" : ""
                    }`}
                  >
                    <div className="flex items-center gap-2 mb-3">
                      <span className="px-3 py-1 text-[10px] uppercase font-bold tracking-wider bg-neon-cyan/10 text-neon-cyan rounded-full border border-neon-cyan/15">
                        Featured Project
                      </span>
                    </div>
                    <h3
                      className="text-2xl font-bold text-white mb-3 group-hover:text-neon-cyan transition-colors duration-300 tracking-tight"
                      onMouseEnter={textEnter}
                      onMouseLeave={textLeave}
                    >
                      <a href={project.live} target="_blank" rel="noopener noreferrer">
                        {project.title}
                      </a>
                    </h3>
                    <p className="text-zinc-400 text-sm leading-relaxed mb-6 font-light">
                      {project.description}
                    </p>

                    {/* Tech Stack */}
                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="px-3 py-1 text-xs bg-white/5 text-zinc-400 rounded-lg border border-white/5"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    {/* Links */}
                    <div className="flex gap-4">
                      {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1.5 text-xs uppercase tracking-wider font-semibold text-zinc-300 hover:text-neon-cyan transition-colors group/link"
                          onMouseEnter={textEnter}
                          onMouseLeave={textLeave}
                        >
                          <ExternalLink size={14} />
                          Visit Website
                          <ArrowUpRight
                            size={12}
                            className="opacity-0 group-hover/link:opacity-100 -translate-x-1 translate-y-1 group-hover/link:translate-x-0 group-hover/link:translate-y-0 transition-all"
                          />
                        </a>
                      )}
                      {project.repo && project.repo !== "#" && (
                        <a
                          href={project.repo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1.5 text-xs uppercase tracking-wider font-semibold text-zinc-300 hover:text-neon-cyan transition-colors group/link"
                          onMouseEnter={textEnter}
                          onMouseLeave={textLeave}
                        >
                          <Github size={14} />
                          Source Code
                          <ArrowUpRight
                            size={12}
                            className="opacity-0 group-hover/link:opacity-100 -translate-x-1 translate-y-1 group-hover/link:translate-x-0 group-hover/link:translate-y-0 transition-all"
                          />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
        </div>

        {/* Other Projects - Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {projects
            .filter((p) => !p.featured)
            .map((project, index) => (
              <motion.div 
                key={index} 
                className="group h-full"
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="h-full p-6 bg-zinc-900/10 backdrop-blur-md border border-white/5 rounded-2xl hover:border-neon-cyan/20 transition-all duration-300 flex flex-col justify-between">
                  <div>
                    {/* Mini Preview */}
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="h-32 rounded-xl mb-5 overflow-hidden relative block"
                      onMouseEnter={textEnter}
                      onMouseLeave={textLeave}
                    >
                      {project.image.startsWith("linear-gradient") ? (
                        <div
                          className="absolute inset-0 group-hover:scale-105 transition-transform duration-700"
                          style={{ background: project.image }}
                        />
                      ) : (
                        <Image
                          src={project.image}
                          alt={project.title}
                          fill
                          sizes="(max-width: 768px) 100vw, 50vw"
                          className="absolute inset-0 w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                        />
                      )}
                      <div className="absolute inset-0 opacity-15">
                        <div
                          className="w-full h-full"
                          style={{
                            backgroundImage: `radial-gradient(circle at 2px 2px, rgba(255,255,255,0.15) 1px, transparent 0)`,
                            backgroundSize: "16px 16px",
                          }}
                        />
                      </div>
                      <div className="w-full h-full flex items-center justify-center relative z-10">
                        <span className="text-[10px] font-bold text-white/5 uppercase tracking-widest">
                          Preview
                        </span>
                      </div>
                    </a>

                    <h3
                      className="text-lg font-semibold text-white mb-2 group-hover:text-neon-cyan transition-colors duration-300 tracking-wide"
                      onMouseEnter={textEnter}
                      onMouseLeave={textLeave}
                    >
                      <a href={project.live} target="_blank" rel="noopener noreferrer">
                        {project.title}
                      </a>
                    </h3>
                    <p className="text-zinc-400 text-xs md:text-sm leading-relaxed mb-4 font-light">
                      {project.description}
                    </p>
                  </div>

                  <div>
                    <div className="flex flex-wrap gap-1.5 mb-5">
                      {project.tech.slice(0, 3).map((t) => (
                        <span
                          key={t}
                          className="px-2.5 py-1 text-[10px] bg-white/5 text-zinc-500 rounded border border-white/5"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="flex gap-4">
                      {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs uppercase tracking-wider font-semibold text-zinc-400 hover:text-neon-cyan transition-colors"
                          onMouseEnter={textEnter}
                          onMouseLeave={textLeave}
                        >
                          Visit Website →
                        </a>
                      )}
                      {project.repo && project.repo !== "#" && (
                        <a
                          href={project.repo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs uppercase tracking-wider font-semibold text-zinc-400 hover:text-neon-cyan transition-colors"
                          onMouseEnter={textEnter}
                          onMouseLeave={textLeave}
                        >
                          Source →
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
        </div>

        {/* View All CTA */}
        <div className="text-center mt-16">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 border border-zinc-800 text-xs uppercase tracking-wider font-semibold text-zinc-300 rounded-full hover:border-neon-cyan hover:text-neon-cyan hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
            onMouseEnter={textEnter}
            onMouseLeave={textLeave}
          >
            <Github size={16} />
            View Everything on GitHub
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;
