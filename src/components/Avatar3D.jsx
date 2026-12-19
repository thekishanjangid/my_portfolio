"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";

const Avatar3D = () => {
  const stageRef = useRef(null);
  const [isLive, setIsLive] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    let cancelled = false;
    let avatar = null;
    const hasMouse = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    // three.js is only fetched here, after the hero has painted its poster.
    (async () => {
      try {
        const { createAvatarScene } = await import("./avatar3d/createAvatarScene");
        if (cancelled) return;
        const created = await createAvatarScene({
          host: stageRef.current,
          interactive: hasMouse,
          animated: !reduceMotion,
          lowPower: !hasMouse,
          onReady: () => !cancelled && setIsLive(true),
          onLost: () => !cancelled && setIsLive(false),
        });
        if (cancelled) created.dispose();
        else avatar = created;
      } catch {
        // No WebGL or a failed download: the poster simply stays in place.
      }
    })();

    return () => {
      cancelled = true;
      avatar?.dispose();
      setIsLive(false);
    };
  }, [reduceMotion]);

  return (
    <div className="relative w-72 h-72 md:w-96 md:h-96 select-none flex items-center justify-center cursor-pointer">
      {/* Ambient glow behind avatar */}
      <div className="absolute inset-[-10%] rounded-full bg-gradient-to-br from-neon-cyan/15 via-transparent to-neon-purple/15 blur-3xl pointer-events-none" />

      <motion.div
        className="w-full h-full relative rounded-full overflow-hidden border border-white/10 shadow-[0_20px_40px_rgba(0,0,0,0.6)] bg-zinc-950"
        animate={reduceMotion ? { y: 0 } : { y: [0, -10, 0] }}
        transition={reduceMotion ? { duration: 0 } : { repeat: Infinity, duration: 5, ease: "easeInOut" }}
      >
        {/* Studio backdrop: lifts the dark hair and hoodie off the background */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(60% 50% at 22% 38%, rgba(0,245,255,0.13), transparent 70%), radial-gradient(60% 55% at 82% 55%, rgba(112,0,255,0.17), transparent 70%), radial-gradient(75% 65% at 50% 42%, #14161d 0%, #08090d 62%, #040406 100%)",
          }}
        />

        {/* Still of the 3D scene: first paint, and the fallback without WebGL */}
        <Image
          src="/avatar3d/poster.webp"
          alt="Kishan Jangid"
          fill
          sizes="(max-width: 768px) 288px, 384px"
          priority
          className={`object-cover transition-opacity duration-300 ${isLive ? "opacity-0 delay-300" : "opacity-100"}`}
        />

        <div
          ref={stageRef}
          className={`absolute inset-0 transition-opacity duration-500 ${isLive ? "opacity-100" : "opacity-0"}`}
        />
      </motion.div>
    </div>
  );
};

export default Avatar3D;
