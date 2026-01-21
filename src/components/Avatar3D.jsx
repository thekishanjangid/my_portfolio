import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import avatarImg from "../assets/avatar.jpg";

const Avatar3D = () => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseX = useSpring(x, { stiffness: 150, damping: 15 });
  const mouseY = useSpring(y, { stiffness: 150, damping: 15 });

  function handleMouseMove({ clientX, clientY, currentTarget }) {
    const { left, top, width, height } = currentTarget.getBoundingClientRect();
    const xPct = (clientX - left) / width - 0.5;
    const yPct = (clientY - top) / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  const rotateX = useTransform(mouseY, [-0.5, 0.5], [15, -15]);
  const rotateY = useTransform(mouseX, [-0.5, 0.5], [-15, 15]);

  return (
    <motion.div
      className="relative w-64 h-64 md:w-80 md:h-80 perspective-1000"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ y: 0 }}
      animate={{ y: [0, -20, 0] }}
      transition={{
        y: {
          repeat: Infinity,
          duration: 4,
          ease: "easeInOut",
        },
      }}
    >
      <motion.div
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className="w-full h-full rounded-full p-1 bg-[conic-gradient(from_0deg,theme(colors.neon.cyan),theme(colors.neon.purple),theme(colors.neon.cyan))]"
      >
        <div className="w-full h-full rounded-full overflow-hidden bg-neon-black border-4 border-neon-black relative">
          <img
            src={avatarImg}
            alt="Kishan Jangid Avatar"
            className="w-full h-full object-cover"
          />
          {/* Shine effect */}
          <div className="absolute inset-0 bg-gradient-to-tr from-white/10 to-transparent pointer-events-none" />
        </div>
      </motion.div>
      
      {/* Decorative Glow behind */}
      <div className="absolute inset-0 bg-neon-cyan/20 blur-[50px] -z-10 rounded-full" />
    </motion.div>
  );
};

export default Avatar3D;
