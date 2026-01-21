import { motion } from "framer-motion";
import { Github, Linkedin, Twitter } from "lucide-react";
import { useCursor } from "../context/CursorContext";
import Avatar3D from "./Avatar3D";

const Hero = () => {
  const { textEnter, textLeave } = useCursor();

  return (
    <section className="min-h-screen flex flex-col md:flex-row justify-center items-center px-4 pt-16 md:pt-0 gap-12 overflow-hidden">
      {/* Text Content */}
      <motion.div
        className="flex flex-col items-center md:items-start text-center md:text-left z-10"
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <h2 className="text-neon-cyan text-lg md:text-xl font-medium tracking-wide mb-4 animate-pulse">
          FULL STACK DEVELOPER
        </h2>
        <h1 
          className="text-5xl md:text-7xl font-bold tracking-tighter mb-6 text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.5)]"
          onMouseEnter={textEnter}
          onMouseLeave={textLeave}
        >
          Kishan Jangid
        </h1>
        <p className="max-w-xl text-zinc-400 text-lg md:text-xl leading-relaxed mb-8">
          Crafting <span className="text-neon-purple font-semibold">immersive</span> digital experiences with modern tech. 
        </p>

        <div className="flex gap-6 justify-center md:justify-start">
          {[
            { icon: <Github size={24} />, href: "#" },
            { icon: <Linkedin size={24} />, href: "#" },
            { icon: <Twitter size={24} />, href: "#" }
          ].map((social, index) => (
            <motion.a
              key={index}
              href={social.href}
              className="p-3 rounded-full border border-zinc-800 bg-white/5 backdrop-blur-md text-neon-cyan hover:bg-neon-cyan/20 hover:border-neon-cyan hover:shadow-[0_0_20px_rgba(0,245,255,0.3)] transition-all"
              whileHover={{ scale: 1.1, rotate: 5 }}
              whileTap={{ scale: 0.95 }}
              onMouseEnter={textEnter}
              onMouseLeave={textLeave}
            >
              {social.icon}
            </motion.a>
          ))}
        </div>
      </motion.div>

      {/* 3D Avatar */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8, x: 50 }}
        whileInView={{ opacity: 1, scale: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="z-10"
      >
        <Avatar3D />
      </motion.div>
    </section>
  );
};

export default Hero;
