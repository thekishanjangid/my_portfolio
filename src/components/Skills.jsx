import { motion } from "framer-motion";
import { useCursor } from "../context/CursorContext";

const skills = [
  "React", "Node.js", "TypeScript", "Tailwind CSS",
  "Next.js", "PostgreSQL", "MongoDB", "Docker",
  "AWS", "GraphQL", "Framer Motion", "Git"
];

const Skills = () => {
  const { textEnter, textLeave } = useCursor();

  return (
    <section id="skills" className="py-20 px-4 bg-neon-black relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-neon-purple/20 blur-[100px] rounded-full -z-10" />

      <div className="max-w-screen-xl mx-auto">
        <motion.h2 
          className="text-3xl md:text-4xl font-bold mb-12 text-center text-neon-cyan drop-shadow-[0_0_10px_rgba(0,245,255,0.5)]"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          onMouseEnter={textEnter}
          onMouseLeave={textLeave}
        >
          Technical Skills
        </motion.h2>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              viewport={{ once: true }}
              whileHover={{ 
                scale: 1.05, 
                backgroundColor: "rgba(255, 255, 255, 0.1)",
                borderColor: "#7000FF",
                boxShadow: "0 0 20px rgba(112, 0, 255, 0.3)"
              }}
              className="group relative p-6 bg-white/5 backdrop-blur-md border border-white/10 rounded-xl overflow-hidden transition-all duration-300"
              onMouseEnter={textEnter}
              onMouseLeave={textLeave}
            >
              <h3 className="relative z-10 text-xl font-medium text-zinc-300 group-hover:text-neon-cyan text-center transition-colors">
                {skill}
              </h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
