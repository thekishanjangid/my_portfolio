import { motion } from "framer-motion";
import { Github, Linkedin, Twitter, Heart, ArrowUp } from "lucide-react";
import { useCursor } from "../context/CursorContext";

const Footer = () => {
  const { textEnter, textLeave } = useCursor();
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const socialLinks = [
    { icon: <Github size={18} />, href: "#", label: "GitHub" },
    { icon: <Linkedin size={18} />, href: "#", label: "LinkedIn" },
    { icon: <Twitter size={18} />, href: "#", label: "Twitter" },
  ];

  const navLinks = [
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <footer className="relative pt-16 pb-8 px-4 border-t border-zinc-800/50">
      {/* Gradient line at top */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-neon-cyan/30 to-transparent" />

      <div className="max-w-6xl mx-auto">
        {/* Main Footer Content */}
        <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-12">
          {/* Brand & Description */}
          <motion.div
            className="max-w-sm"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <a
              href="#"
              className="text-2xl font-bold text-white inline-block mb-4"
              onMouseEnter={textEnter}
              onMouseLeave={textLeave}
            >
              KJ<span className="text-neon-cyan">.</span>
            </a>
            <p className="text-zinc-400 text-sm leading-relaxed mb-6">
              Crafting exceptional digital experiences with passion and precision.
              Let's build something amazing together.
            </p>
            {/* Social Links */}
            <div className="flex gap-3">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 rounded-xl bg-white/5 border border-zinc-800 flex items-center justify-center text-zinc-400 hover:text-neon-cyan hover:border-neon-cyan/30 hover:bg-neon-cyan/10 transition-all duration-300"
                  whileHover={{ y: -3 }}
                  onMouseEnter={textEnter}
                  onMouseLeave={textLeave}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h4 className="text-white font-medium mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {navLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-zinc-400 text-sm hover:text-neon-cyan transition-colors inline-flex items-center gap-2 group"
                    onMouseEnter={textEnter}
                    onMouseLeave={textLeave}
                  >
                    <span className="w-0 h-px bg-neon-cyan group-hover:w-4 transition-all duration-300" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Back to Top */}
          <motion.div
            className="flex flex-col items-center md:items-end"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <p className="text-zinc-500 text-sm mb-4">Back to top</p>
            <motion.button
              onClick={scrollToTop}
              className="w-12 h-12 rounded-xl bg-white/5 border border-zinc-800 flex items-center justify-center text-zinc-400 hover:text-neon-cyan hover:border-neon-cyan/30 hover:bg-neon-cyan/10 transition-all duration-300"
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.95 }}
              onMouseEnter={textEnter}
              onMouseLeave={textLeave}
            >
              <ArrowUp size={20} />
            </motion.button>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-zinc-800/50">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-zinc-500 text-sm">
              © {currentYear} Kishan Jangid. All rights reserved.
            </p>
            <p className="text-zinc-500 text-sm flex items-center gap-1.5">
              Crafted with{" "}
              <Heart size={14} className="text-red-500 fill-red-500" /> using
              React & Tailwind CSS
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
