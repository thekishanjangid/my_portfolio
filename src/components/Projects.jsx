import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import { useCursor } from "../context/CursorContext";

const projects = [
  {
    title: "E-Commerce Dashboard",
    description: "A comprehensive analytics dashboard for online retailers featuring real-time data visualization.",
    tech: ["React", "D3.js", "Node.js"],
    live: "#",
    repo: "#"
  },
  {
    title: "Task Management App",
    description: "Collaborative project management tool with drag-and-drop kanban boards.",
    tech: ["Next.js", "Supabase", "Tailwind"],
    live: "#",
    repo: "#"
  },
  {
    title: "AI Chat Interface",
    description: "Modern chat interface for AI models with markdown support and code highlighting.",
    tech: ["React", "OpenAI API", "Prism.js"],
    live: "#",
    repo: "#"
  }
];

const Projects = () => {
  const { textEnter, textLeave } = useCursor();

  return (
    <section id="projects" className="py-20 px-4 bg-neon-black relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-neon-cyan/10 blur-[100px] rounded-full -z-10" />

      <div className="max-w-screen-xl mx-auto">
        <motion.h2 
          className="text-3xl md:text-4xl font-bold mb-12 text-center text-neon-cyan drop-shadow-[0_0_10px_rgba(0,245,255,0.5)]"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          onMouseEnter={textEnter}
          onMouseLeave={textLeave}
        >
          Featured Projects
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group bg-white/5 backdrop-blur-md border border-white/10 rounded-xl overflow-hidden hover:border-neon-cyan/50 hover:shadow-[0_0_30px_rgba(0,245,255,0.2)] transition-all duration-500"
            >
              {/* Fallback Image Placeholder */}
              <div className="h-48 bg-black/40 w-full flex items-center justify-center text-zinc-600 group-hover:text-neon-cyan transition-colors border-b border-white/5">
                PROJECT PREVIEW
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2 text-white group-hover:text-neon-cyan transition-colors">{project.title}</h3>
                <p className="text-zinc-400 mb-4 text-sm leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map(t => (
                    <span key={t} className="px-3 py-1 text-xs bg-black/40 text-neon-purple rounded-full border border-neon-purple/30">
                      {t}
                    </span>
                  ))}
                </div>
                
                <div className="flex gap-4">
                  <a 
                    href={project.live} 
                    className="flex items-center gap-2 text-sm text-zinc-300 hover:text-neon-cyan transition-colors"
                    onMouseEnter={textEnter}
                    onMouseLeave={textLeave}
                  >
                    <ExternalLink size={16} /> Live Demo
                  </a>
                  <a 
                    href={project.repo} 
                    className="flex items-center gap-2 text-sm text-zinc-300 hover:text-neon-cyan transition-colors"
                    onMouseEnter={textEnter}
                    onMouseLeave={textLeave}
                  >
                    <Github size={16} /> Source
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
