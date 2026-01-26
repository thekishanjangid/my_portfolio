import { Code2, Palette, Rocket, Coffee } from "lucide-react";
import { useCursor } from "../context/CursorContext";

const About = () => {
  const { textEnter, textLeave } = useCursor();

  const highlights = [
    { icon: <Code2 size={24} />, value: "5+", label: "Years Experience" },
    { icon: <Rocket size={24} />, value: "50+", label: "Projects Completed" },
    { icon: <Palette size={24} />, value: "30+", label: "Happy Clients" },
    { icon: <Coffee size={24} />, value: "∞", label: "Cups of Coffee" },
  ];

  return (
    <section id="about" className="py-24 lg:py-32 px-4 relative overflow-hidden">
      {/* Section divider */}
      <div className="section-divider mb-20" />

      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-neon-cyan text-sm tracking-[0.3em] uppercase mb-4 block">
            Get to know me
          </span>
          <h2
            className="text-4xl md:text-5xl font-bold text-white mb-4"
            onMouseEnter={textEnter}
            onMouseLeave={textLeave}
          >
            About <span className="text-gradient-cyan-purple">Me</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Text Content */}
          <div className="space-y-6">
            <p className="text-lg text-zinc-300 leading-relaxed">
              I'm a passionate{" "}
              <span className="text-white font-medium">Full Stack Developer</span> based in India,
              with a deep love for creating digital experiences that are not just functional,
              but truly memorable.
            </p>

            <p className="text-zinc-400 leading-relaxed">
              With expertise spanning from intuitive frontend interfaces to robust backend
              architectures, I bring ideas to life through clean code and thoughtful design.
              I believe in the power of technology to solve real problems and create meaningful
              connections.
            </p>

            <p className="text-zinc-400 leading-relaxed">
              When I'm not coding, you'll find me exploring new technologies, contributing to
              open-source projects, or sharing knowledge with the developer community.
              I'm always eager to take on new challenges and collaborate on exciting projects.
            </p>

            {/* Tech Stack Pills */}
            <div className="pt-4">
              <p className="text-zinc-500 text-sm mb-3 uppercase tracking-wider">
                Currently working with
              </p>
              <div className="flex flex-wrap gap-2">
                {["React", "Next.js", "TypeScript", "Node.js", "Tailwind", "PostgreSQL"].map(
                  (tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1.5 text-sm bg-white/5 border border-white/10 rounded-full text-zinc-300 hover:border-neon-cyan/50 hover:text-neon-cyan transition-all duration-300"
                    >
                      {tech}
                    </span>
                  )
                )}
              </div>
            </div>
          </div>

          {/* Right - Stats */}
          <div>
            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4">
              {highlights.map((item, index) => (
                <div
                  key={index}
                  className="group relative p-6 bg-zinc-900/50 border border-zinc-800 rounded-2xl overflow-hidden hover:border-neon-cyan/30 hover:-translate-y-1 transition-all duration-300"
                  onMouseEnter={textEnter}
                  onMouseLeave={textLeave}
                >
                  <div className="relative z-10">
                    <div className="text-neon-cyan mb-3 group-hover:scale-110 transition-transform duration-300">
                      {item.icon}
                    </div>
                    <div className="text-3xl md:text-4xl font-bold text-white mb-1">
                      {item.value}
                    </div>
                    <div className="text-sm text-zinc-500">{item.label}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Quote Card */}
            <div className="mt-6 p-6 bg-gradient-to-br from-neon-purple/10 to-neon-cyan/5 border border-white/5 rounded-2xl">
              <blockquote className="text-zinc-300 italic">
                "The best way to predict the future is to create it."
              </blockquote>
              <p className="text-zinc-500 text-sm mt-2">— My Development Philosophy</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
