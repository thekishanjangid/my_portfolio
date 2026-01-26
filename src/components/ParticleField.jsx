import { useMemo } from "react";

// Simplified particle field - pure CSS animations only
const ParticleField = () => {
  const particles = useMemo(() => {
    return Array.from({ length: 12 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 2,
      duration: Math.random() * 10 + 15,
      delay: Math.random() * 8,
      color: Math.random() > 0.5 ? 'cyan' : 'purple',
    }));
  }, []);

  return (
    <div
      className="fixed inset-0 overflow-hidden pointer-events-none"
      style={{ zIndex: -15 }}
    >
      {/* Simple floating particles - CSS only */}
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="absolute rounded-full"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            backgroundColor: particle.color === 'cyan'
              ? 'rgba(0, 245, 255, 0.5)'
              : 'rgba(112, 0, 255, 0.5)',
            animation: `float ${particle.duration}s ease-in-out infinite`,
            animationDelay: `${particle.delay}s`,
          }}
        />
      ))}

      {/* Static ambient glows - no animation */}
      <div
        className="absolute"
        style={{
          left: '10%',
          top: '20%',
          width: '150px',
          height: '150px',
          background: 'radial-gradient(circle, rgba(0, 245, 255, 0.04) 0%, transparent 70%)',
          filter: 'blur(40px)',
        }}
      />
      <div
        className="absolute"
        style={{
          right: '15%',
          bottom: '30%',
          width: '180px',
          height: '180px',
          background: 'radial-gradient(circle, rgba(112, 0, 255, 0.04) 0%, transparent 70%)',
          filter: 'blur(40px)',
        }}
      />
    </div>
  );
};

export default ParticleField;
