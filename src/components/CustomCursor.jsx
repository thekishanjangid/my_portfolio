import { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useCursor } from "../context/CursorContext";

const CustomCursor = () => {
  const { cursorVariant } = useCursor();
  const cursorRef = useRef(null);

  // Fast, responsive motion values
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  // Snappy spring config for dot (very responsive)
  const dotX = useSpring(cursorX, { stiffness: 1000, damping: 50, mass: 0.1 });
  const dotY = useSpring(cursorY, { stiffness: 1000, damping: 50, mass: 0.1 });

  // Slightly slower for ring (elegant follow)
  const ringX = useSpring(cursorX, { stiffness: 400, damping: 40, mass: 0.2 });
  const ringY = useSpring(cursorY, { stiffness: 400, damping: 40, mass: 0.2 });

  useEffect(() => {
    const moveCursor = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    window.addEventListener("mousemove", moveCursor, { passive: true });
    return () => window.removeEventListener("mousemove", moveCursor);
  }, [cursorX, cursorY]);

  const isHovering = cursorVariant === "text";

  return (
    <>
      {/* Center dot - instant response */}
      <motion.div
        ref={cursorRef}
        className="fixed top-0 left-0 pointer-events-none z-[100] mix-blend-difference"
        style={{
          x: dotX,
          y: dotY,
          translateX: "-50%",
          translateY: "-50%",
        }}
      >
        <motion.div
          className="rounded-full bg-white"
          animate={{
            width: isHovering ? 60 : 8,
            height: isHovering ? 60 : 8,
          }}
          transition={{
            type: "spring",
            stiffness: 500,
            damping: 30,
          }}
        />
      </motion.div>

      {/* Outer ring - smooth follow */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[99]"
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
        }}
      >
        <motion.div
          className="rounded-full border border-neon-cyan/50"
          animate={{
            width: isHovering ? 80 : 36,
            height: isHovering ? 80 : 36,
            borderColor: isHovering ? "rgba(0, 245, 255, 0.8)" : "rgba(0, 245, 255, 0.4)",
          }}
          transition={{
            type: "spring",
            stiffness: 300,
            damping: 25,
          }}
          style={{
            boxShadow: isHovering
              ? "0 0 20px rgba(0, 245, 255, 0.3)"
              : "0 0 10px rgba(0, 245, 255, 0.15)",
          }}
        />
      </motion.div>
    </>
  );
};

export default CustomCursor;
