import { Github, Linkedin, Twitter, ArrowDown, Mail } from "lucide-react";
import { useCursor } from "../context/CursorContext";
import { useState, useEffect } from "react";

const Hero = () => {
  const { textEnter, textLeave } = useCursor();
  const [displayText, setDisplayText] = useState("");
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const roles = [
    "Full Stack Developer",
    "UI/UX Designer",
    "Problem Solver",
    "Creative Technologist",
  ];

  // Fade in on mount
  useEffect(() => {
    setIsVisible(true);
  }, []);

  // Typewriter effect
  useEffect(() => {
    const currentRole = roles[currentRoleIndex];
    const typeSpeed = isDeleting ? 50 : 100;
    const pauseTime = 2000;

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        if (displayText.length < currentRole.length) {
          setDisplayText(currentRole.slice(0, displayText.length + 1));
        } else {
          setTimeout(() => setIsDeleting(true), pauseTime);
        }
      } else {
        if (displayText.length > 0) {
          setDisplayText(displayText.slice(0, -1));
        } else {
          setIsDeleting(false);
          setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
        }
      }
    }, typeSpeed);

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, currentRoleIndex]);

  const scrollToNext = () => {
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="min-h-screen flex flex-col justify-center items-center px-4 pt-20 pb-10 relative overflow-hidden">
      {/* Decorative Lines - static */}
      <div className="absolute top-1/4 left-10 w-px h-32 bg-gradient-to-b from-transparent via-neon-cyan/30 to-transparent hidden lg:block" />
      <div className="absolute top-1/3 right-10 w-px h-24 bg-gradient-to-b from-transparent via-neon-purple/30 to-transparent hidden lg:block" />

      {/* Main Content - CSS transitions only */}
      <div
        className={`flex flex-col items-center text-center z-10 max-w-4xl transition-all duration-1000 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        {/* Greeting */}
        <p className="text-zinc-500 text-sm md:text-base tracking-[0.3em] uppercase mb-6">
          Welcome to my universe
        </p>

        {/* Name */}
        <h1
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-4"
          onMouseEnter={textEnter}
          onMouseLeave={textLeave}
        >
          <span className="text-white">Kishan</span>
          <span className="text-gradient-cyan-purple ml-4">Jangid</span>
        </h1>

        {/* Typewriter Role */}
        <div className="h-12 md:h-14 flex items-center justify-center mb-8">
          <span className="text-xl md:text-2xl lg:text-3xl font-light text-zinc-300">
            I'm a{" "}
          </span>
          <span className="text-xl md:text-2xl lg:text-3xl font-semibold text-neon-cyan ml-2 min-w-[280px] text-left">
            {displayText}
            <span className="inline-block w-[3px] h-7 md:h-8 bg-neon-cyan ml-1 align-middle animate-pulse" />
          </span>
        </div>

        {/* Description */}
        <p className="max-w-2xl text-zinc-400 text-base md:text-lg leading-relaxed mb-10 px-4">
          Transforming ideas into{" "}
          <span className="text-white font-medium">exceptional digital experiences</span>.
          I specialize in building modern, performant applications with a focus on{" "}
          <span className="text-neon-purple font-medium">elegant design</span> and{" "}
          <span className="text-neon-cyan font-medium">clean code</span>.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 mb-12">
          <a
            href="#contact"
            className="group relative px-8 py-4 bg-neon-cyan text-neon-black font-semibold rounded-full overflow-hidden transition-all duration-300 hover:shadow-glow-cyan-lg hover:scale-[1.02] active:scale-[0.98]"
            onMouseEnter={textEnter}
            onMouseLeave={textLeave}
          >
            <span className="relative z-10 flex items-center gap-2">
              <Mail size={18} />
              Let's Work Together
            </span>
          </a>

          <a
            href="#projects"
            className="px-8 py-4 border border-zinc-700 text-zinc-300 font-medium rounded-full hover:border-neon-cyan hover:text-neon-cyan hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
            onMouseEnter={textEnter}
            onMouseLeave={textLeave}
          >
            View My Work
          </a>
        </div>

        {/* Social Links */}
        <div className="flex gap-6">
          {[
            { icon: <Github size={20} />, href: "#", label: "GitHub" },
            { icon: <Linkedin size={20} />, href: "#", label: "LinkedIn" },
            { icon: <Twitter size={20} />, href: "#", label: "Twitter" },
          ].map((social, index) => (
            <a
              key={index}
              href={social.href}
              aria-label={social.label}
              className="p-3 rounded-full border border-zinc-800 bg-zinc-900/50 text-zinc-400 hover:text-neon-cyan hover:border-neon-cyan/50 hover:bg-neon-cyan/10 hover:-translate-y-1 transition-all duration-300"
              onMouseEnter={textEnter}
              onMouseLeave={textLeave}
            >
              {social.icon}
            </a>
          ))}
        </div>
      </div>

      {/* Scroll Indicator */}
      <button
        onClick={scrollToNext}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-zinc-500 hover:text-neon-cyan transition-colors cursor-pointer"
        onMouseEnter={textEnter}
        onMouseLeave={textLeave}
      >
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <ArrowDown size={20} className="animate-bounce" />
      </button>

      {/* Bottom Line */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-zinc-800 to-transparent" />
    </section>
  );
};

export default Hero;
