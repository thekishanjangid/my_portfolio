"use client";

import { useEffect, useState } from "react";
import { ArrowRight, BadgeCheck, Github, Linkedin, Mail, Sparkles, Twitter } from "lucide-react";
import Avatar3D from "./Avatar3D";
import { useCursor } from "../context/CursorContext";
import { motion } from "framer-motion";

const roles = ["Full Stack Developer", "Shopify Developer", "E-commerce Specialist", "UI/UX Designer"];
const proofPoints = [
  { value: "5+", label: "years building products" },
  { value: "50+", label: "interfaces shipped" },
  { value: "24h", label: "typical reply time" },
];
const techStack = [
  { name: "React", x: "8%", y: "20%", delay: 0 },
  { name: "Shopify", x: "85%", y: "15%", delay: 1 },
  { name: "TypeScript", x: "6%", y: "70%", delay: 2 },
  { name: "Next.js", x: "82%", y: "65%", delay: 0.5 },
  { name: "Liquid", x: "3%", y: "45%", delay: 1.5 },
  { name: "Tailwind", x: "88%", y: "42%", delay: 2.5 },
];

const Hero = () => {
  const { textEnter, textLeave } = useCursor();
  const [displayText, setDisplayText] = useState("");
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  useEffect(() => {
    const currentRole = roles[currentRoleIndex];
    const typeSpeed = isDeleting ? 30 : 80;
    const pauseTime = 2000;

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        if (displayText.length < currentRole.length) {
          setDisplayText(currentRole.slice(0, displayText.length + 1));
        } else {
          setTimeout(() => setIsDeleting(true), pauseTime);
        }
      } else if (displayText.length > 0) {
        setDisplayText(displayText.slice(0, -1));
      } else {
        setIsDeleting(false);
        setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
      }
    }, typeSpeed);

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, currentRoleIndex]);

  return (
    <section className="relative min-h-screen px-6 pt-24 pb-10 flex items-center justify-center">
      {/* Decorative Grid Overlay */}
      <div
        className="absolute inset-0 opacity-[0.02] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0, 245, 255, 0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 245, 255, 0.3) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      {/* Floating Tech Stack Pills (GPU accelerated, xl+ only to avoid overlap) */}
      {techStack.map((tech, index) => (
        <motion.div
          key={index}
          className="absolute hidden items-center gap-2 rounded-full border border-white/5 bg-zinc-950/40 backdrop-blur-xs px-3.5 py-1.5 text-[11px] text-zinc-500 xl:flex"
          style={{
            left: tech.x,
            top: tech.y,
          }}
          animate={{
            y: [0, -10, 0],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            delay: tech.delay,
            ease: "easeInOut",
          }}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-neon-cyan/50 shadow-[0_0_6px_rgba(0,245,255,0.5)]" />
          {tech.name}
        </motion.div>
      ))}

      {/* Hero Grid layout */}
      <div
        className={`relative z-10 mx-auto grid max-w-6xl items-center gap-12 transition-all duration-1000 lg:grid-cols-[1.1fr_0.9fr] ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        {/* Left Col - Content */}
        <div className="text-center lg:text-left">
          {/* Availability Badge */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-neon-cyan/15 bg-gradient-to-r from-neon-cyan/5 to-neon-purple/5 px-4 py-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
            </span>
            <span className="text-[12px] font-medium text-zinc-400">Available for select freelance & full-time roles</span>
            <Sparkles size={12} className="text-neon-cyan" />
          </div>

          <p className="mb-4 flex items-center justify-center gap-3 text-xs uppercase tracking-[0.3em] text-zinc-500 lg:justify-start">
            <span className="h-px w-6 bg-zinc-800" />
            Building premium digital products
            <span className="h-px w-6 bg-zinc-800" />
          </p>

          <h1
            className="mb-4 text-5xl font-bold tracking-tight leading-none text-white sm:text-6xl md:text-7xl lg:text-8xl"
            onMouseEnter={textEnter}
            onMouseLeave={textLeave}
          >
            <span className="relative inline-block">
              Kishan
              <span className="absolute -bottom-1 left-0 right-0 h-0.5 rounded-full bg-gradient-to-r from-neon-cyan to-transparent" />
            </span>
            <span className="text-gradient-cyan-purple block mt-1">Jangid</span>
          </h1>

          {/* Typing Role Selector */}
          <div className="mb-6 inline-flex h-10 items-center justify-center rounded-full border border-white/5 bg-zinc-900/30 px-5 py-2">
            <span className="text-sm font-light text-zinc-500">{"<"}</span>
            <span className="mx-2 min-w-[22ch] text-center font-mono text-sm font-medium text-neon-cyan">
              {displayText}
              <span className="inline-block h-3.5 w-0.5 animate-pulse align-middle bg-neon-cyan ml-0.5" />
            </span>
            <span className="text-sm font-light text-zinc-500">{"/>"}</span>
          </div>

          <p className="mx-auto mb-8 max-w-lg text-sm leading-relaxed text-zinc-400 lg:mx-0">
            I design and build high-converting Shopify storefronts, custom web apps, and
            polished digital experiences that help brands look credible, sell more, and
            move faster.
          </p>

          {/* Call to Actions */}
          <div className="mb-10 flex flex-col gap-3.5 sm:flex-row justify-center lg:justify-start">
            <a
              href="#contact"
              className="group relative overflow-hidden rounded-full bg-gradient-to-r from-neon-cyan to-cyan-300 px-8 py-3.5 text-sm font-semibold text-neon-black transition-all duration-300 hover:scale-[1.02] hover:shadow-glow-cyan active:scale-[0.98]"
              onMouseEnter={textEnter}
              onMouseLeave={textLeave}
            >
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              <span className="relative z-10 flex items-center justify-center gap-2">
                <Mail size={16} />
                Hire Me
                <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform duration-300" />
              </span>
            </a>

            <a
              href="#projects"
              className="group relative overflow-hidden rounded-full border border-zinc-800 px-8 py-3.5 text-sm font-medium text-zinc-300 transition-all duration-300 hover:scale-[1.02] hover:border-neon-cyan/50 hover:bg-neon-cyan/5 hover:text-white active:scale-[0.98]"
              onMouseEnter={textEnter}
              onMouseLeave={textLeave}
            >
              <span className="relative z-10">See Selected Work</span>
            </a>
          </div>

          {/* Proof Points Grid */}
          <div className="mx-auto mb-8 grid max-w-md grid-cols-3 gap-3 lg:mx-0">
            {proofPoints.map((item) => (
              <div key={item.label} className="rounded-2xl border border-white/5 bg-zinc-900/10 px-4 py-4 text-center backdrop-blur-xs">
                <div className="text-xl font-bold text-white tracking-tight">{item.value}</div>
                <div className="mt-0.5 text-[11px] text-zinc-500">{item.label}</div>
              </div>
            ))}
          </div>

          {/* Social Icons */}
          <div className="flex flex-wrap items-center justify-center gap-3 lg:justify-start">
            {[
              { icon: <Github size={16} />, href: "#", label: "GitHub" },
              { icon: <Linkedin size={16} />, href: "#", label: "LinkedIn" },
              { icon: <Twitter size={16} />, href: "#", label: "Twitter" },
            ].map((social, index) => (
              <a
                key={index}
                href={social.href}
                aria-label={social.label}
                className="group flex items-center gap-2 rounded-full border border-zinc-900 bg-zinc-950/20 px-4 py-2 text-xs text-zinc-400 transition-all duration-300 hover:border-neon-cyan/35 hover:bg-neon-cyan/5 hover:text-neon-cyan"
                onMouseEnter={textEnter}
                onMouseLeave={textLeave}
              >
                {social.icon}
                <span className="hidden sm:block">{social.label}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Right Col - 3D Card Showcase */}
        <div className="relative flex justify-center items-center">
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-neon-cyan/5 via-transparent to-neon-purple/5 blur-3xl -z-10" />
          
          <div className="relative w-full max-w-sm rounded-3xl border border-white/5 bg-zinc-950/30 p-6 shadow-[0_20px_50px_rgba(0,0,0,0.5)] backdrop-blur-xl md:p-8">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <p className="mb-0.5 text-[10px] uppercase tracking-wider text-zinc-500">Featured profile</p>
                <h2 className="text-lg font-semibold text-white tracking-wide">Premium Web Presence</h2>
              </div>
              <div className="flex items-center gap-1.5 rounded-full border border-green-500/20 bg-green-500/10 px-2.5 py-1 text-[11px] text-green-400">
                <BadgeCheck size={12} />
                Client ready
              </div>
            </div>

            <div className="mb-6 flex justify-center">
              <Avatar3D />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-white/5 bg-zinc-900/20 p-3.5">
                <p className="mb-1 text-[9px] uppercase tracking-wider text-zinc-500">Focus</p>
                <p className="text-xs font-semibold text-white">Conversion design</p>
              </div>
              <div className="rounded-xl border border-white/5 bg-zinc-900/20 p-3.5">
                <p className="mb-1 text-[9px] uppercase tracking-wider text-zinc-500">Stack</p>
                <p className="text-xs font-semibold text-white">Shopify · Next.js · Node</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
