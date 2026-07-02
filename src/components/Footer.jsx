"use client";

import { Github, Linkedin, Twitter, Heart, ArrowUp } from "lucide-react";
import { useCursor } from "../context/CursorContext";

const Footer = () => {
  const { textEnter, textLeave } = useCursor();
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const socialLinks = [
    { icon: <Github size={16} />, href: "#", label: "GitHub" },
    { icon: <Linkedin size={16} />, href: "#", label: "LinkedIn" },
    { icon: <Twitter size={16} />, href: "#", label: "Twitter" },
  ];

  const navLinks = [
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <footer className="relative pt-16 pb-8 px-6 border-t border-white/5 bg-[#030303]">
      <div className="max-w-6xl mx-auto">
        {/* Main Footer Content */}
        <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-12">
          {/* Brand & Description */}
          <div className="max-w-sm">
            <a
              href="#"
              className="text-2xl font-bold text-white inline-block mb-4"
              onMouseEnter={textEnter}
              onMouseLeave={textLeave}
            >
              KJ<span className="text-neon-cyan">.</span>
            </a>
            <p className="text-zinc-400 text-xs md:text-sm leading-relaxed mb-6 font-light">
              Building premium web experiences that look sharp, feel fast, and help businesses win trust.
            </p>
            {/* Social Links */}
            <div className="flex gap-2.5">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  aria-label={social.label}
                  className="w-9 h-9 rounded-xl bg-white/5 border border-white/5 flex items-center justify-center text-zinc-400 hover:text-neon-cyan hover:border-neon-cyan/25 hover:bg-neon-cyan/5 hover:-translate-y-0.5 transition-all duration-300"
                  onMouseEnter={textEnter}
                  onMouseLeave={textLeave}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white text-sm font-semibold mb-4 tracking-wide">Quick Links</h4>
            <ul className="space-y-3">
              {navLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-zinc-400 text-xs md:text-sm hover:text-neon-cyan transition-colors inline-flex items-center gap-2 group"
                    onMouseEnter={textEnter}
                    onMouseLeave={textLeave}
                  >
                    <span className="w-0 h-px bg-neon-cyan group-hover:w-3 transition-all duration-300" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Back to Top */}
          <div className="flex flex-col items-center md:items-end">
            <p className="text-zinc-500 text-xs font-semibold uppercase tracking-wider mb-4">Back to top</p>
            <button
              onClick={scrollToTop}
              className="w-10 h-10 rounded-xl bg-white/5 border border-white/5 flex items-center justify-center text-zinc-400 hover:text-neon-cyan hover:border-neon-cyan/25 hover:bg-neon-cyan/5 hover:-translate-y-0.5 active:scale-95 transition-all duration-300"
              onMouseEnter={textEnter}
              onMouseLeave={textLeave}
            >
              <ArrowUp size={18} />
            </button>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/5">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-zinc-500 text-xs">
              © {currentYear} Kishan Jangid. All rights reserved.
            </p>
            <p className="text-zinc-500 text-xs flex items-center gap-1.5 font-light">
              Crafted with{" "}
              <Heart size={12} className="text-red-500 fill-red-500" /> using
              Next.js & Tailwind CSS
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
