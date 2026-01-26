import { ExternalLink, Github, ArrowUpRight } from "lucide-react";
import { useCursor } from "../context/CursorContext";

const projects = [
  {
    title: "E-Commerce Platform",
    description:
      "A full-featured online store with real-time inventory management, secure payments, and an intuitive admin dashboard for complete business control.",
    tech: ["Next.js", "Stripe", "PostgreSQL", "Tailwind CSS"],
    image: "linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)",
    featured: true,
    live: "#",
    repo: "#",
  },
  {
    title: "Project Management Suite",
    description:
      "Collaborative workspace with real-time updates, kanban boards, time tracking, and team analytics. Built for modern distributed teams.",
    tech: ["React", "Node.js", "Socket.io", "MongoDB"],
    image: "linear-gradient(135deg, #0f0f23 0%, #1a0a2e 50%, #2d1b4e 100%)",
    featured: true,
    live: "#",
    repo: "#",
  },
  {
    title: "AI Content Generator",
    description:
      "Smart writing assistant powered by GPT-4, featuring templates, SEO optimization, and multi-language support for content creators.",
    tech: ["React", "OpenAI API", "Express", "Redis"],
    image: "linear-gradient(135deg, #0a1628 0%, #1a2744 50%, #0f3460 100%)",
    featured: false,
    live: "#",
    repo: "#",
  },
  {
    title: "Finance Dashboard",
    description:
      "Personal finance tracker with beautiful data visualizations, budget planning, and investment portfolio management features.",
    tech: ["Next.js", "D3.js", "Plaid API", "Prisma"],
    image: "linear-gradient(135deg, #1a0a1a 0%, #2d1b3d 50%, #1a1a2e 100%)",
    featured: false,
    live: "#",
    repo: "#",
  },
];

const Projects = () => {
  const { textEnter, textLeave } = useCursor();

  return (
    <section id="projects" className="py-24 lg:py-32 px-4 relative overflow-hidden">
      {/* Section divider */}
      <div className="section-divider mb-20" />

      {/* Background Elements */}
      <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-neon-cyan/5 blur-[150px] rounded-full" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-neon-cyan text-sm tracking-[0.3em] uppercase mb-4 block">
            My Work
          </span>
          <h2
            className="text-4xl md:text-5xl font-bold text-white mb-4"
            onMouseEnter={textEnter}
            onMouseLeave={textLeave}
          >
            Featured <span className="text-gradient-cyan-purple">Projects</span>
          </h2>
          <p className="text-zinc-400 max-w-xl mx-auto">
            A selection of projects that showcase my skills and passion for building great products.
          </p>
        </div>

        {/* Featured Projects - Large Cards */}
        <div className="space-y-8 mb-12">
          {projects
            .filter((p) => p.featured)
            .map((project, index) => (
              <div key={index} className="group relative">
                <div
                  className={`grid lg:grid-cols-2 gap-8 p-6 lg:p-8 bg-zinc-900/30 backdrop-blur-sm border border-zinc-800/50 rounded-3xl overflow-hidden hover:border-neon-cyan/20 transition-all duration-300 ${
                    index % 2 === 1 ? "lg:flex-row-reverse" : ""
                  }`}
                >
                  {/* Project Preview */}
                  <div
                    className={`relative h-64 lg:h-auto rounded-2xl overflow-hidden ${
                      index % 2 === 1 ? "lg:order-2" : ""
                    }`}
                  >
                    <div
                      className="absolute inset-0 group-hover:scale-105 transition-transform duration-500"
                      style={{ background: project.image }}
                    />
                    {/* Overlay Pattern */}
                    <div className="absolute inset-0 opacity-30">
                      <div
                        className="w-full h-full"
                        style={{
                          backgroundImage: `radial-gradient(circle at 2px 2px, rgba(255,255,255,0.1) 1px, transparent 0)`,
                          backgroundSize: "32px 32px",
                        }}
                      />
                    </div>
                    {/* Project Title Overlay */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-2xl font-bold text-white/20 tracking-wider uppercase">
                        {project.title.split(" ")[0]}
                      </span>
                    </div>
                    {/* Hover overlay */}
                    <div className="absolute inset-0 bg-neon-cyan/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>

                  {/* Project Info */}
                  <div
                    className={`flex flex-col justify-center ${
                      index % 2 === 1 ? "lg:order-1" : ""
                    }`}
                  >
                    <div className="flex items-center gap-2 mb-4">
                      <span className="px-3 py-1 text-xs bg-neon-cyan/10 text-neon-cyan rounded-full border border-neon-cyan/20">
                        Featured
                      </span>
                    </div>
                    <h3
                      className="text-2xl lg:text-3xl font-bold text-white mb-4 group-hover:text-neon-cyan transition-colors duration-300"
                      onMouseEnter={textEnter}
                      onMouseLeave={textLeave}
                    >
                      {project.title}
                    </h3>
                    <p className="text-zinc-400 leading-relaxed mb-6">
                      {project.description}
                    </p>

                    {/* Tech Stack */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="px-3 py-1.5 text-xs bg-white/5 text-zinc-400 rounded-lg border border-white/5"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    {/* Links */}
                    <div className="flex gap-4">
                      <a
                        href={project.live}
                        className="flex items-center gap-2 text-sm text-zinc-300 hover:text-neon-cyan transition-colors group/link"
                        onMouseEnter={textEnter}
                        onMouseLeave={textLeave}
                      >
                        <ExternalLink size={16} />
                        Live Demo
                        <ArrowUpRight
                          size={14}
                          className="opacity-0 group-hover/link:opacity-100 transition-opacity"
                        />
                      </a>
                      <a
                        href={project.repo}
                        className="flex items-center gap-2 text-sm text-zinc-300 hover:text-neon-cyan transition-colors group/link"
                        onMouseEnter={textEnter}
                        onMouseLeave={textLeave}
                      >
                        <Github size={16} />
                        Source Code
                        <ArrowUpRight
                          size={14}
                          className="opacity-0 group-hover/link:opacity-100 transition-opacity"
                        />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
        </div>

        {/* Other Projects - Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {projects
            .filter((p) => !p.featured)
            .map((project, index) => (
              <div key={index} className="group">
                <div className="h-full p-6 bg-zinc-900/30 backdrop-blur-sm border border-zinc-800/50 rounded-2xl hover:border-neon-cyan/20 transition-all duration-300">
                  {/* Mini Preview */}
                  <div
                    className="h-32 rounded-xl mb-5 overflow-hidden"
                    style={{ background: project.image }}
                  >
                    <div className="w-full h-full flex items-center justify-center">
                      <span className="text-sm font-medium text-white/10 uppercase tracking-wider">
                        Preview
                      </span>
                    </div>
                  </div>

                  <h3
                    className="text-xl font-semibold text-white mb-3 group-hover:text-neon-cyan transition-colors"
                    onMouseEnter={textEnter}
                    onMouseLeave={textLeave}
                  >
                    {project.title}
                  </h3>
                  <p className="text-zinc-400 text-sm leading-relaxed mb-4">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-5">
                    {project.tech.slice(0, 3).map((t) => (
                      <span
                        key={t}
                        className="px-2 py-1 text-xs bg-white/5 text-zinc-500 rounded"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-4">
                    <a
                      href={project.live}
                      className="text-sm text-zinc-400 hover:text-neon-cyan transition-colors"
                      onMouseEnter={textEnter}
                      onMouseLeave={textLeave}
                    >
                      Live Demo →
                    </a>
                    <a
                      href={project.repo}
                      className="text-sm text-zinc-400 hover:text-neon-cyan transition-colors"
                      onMouseEnter={textEnter}
                      onMouseLeave={textLeave}
                    >
                      Source →
                    </a>
                  </div>
                </div>
              </div>
            ))}
        </div>

        {/* View All CTA */}
        <div className="text-center mt-12">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 border border-zinc-700 text-zinc-300 rounded-full hover:border-neon-cyan hover:text-neon-cyan hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
            onMouseEnter={textEnter}
            onMouseLeave={textLeave}
          >
            <Github size={18} />
            View All on GitHub
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;
