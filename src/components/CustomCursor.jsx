"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useCursor } from "../context/CursorContext";

const CustomCursor = () => {
  const { cursorVariant } = useCursor();
  const [hasHover, setHasHover] = useState(false);

  // Fast, responsive motion values
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  // Snappy spring configs for hardware acceleration
  const dotX = useSpring(cursorX, { stiffness: 1200, damping: 60, mass: 0.1 });
  const dotY = useSpring(cursorY, { stiffness: 1200, damping: 60, mass: 0.1 });

  const ringX = useSpring(cursorX, { stiffness: 400, damping: 40, mass: 0.25 });
  const ringY = useSpring(cursorY, { stiffness: 400, damping: 40, mass: 0.25 });

  useEffect(() => {
    // Only enable cursor on devices that support hover (desktops)
    const hoverMedia = window.matchMedia("(hover: hover)");
    setHasHover(hoverMedia.matches);

    if (!hoverMedia.matches) return;

    // Apply cursor-hiding styling to the body
    document.body.classList.add("custom-cursor-active");

    const moveCursor = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    window.addEventListener("mousemove", moveCursor, { passive: true });
    
    return () => {
      window.removeEventListener("mousemove", moveCursor);
      document.body.classList.remove("custom-cursor-active");
    };
  }, [cursorX, cursorY]);

  if (!hasHover) return null;

  const isHovering = cursorVariant === "text";

  return (
    <>
      {/* Center dot - Instant translate with will-change */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[100] mix-blend-difference"
        style={{
          x: dotX,
          y: dotY,
          translateX: "-50%",
          translateY: "-50%",
          willChange: "transform",
        }}
      >
        <motion.div
          className="rounded-full bg-white"
          animate={{
            width: isHovering ? 64 : 8,
            height: isHovering ? 64 : 8,
          }}
          transition={{
            type: "spring",
            stiffness: 550,
            damping: 35,
          }}
        />
      </motion.div>

      {/* Outer ring - Smooth follow with will-change */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[99]"
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
          willChange: "transform",
        }}
      >
        <motion.div
          className="rounded-full border border-neon-cyan/40"
          animate={{
            width: isHovering ? 84 : 36,
            height: isHovering ? 84 : 36,
            borderColor: isHovering ? "rgba(0, 245, 255, 0.8)" : "rgba(0, 245, 255, 0.3)",
          }}
          transition={{
            type: "spring",
            stiffness: 350,
            damping: 30,
          }}
          style={{
            boxShadow: isHovering
              ? "0 0 20px rgba(0, 245, 255, 0.3)"
              : "0 0 10px rgba(0, 245, 255, 0.1)",
          }}
        />
      </motion.div>
    </>
  );
};

export default CustomCursor;
