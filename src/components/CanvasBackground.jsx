"use client";

import { useEffect, useRef } from "react";

export default function CanvasBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Dynamic density based on screen size
    const starCount = Math.min(Math.floor((width * height) / 10000), 120);
    const particleCount = Math.min(Math.floor((width * height) / 25000), 30);

    const stars = [];
    const particles = [];
    
    // Ambient glowing nebulae definition
    const nebulae = [
      {
        x: width * 0.2,
        y: height * 0.3,
        radius: Math.min(width, height) * 0.4,
        color: "rgba(0, 245, 255, 0.03)",
        targetX: width * 0.2,
        targetY: height * 0.3,
        speed: 0.002,
      },
      {
        x: width * 0.8,
        y: height * 0.7,
        radius: Math.min(width, height) * 0.45,
        color: "rgba(112, 0, 255, 0.04)",
        targetX: width * 0.8,
        targetY: height * 0.7,
        speed: 0.0015,
      },
    ];

    // Initialize Stars
    for (let i = 0; i < starCount; i++) {
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 1.5 + 0.2,
        alpha: Math.random(),
        twinkleSpeed: 0.005 + Math.random() * 0.015,
        twinkleDir: Math.random() > 0.5 ? 1 : -1,
      });
    }

    // Initialize Floating Particles
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 2 + 1,
        speedX: (Math.random() - 0.5) * 0.2,
        speedY: -0.1 - Math.random() * 0.3,
        alpha: Math.random() * 0.5 + 0.1,
        color: Math.random() > 0.5 ? "rgba(0, 245, 255, " : "rgba(112, 0, 255, ",
      });
    }

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;

      // Adjust nebula positions on resize
      nebulae[0].x = width * 0.2;
      nebulae[0].y = height * 0.3;
      nebulae[0].radius = Math.min(width, height) * 0.4;
      nebulae[1].x = width * 0.8;
      nebulae[1].y = height * 0.7;
      nebulae[1].radius = Math.min(width, height) * 0.45;
    };

    window.addEventListener("resize", handleResize);

    const render = () => {
      // Clear canvas with deep void background
      ctx.fillStyle = "#030308";
      ctx.fillRect(0, 0, width, height);

      // 1. Draw Ambient Nebulae
      nebulae.forEach((nebula) => {
        // Subtle drift movement
        nebula.x += (nebula.targetX - nebula.x) * nebula.speed;
        nebula.y += (nebula.targetY - nebula.y) * nebula.speed;

        // Change targets occasionally
        if (Math.abs(nebula.x - nebula.targetX) < 10) {
          nebula.targetX = nebula.x + (Math.random() - 0.5) * 100;
        }
        if (Math.abs(nebula.y - nebula.targetY) < 10) {
          nebula.targetY = nebula.y + (Math.random() - 0.5) * 100;
        }

        const gradient = ctx.createRadialGradient(
          nebula.x,
          nebula.y,
          0,
          nebula.x,
          nebula.y,
          nebula.radius
        );
        gradient.addColorStop(0, nebula.color);
        gradient.addColorStop(1, "rgba(3, 3, 8, 0)");

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(nebula.x, nebula.y, nebula.radius, 0, Math.PI * 2);
        ctx.fill();
      });

      // 2. Draw & Update Stars
      stars.forEach((star) => {
        star.alpha += star.twinkleSpeed * star.twinkleDir;
        if (star.alpha >= 1) {
          star.alpha = 1;
          star.twinkleDir = -1;
        } else if (star.alpha <= 0.1) {
          star.alpha = 0.1;
          star.twinkleDir = 1;
        }

        ctx.fillStyle = `rgba(255, 255, 255, ${star.alpha})`;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fill();
      });

      // 3. Draw & Update Drifting Particles
      particles.forEach((p) => {
        p.x += p.speedX;
        p.y += p.speedY;

        // Wrap around screens
        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }
        if (p.x < -10 || p.x > width + 10) {
          p.x = Math.random() * width;
        }

        ctx.fillStyle = `${p.color}${p.alpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none -z-20 bg-neon-black"
    />
  );
}
