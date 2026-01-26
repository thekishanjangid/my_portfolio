/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'SF Pro Display', 'system-ui', 'sans-serif'],
        display: ['Space Grotesk', 'Inter', 'sans-serif'],
      },
      colors: {
        neon: {
          black: "#030303",
          cyan: "#00F5FF",
          'cyan-muted': "#00d4e0",
          purple: "#7000FF",
          'purple-soft': "#9333ea",
        },
        night: {
          void: "#030303",
          deep: "#050510",
          sky: "#0a0a1a",
          twilight: "#0f0f23",
        },
        moon: {
          glow: "#FFFACD",
          light: "#fef3c7",
          surface: "#f5f5dc",
        },
        nebula: {
          blue: "#1a1a4e",
          purple: "rgba(112, 0, 255, 0.15)",
          cyan: "rgba(0, 245, 255, 0.1)",
        },
        star: {
          white: "#FFFFFF",
          warm: "#fff8e7",
          cool: "#e7f0ff",
        }
      },
      animation: {
        'twinkle': 'twinkle 2s ease-in-out infinite',
        'twinkle-slow': 'twinkle 4s ease-in-out infinite',
        'twinkle-fast': 'twinkle 1.5s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
        'float-slow': 'float 8s ease-in-out infinite',
        'gradient-shift': 'gradient-shift 4s ease infinite',
        'holographic': 'holographic-shine 3s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
        'pulse-glow-slow': 'pulse-glow 4s ease-in-out infinite',
        'subtle-float': 'subtle-float 4s ease-in-out infinite',
        'orb-float': 'orb-float 8s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
      },
      boxShadow: {
        'glow-cyan': '0 0 20px rgba(0, 245, 255, 0.3)',
        'glow-cyan-lg': '0 0 40px rgba(0, 245, 255, 0.4), 0 0 60px rgba(0, 245, 255, 0.2)',
        'glow-purple': '0 0 20px rgba(112, 0, 255, 0.3)',
        'glow-purple-lg': '0 0 40px rgba(112, 0, 255, 0.4), 0 0 60px rgba(112, 0, 255, 0.2)',
        'glow-moon': '0 0 30px rgba(255, 250, 205, 0.4)',
        'inner-glow': 'inset 0 0 20px rgba(0, 245, 255, 0.1)',
      },
      backdropBlur: {
        xs: '2px',
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
      },
    },
  },
  plugins: [],
}
