import { Monitor, Server, Smartphone, Sparkles, Database, Cloud } from "lucide-react";
import { useCursor } from "../context/CursorContext";

const services = [
  {
    icon: <Monitor size={32} />,
    title: "Frontend Development",
    description:
      "Building responsive, performant web applications with React, Next.js, and modern CSS frameworks. Focus on seamless user experiences.",
    tags: ["React", "Next.js", "Tailwind CSS"],
  },
  {
    icon: <Server size={32} />,
    title: "Backend Development",
    description:
      "Designing scalable APIs and server architectures. Expertise in Node.js, Express, and database management for robust applications.",
    tags: ["Node.js", "Express", "REST APIs"],
  },
  {
    icon: <Smartphone size={32} />,
    title: "Responsive Design",
    description:
      "Creating pixel-perfect interfaces that work flawlessly across all devices. Mobile-first approach with accessibility in mind.",
    tags: ["Mobile-First", "Accessibility", "UI/UX"],
  },
  {
    icon: <Database size={32} />,
    title: "Database Architecture",
    description:
      "Designing efficient database schemas and optimizing queries. Experience with both SQL and NoSQL solutions.",
    tags: ["PostgreSQL", "MongoDB", "Redis"],
  },
  {
    icon: <Cloud size={32} />,
    title: "Cloud & DevOps",
    description:
      "Deploying and managing applications on cloud platforms. CI/CD pipelines, containerization, and infrastructure as code.",
    tags: ["AWS", "Docker", "GitHub Actions"],
  },
  {
    icon: <Sparkles size={32} />,
    title: "UI/UX Design",
    description:
      "Crafting intuitive user interfaces with attention to detail. From wireframes to high-fidelity prototypes and design systems.",
    tags: ["Figma", "Prototyping", "Design Systems"],
  },
];

const Services = () => {
  const { textEnter, textLeave } = useCursor();

  return (
    <section id="services" className="py-24 lg:py-32 px-4 relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-1/2 left-0 w-1/3 h-1/2 bg-neon-purple/5 blur-[120px] rounded-full -translate-y-1/2" />
      <div className="absolute top-1/3 right-0 w-1/4 h-1/3 bg-neon-cyan/5 blur-[100px] rounded-full" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-neon-cyan text-sm tracking-[0.3em] uppercase mb-4 block">
            What I Do
          </span>
          <h2
            className="text-4xl md:text-5xl font-bold text-white mb-4"
            onMouseEnter={textEnter}
            onMouseLeave={textLeave}
          >
            My <span className="text-gradient-cyan-purple">Services</span>
          </h2>
          <p className="text-zinc-400 max-w-2xl mx-auto">
            I offer comprehensive development solutions, from concept to deployment,
            ensuring your project exceeds expectations.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div key={index} className="group relative">
              <div
                className="h-full p-8 bg-zinc-900/30 backdrop-blur-sm border border-zinc-800/50 rounded-2xl overflow-hidden transition-all duration-300 hover:border-neon-cyan/30 hover:bg-zinc-900/50"
                onMouseEnter={textEnter}
                onMouseLeave={textLeave}
              >
                {/* Icon container */}
                <div className="relative mb-6">
                  <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-gradient-to-br from-neon-cyan/20 to-neon-purple/20 text-neon-cyan group-hover:scale-110 transition-transform duration-300">
                    {service.icon}
                  </div>
                  {/* Decorative dot */}
                  <div className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-neon-purple/50 group-hover:bg-neon-cyan transition-colors duration-300" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-neon-cyan transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-zinc-400 text-sm leading-relaxed mb-5">
                  {service.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {service.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="text-xs px-2.5 py-1 bg-white/5 text-zinc-400 rounded-full border border-white/5 group-hover:border-neon-cyan/20 group-hover:text-zinc-300 transition-all duration-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Hover gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-neon-cyan/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none rounded-2xl" />
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <p className="text-zinc-400 mb-6">
            Have a project in mind? Let's discuss how I can help.
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-6 py-3 border border-zinc-700 text-zinc-300 rounded-full hover:border-neon-cyan hover:text-neon-cyan hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
            onMouseEnter={textEnter}
            onMouseLeave={textLeave}
          >
            Start a Conversation
            <span className="text-neon-cyan">→</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Services;
