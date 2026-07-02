"use client";

import { useState, useEffect } from "react";
import { useCursor } from "../context/CursorContext";
import { Menu, X } from "lucide-react";
import Image from "next/image";

const Navbar = () => {
  const { textEnter, textLeave } = useCursor();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  const menuItems = [
    { title: "About", href: "#about" },
    { title: "Services", href: "#services" },
    { title: "Skills", href: "#skills" },
    { title: "Projects", href: "#projects" },
    { title: "Contact", href: "#contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed w-full z-40 top-0 start-0 transition-all duration-500 ${
        scrolled
          ? "bg-zinc-950/70 backdrop-blur-md border-b border-white/5 shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="max-w-6xl flex items-center justify-between mx-auto px-6 py-4">
        {/* Logo */}
        <a
          href="#"
          className="flex items-center gap-3 hover:scale-[1.02] transition-transform duration-300"
          onMouseEnter={textEnter}
          onMouseLeave={textLeave}
        >
          <div className="relative h-10 w-10 overflow-hidden rounded-full border-2 border-neon-cyan/30 bg-zinc-900 shadow-[0_0_20px_rgba(0,245,255,0.2)] flex-shrink-0 hover:border-neon-cyan/60 transition-colors duration-300">
            <Image
              src="/avatar_with_eyes.jpg"
              alt="Kishan Jangid"
              fill
              sizes="40px"
              className="object-cover object-top scale-110"
            />
          </div>
          <span className="text-xl font-bold text-white tracking-wider">
            KJ<span className="text-neon-cyan">.</span>
          </span>
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-2">
          {menuItems.map((item) => (
            <a
              key={item.title}
              href={item.href}
              className="relative px-4 py-2 text-sm text-zinc-400 hover:text-white transition-colors duration-300 group"
              onMouseEnter={textEnter}
              onMouseLeave={textLeave}
            >
              {item.title}
              <span className="absolute bottom-1 left-4 right-4 h-px bg-gradient-to-r from-neon-cyan to-neon-purple scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
            </a>
          ))}
          <a
            href="#contact"
            className="ml-4 px-6 py-2.5 text-xs uppercase tracking-wider font-semibold text-neon-black bg-gradient-to-r from-neon-cyan to-cyan-300 rounded-full hover:shadow-glow-cyan-lg hover:scale-[1.03] active:scale-[0.97] transition-all duration-300"
            onMouseEnter={textEnter}
            onMouseLeave={textLeave}
          >
            Hire Me
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          onClick={toggleMenu}
          type="button"
          className="md:hidden p-2 text-zinc-400 hover:text-neon-cyan active:scale-90 transition-all duration-300"
          aria-controls="navbar-mobile"
          aria-expanded={isOpen}
          onMouseEnter={textEnter}
          onMouseLeave={textLeave}
        >
          <span className="sr-only">Toggle menu</span>
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      <div
        className={`md:hidden bg-zinc-950/95 backdrop-blur-2xl border-b border-zinc-800/40 overflow-hidden transition-all duration-500 ${
          isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0 pointer-events-none"
        }`}
      >
        <div className="px-6 py-6 space-y-2">
          {menuItems.map((item) => (
            <a
              key={item.title}
              href={item.href}
              className="block px-4 py-3 text-zinc-300 hover:text-neon-cyan hover:bg-white/5 rounded-xl transition-all duration-300"
              onClick={() => setIsOpen(false)}
              onMouseEnter={textEnter}
              onMouseLeave={textLeave}
            >
              {item.title}
            </a>
          ))}
          <a
            href="#contact"
            className="block mt-6 px-4 py-3.5 text-center text-neon-black bg-gradient-to-r from-neon-cyan to-cyan-300 rounded-xl font-bold uppercase tracking-wider text-sm transition-all duration-300 hover:shadow-glow-cyan"
            onClick={() => setIsOpen(false)}
            onMouseEnter={textEnter}
            onMouseLeave={textLeave}
          >
            Hire Me
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
