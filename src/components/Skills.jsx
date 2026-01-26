import { useCursor } from "../context/CursorContext";

const skillCategories = [
  {
    title: "Frontend",
    color: "cyan",
    skills: [
      { name: "React", level: 95 },
      { name: "Next.js", level: 90 },
      { name: "TypeScript", level: 88 },
      { name: "Tailwind CSS", level: 95 },
      { name: "Framer Motion", level: 85 },
    ],
  },
  {
    title: "Backend",
    color: "purple",
    skills: [
      { name: "Node.js", level: 90 },
      { name: "Express", level: 88 },
      { name: "GraphQL", level: 80 },
      { name: "REST APIs", level: 92 },
      { name: "Python", level: 75 },
    ],
  },
  {
    title: "Database & Tools",
    color: "cyan",
    skills: [
      { name: "PostgreSQL", level: 85 },
      { name: "MongoDB", level: 88 },
      { name: "Redis", level: 78 },
      { name: "Docker", level: 82 },
      { name: "Git", level: 95 },
    ],
  },
];

const Skills = () => {
  const { textEnter, textLeave } = useCursor();

  return (
    <section id="skills" className="py-24 lg:py-32 px-4 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-neon-purple/10 blur-[120px] rounded-full" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-neon-cyan text-sm tracking-[0.3em] uppercase mb-4 block">
            My Expertise
          </span>
          <h2
            className="text-4xl md:text-5xl font-bold text-white mb-4"
            onMouseEnter={textEnter}
            onMouseLeave={textLeave}
          >
            Technical <span className="text-gradient-cyan-purple">Skills</span>
          </h2>
          <p className="text-zinc-400 max-w-xl mx-auto">
            A comprehensive toolkit refined through years of building production applications.
          </p>
        </div>

        {/* Skills Categories */}
        <div className="grid lg:grid-cols-3 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <div key={categoryIndex} className="relative">
              <div className="p-6 bg-zinc-900/30 backdrop-blur-sm border border-zinc-800/50 rounded-2xl hover:border-zinc-700/50 transition-colors duration-300">
                {/* Category Header */}
                <div className="flex items-center gap-3 mb-6">
                  <div
                    className={`w-3 h-3 rounded-full ${
                      category.color === "cyan" ? "bg-neon-cyan" : "bg-neon-purple"
                    }`}
                  />
                  <h3 className="text-lg font-semibold text-white">{category.title}</h3>
                </div>

                {/* Skills List */}
                <div className="space-y-5">
                  {category.skills.map((skill, skillIndex) => (
                    <div
                      key={skillIndex}
                      onMouseEnter={textEnter}
                      onMouseLeave={textLeave}
                    >
                      <div className="flex justify-between mb-2">
                        <span className="text-sm text-zinc-300">{skill.name}</span>
                        <span className="text-xs text-zinc-500">{skill.level}%</span>
                      </div>
                      <div className="h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full ${
                            category.color === "cyan"
                              ? "bg-gradient-to-r from-neon-cyan/80 to-neon-cyan"
                              : "bg-gradient-to-r from-neon-purple/80 to-neon-purple"
                          }`}
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Skills Tags */}
        <div className="mt-12 text-center">
          <p className="text-zinc-500 text-sm mb-4 uppercase tracking-wider">
            Also proficient in
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              "AWS",
              "Firebase",
              "Prisma",
              "Jest",
              "Cypress",
              "Figma",
              "Linux",
              "Nginx",
              "WebSockets",
              "OAuth",
            ].map((skill) => (
              <span
                key={skill}
                className="px-4 py-2 text-sm bg-white/5 border border-white/10 rounded-lg text-zinc-400 hover:border-neon-cyan/30 hover:text-zinc-300 transition-all duration-300 cursor-default"
                onMouseEnter={textEnter}
                onMouseLeave={textLeave}
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
