import { useState } from "react";
import { useCursor } from "../context/CursorContext";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const { textEnter, textLeave } = useCursor();
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  const menuItems = [
    { title: "Skills", href: "#skills" },
    { title: "Projects", href: "#projects" },
    { title: "Contact", href: "#contact" },
  ];

  return (
    <nav className="fixed w-full z-40 top-0 start-0 border-b border-white/10 bg-black/60 backdrop-blur-lg">
      <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
        <a 
          href="#" 
          className="flex items-center space-x-3 rtl:space-x-reverse"
          onMouseEnter={textEnter}
          onMouseLeave={textLeave}
        >
          <span className="self-center text-2xl font-bold whitespace-nowrap text-neon-cyan tracking-wider drop-shadow-[0_0_8px_rgba(0,245,255,0.6)]">
            KJ.
          </span>
        </a>
        
        {/* Desktop Menu */}
        <div className="hidden md:block w-auto">
          <ul className="font-medium flex flex-col p-4 md:p-0 mt-4 border rounded-lg md:flex-row md:space-x-8 rtl:space-x-reverse md:mt-0 md:border-0">
            {menuItems.map((item) => (
              <li key={item.title}>
                <a
                  href={item.href}
                  className="block py-2 px-3 text-zinc-400 hover:text-neon-cyan transition-colors hover:drop-shadow-[0_0_5px_rgba(0,245,255,0.4)]"
                  onMouseEnter={textEnter}
                  onMouseLeave={textLeave}
                >
                  {item.title}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Mobile Hamburger */}
        <button
          onClick={toggleMenu}
          type="button"
          className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-neon-cyan rounded-lg md:hidden hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-neon-cyan"
          aria-controls="navbar-default"
          aria-expanded={isOpen}
          onMouseEnter={textEnter}
          onMouseLeave={textLeave}
        >
          <span className="sr-only">Open main menu</span>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="w-full md:hidden bg-black/95 border-b border-white/10 backdrop-blur-xl"
          >
            <ul className="flex flex-col font-medium p-4 mt-4">
              {menuItems.map((item) => (
                <li key={item.title}>
                  <a
                    href={item.href}
                    className="block py-2 px-3 text-white hover:text-neon-cyan rounded my-1"
                    onClick={() => setIsOpen(false)}
                    onMouseEnter={textEnter}
                    onMouseLeave={textLeave}
                  >
                    {item.title}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
