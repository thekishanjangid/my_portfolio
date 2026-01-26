import { useState, useEffect } from "react";
import { useCursor } from "../context/CursorContext";
import { Menu, X } from "lucide-react";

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

  // Scroll detection for navbar styling
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed w-full z-40 top-0 start-0 transition-all duration-300 ${
        scrolled
          ? "bg-zinc-950/80 backdrop-blur-xl border-b border-zinc-800/50"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="max-w-6xl flex items-center justify-between mx-auto px-4 py-4">
        {/* Logo */}
        <a
          href="#"
          className="flex items-center hover:scale-[1.02] transition-transform"
          onMouseEnter={textEnter}
          onMouseLeave={textLeave}
        >
          <span className="text-2xl font-bold text-white">
            KJ<span className="text-neon-cyan">.</span>
          </span>
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-1">
          {menuItems.map((item) => (
            <a
              key={item.title}
              href={item.href}
              className="relative px-4 py-2 text-sm text-zinc-400 hover:text-white hover:-translate-y-px transition-all group"
              onMouseEnter={textEnter}
              onMouseLeave={textLeave}
            >
              {item.title}
              <span className="absolute bottom-1 left-4 right-4 h-px bg-neon-cyan scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
            </a>
          ))}
          <a
            href="#contact"
            className="ml-4 px-5 py-2 text-sm font-medium text-neon-black bg-neon-cyan rounded-full hover:shadow-glow-cyan hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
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
          className="md:hidden p-2 text-zinc-400 hover:text-neon-cyan active:scale-95 transition-all"
          aria-controls="navbar-mobile"
          aria-expanded={isOpen}
          onMouseEnter={textEnter}
          onMouseLeave={textLeave}
        >
          <span className="sr-only">Toggle menu</span>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      <div
        className={`md:hidden bg-zinc-950/95 backdrop-blur-xl border-b border-zinc-800/50 overflow-hidden transition-all duration-300 ${
          isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-4 py-6 space-y-1">
          {menuItems.map((item) => (
            <a
              key={item.title}
              href={item.href}
              className="block px-4 py-3 text-zinc-300 hover:text-neon-cyan hover:bg-white/5 rounded-lg transition-all"
              onClick={() => setIsOpen(false)}
              onMouseEnter={textEnter}
              onMouseLeave={textLeave}
            >
              {item.title}
            </a>
          ))}
          <a
            href="#contact"
            className="block mt-4 px-4 py-3 text-center text-neon-black bg-neon-cyan rounded-lg font-medium"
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
