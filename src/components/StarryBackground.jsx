import { useMemo } from "react";

const StarryBackground = () => {
  // Generate stars once - pure CSS animations (GPU accelerated)
  const stars = useMemo(() => {
    const starArray = [];

    // Fewer stars, simpler rendering
    for (let i = 0; i < 50; i++) {
      starArray.push({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 2 + 1,
        delay: Math.random() * 4,
        duration: Math.random() * 3 + 3,
      });
    }
    return starArray;
  }, []);

  return (
    <div
      className="fixed inset-0 overflow-hidden pointer-events-none"
      style={{ zIndex: -20 }}
    >
      {/* Simple gradient background - no animation */}
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse at 15% 15%, rgba(20, 20, 60, 0.4) 0%, transparent 50%),
            radial-gradient(ellipse at 85% 80%, rgba(112, 0, 255, 0.06) 0%, transparent 50%),
            linear-gradient(to bottom, #020208 0%, #0a0a18 50%, #020208 100%)
          `
        }}
      />

      {/* Stars - CSS only animations */}
      {stars.map((star) => (
        <div
          key={star.id}
          className="absolute rounded-full bg-white"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: `${star.size}px`,
            height: `${star.size}px`,
            opacity: star.size > 2 ? 0.8 : 0.5,
            animation: `twinkle ${star.duration}s ease-in-out infinite`,
            animationDelay: `${star.delay}s`,
          }}
        />
      ))}

      {/* Moon - static with CSS glow */}
      <div
        className="absolute"
        style={{
          top: '5%',
          right: '6%',
          width: '120px',
          height: '120px',
        }}
      >
        {/* Moon glow - static */}
        <div
          className="absolute rounded-full"
          style={{
            inset: '-60%',
            background: 'radial-gradient(circle, rgba(255, 250, 220, 0.1) 0%, transparent 60%)',
            filter: 'blur(20px)',
          }}
        />

        {/* Moon SVG - no animation */}
        <svg viewBox="0 0 200 200" className="w-full h-full">
          <defs>
            <radialGradient id="moonGrad" cx="35%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#FFFEF5" />
              <stop offset="40%" stopColor="#F5F5E0" />
              <stop offset="100%" stopColor="#D8D4C0" />
            </radialGradient>
            <radialGradient id="craterGrad" cx="40%" cy="40%" r="60%">
              <stop offset="0%" stopColor="#D0CCB8" />
              <stop offset="100%" stopColor="#B8B4A0" />
            </radialGradient>
          </defs>

          <circle cx="100" cy="100" r="95" fill="url(#moonGrad)" />

          {/* Simplified craters */}
          <circle cx="60" cy="50" r="15" fill="url(#craterGrad)" opacity="0.7" />
          <circle cx="130" cy="70" r="12" fill="url(#craterGrad)" opacity="0.6" />
          <circle cx="90" cy="120" r="10" fill="url(#craterGrad)" opacity="0.6" />
          <circle cx="50" cy="100" r="8" fill="url(#craterGrad)" opacity="0.5" />
          <circle cx="140" cy="120" r="6" fill="url(#craterGrad)" opacity="0.5" />

          {/* Highlight */}
          <circle cx="100" cy="100" r="95" fill="url(#moonGrad)" opacity="0.3"
            style={{ filter: 'url(#moonGrad)' }} />
        </svg>
      </div>

      {/* Subtle nebula - static gradients only */}
      <div
        className="absolute opacity-20"
        style={{
          top: '60%',
          left: '-5%',
          width: '40%',
          height: '35%',
          background: 'radial-gradient(ellipse, rgba(112, 0, 255, 0.3) 0%, transparent 70%)',
          filter: 'blur(60px)',
        }}
      />

      {/* Vignette */}
      <div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 50%, rgba(0, 0, 0, 0.4) 100%)',
        }}
      />
    </div>
  );
};

export default StarryBackground;
