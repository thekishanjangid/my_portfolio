"use client";

import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import Image from "next/image";

const Avatar3D = () => {
  const containerRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Smooth, lifelike spring physics for responsive 3D tilt rotation
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [15, -15]), { stiffness: 150, damping: 20 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-15, 15]), { stiffness: 150, damping: 20 });

  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left - width / 2;
    const mouseY = e.clientY - rect.top - height / 2;
    x.set(mouseX / width);
    y.set(mouseY / height);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    x.set(0);
    y.set(0);
  };

  return (
    <div
      ref={containerRef}
      className="relative w-72 h-72 md:w-96 md:h-96 select-none flex items-center justify-center cursor-pointer"
      style={{ perspective: 1000 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Ambient glow behind avatar */}
      <div className="absolute inset-[-10%] rounded-full bg-gradient-to-br from-neon-cyan/15 via-transparent to-neon-purple/15 blur-3xl pointer-events-none" />

      {/* Float & 3D Tilt animation wrapper */}
      <motion.div
        className="w-full h-full relative rounded-full overflow-hidden border border-white/10 shadow-[0_20px_40px_rgba(0,0,0,0.6)] group bg-zinc-950"
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        animate={{ y: [0, -10, 0] }}
        transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
      >
        <Image
          src="/avatar_with_eyes.jpg"
          alt="Kishan Jangid"
          fill
          sizes="(max-width: 768px) 288px, 384px"
          priority
          className="object-cover object-top scale-105 group-hover:scale-110 transition-transform duration-500"
        />

        {/* Subtle lens reflection sheen (hover-activated) */}
        {isHovered && (
          <div className="absolute inset-0 pointer-events-none opacity-20 bg-gradient-to-tr from-transparent via-white/10 to-transparent transition-opacity duration-300 animate-pulse" />
        )}
      </motion.div>
    </div>
  );
};

export default Avatar3D;
