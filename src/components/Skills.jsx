"use client";

import { useCursor } from "../context/CursorContext";
import { motion } from "framer-motion";

const skillCategories = [
  {
    title: "Shopify & E-commerce",
    color: "cyan",
    skills: [
      { name: "Shopify Development", level: 95 },
      { name: "Shopify Liquid", level: 92 },
      { name: "Shopify Theme Customization", level: 94 },
      { name: "Shopify 2.0", level: 92 },
      { name: "E-commerce Development", level: 94 },
    ],
  },
  {
    title: "Shopify Store Operations",
    color: "purple",
    skills: [
      { name: "Shopify Store Setup", level: 95 },
      { name: "Shopify CLI", level: 88 },
      { name: "Product Management", level: 92 },
      { name: "CSV Import / Export", level: 94 },
    ],
  },
  {
    title: "Client & Project Delivery",
    color: "cyan",
    skills: [
      { name: "Client Handling", level: 95 },
      { name: "Client Communication", level: 94 },
      { name: "Requirement Analysis", level: 91 },
      { name: "Project Management", level: 92 },
    ],
  },
  {
    title: "Frontend",
    color: "purple",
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
    color: "cyan",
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
    color: "purple",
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
    <section id="skills" className="py-16 lg:py-20 px-6 relative overflow-hidden scroll-mt-16">
      {/* Section divider */}
      <div className="section-divider mb-12 lg:mb-16" />

      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-neon-purple/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="text-neon-cyan text-xs tracking-[0.3em] uppercase mb-3 block">
            My Expertise
          </span>
          <h2
            className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight"
            onMouseEnter={textEnter}
            onMouseLeave={textLeave}
          >
            Technical <span className="text-gradient-cyan-purple">Skills</span>
          </h2>
          <p className="text-zinc-400 max-w-xl mx-auto text-sm md:text-base font-light">
            A comprehensive toolkit spanning Shopify e-commerce, full-stack engineering, and client delivery.
          </p>
        </div>

        {/* Skills Categories */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <div key={category.title} className="relative h-full">
              <div className="h-full p-6 bg-zinc-900/10 backdrop-blur-md border border-white/5 rounded-2xl hover:border-white/10 transition-colors duration-300 flex flex-col">
                {/* Category Header */}
                <div className="flex items-center gap-3 mb-6">
                  <div
                    className={`w-2.5 h-2.5 rounded-full ${
                      category.color === "cyan" ? "bg-neon-cyan shadow-[0_0_8px_rgba(0,245,255,0.4)]" : "bg-neon-purple shadow-[0_0_8px_rgba(112,0,255,0.4)]"
                    }`}
                  />
                  <h3 className="text-base font-semibold text-white tracking-wide">{category.title}</h3>
                </div>

                {/* Skills List */}
                <div className="space-y-5">
                  {category.skills.map((skill, skillIndex) => (
                    <div
                      key={skillIndex}
                      onMouseEnter={textEnter}
                      onMouseLeave={textLeave}
                    >
                      <div className="flex justify-between mb-1.5">
                        <span className="text-xs text-zinc-300 font-medium">{skill.name}</span>
                        <span className="text-[10px] text-zinc-500 font-light">{skill.level}%</span>
                      </div>
                      
                      {/* Animated Progress Bar */}
                      <div className="h-1.5 bg-zinc-900 rounded-full overflow-hidden">
                        <motion.div
                          className={`h-full rounded-full ${
                            category.color === "cyan"
                              ? "bg-gradient-to-r from-neon-cyan/50 to-neon-cyan"
                              : "bg-gradient-to-r from-neon-purple/50 to-neon-purple"
                          }`}
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, ease: "easeOut", delay: skillIndex * 0.05 }}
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
          <p className="text-zinc-500 text-xs font-semibold mb-4 uppercase tracking-wider">
            Also proficient in
          </p>
          <div className="flex flex-wrap justify-center gap-2">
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
                className="px-3.5 py-2 text-xs bg-white/5 border border-white/5 rounded-lg text-zinc-400 hover:border-neon-cyan/30 hover:text-zinc-300 transition-all duration-300 cursor-default"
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
