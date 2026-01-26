import { motion } from "framer-motion";
import { Mail, MapPin, Phone, Github, Linkedin, Twitter, ArrowUpRight, Copy, Check } from "lucide-react";
import { useCursor } from "../context/CursorContext";
import { useState } from "react";

const Contact = () => {
  const { textEnter, textLeave } = useCursor();
  const [copied, setCopied] = useState(false);

  const email = "hello@kishanjangid.com";

  const copyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const contactMethods = [
    {
      icon: <Mail size={24} />,
      label: "Email",
      value: email,
      href: `mailto:${email}`,
      action: "Send an email",
    },
    {
      icon: <Phone size={24} />,
      label: "Phone",
      value: "+91 98765 43210",
      href: "tel:+919876543210",
      action: "Call me",
    },
    {
      icon: <MapPin size={24} />,
      label: "Location",
      value: "Rajasthan, India",
      href: null,
      action: null,
    },
  ];

  const socialLinks = [
    { icon: <Github size={22} />, href: "#", label: "GitHub", username: "@kishanjangid" },
    { icon: <Linkedin size={22} />, href: "#", label: "LinkedIn", username: "in/kishanjangid" },
    { icon: <Twitter size={22} />, href: "#", label: "Twitter", username: "@kishanjangid" },
  ];

  return (
    <section id="contact" className="py-24 lg:py-32 px-4 relative overflow-hidden">
      {/* Section divider */}
      <div className="section-divider mb-20" />

      {/* Background Elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2/3 h-2/3 bg-neon-purple/5 blur-[150px] rounded-full" />

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <motion.span
            className="text-neon-cyan text-sm tracking-[0.3em] uppercase mb-4 block"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            Get in Touch
          </motion.span>
          <h2
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6"
            onMouseEnter={textEnter}
            onMouseLeave={textLeave}
          >
            Let's <span className="text-gradient-cyan-purple">Connect</span>
          </h2>
          <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
            I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
          </p>
        </motion.div>

        {/* Main CTA - Email */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <div className="relative p-8 md:p-12 bg-gradient-to-br from-zinc-900/80 to-zinc-900/40 backdrop-blur-sm border border-zinc-800/50 rounded-3xl overflow-hidden group hover:border-neon-cyan/30 transition-all duration-500">
            {/* Background glow on hover */}
            <div className="absolute inset-0 bg-gradient-to-br from-neon-cyan/5 to-neon-purple/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            <div className="relative z-10 text-center">
              <p className="text-zinc-500 text-sm uppercase tracking-wider mb-4">
                Prefer email? Reach out directly
              </p>
              <a
                href={`mailto:${email}`}
                className="text-2xl md:text-3xl lg:text-4xl font-semibold text-white hover:text-neon-cyan transition-colors inline-flex items-center gap-3 group/link"
                onMouseEnter={textEnter}
                onMouseLeave={textLeave}
              >
                {email}
                <ArrowUpRight
                  size={28}
                  className="text-neon-cyan opacity-0 -translate-x-2 translate-y-2 group-hover/link:opacity-100 group-hover/link:translate-x-0 group-hover/link:translate-y-0 transition-all duration-300"
                />
              </a>

              {/* Copy button */}
              <motion.button
                onClick={copyEmail}
                className="mt-6 px-5 py-2.5 inline-flex items-center gap-2 text-sm text-zinc-400 bg-white/5 border border-zinc-800 rounded-full hover:border-neon-cyan/50 hover:text-neon-cyan transition-all duration-300"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onMouseEnter={textEnter}
                onMouseLeave={textLeave}
              >
                {copied ? (
                  <>
                    <Check size={16} className="text-green-500" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy size={16} />
                    Copy email address
                  </>
                )}
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Contact Methods Grid */}
        <motion.div
          className="grid md:grid-cols-3 gap-4 mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          {contactMethods.map((method, index) => (
            <motion.div
              key={index}
              className="group p-6 bg-zinc-900/30 backdrop-blur-sm border border-zinc-800/50 rounded-2xl hover:border-neon-cyan/30 transition-all duration-300"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 + index * 0.1 }}
              onMouseEnter={textEnter}
              onMouseLeave={textLeave}
            >
              <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-neon-cyan mb-4 group-hover:bg-neon-cyan/10 group-hover:border-neon-cyan/30 transition-all duration-300">
                {method.icon}
              </div>
              <p className="text-xs text-zinc-500 uppercase tracking-wider mb-1">
                {method.label}
              </p>
              {method.href ? (
                <a
                  href={method.href}
                  className="text-white hover:text-neon-cyan transition-colors"
                >
                  {method.value}
                </a>
              ) : (
                <p className="text-white">{method.value}</p>
              )}
            </motion.div>
          ))}
        </motion.div>

        {/* Social Links */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          <p className="text-zinc-500 text-sm uppercase tracking-wider mb-6">
            Connect on social media
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            {socialLinks.map((social, index) => (
              <motion.a
                key={index}
                href={social.href}
                className="group flex items-center gap-3 px-5 py-3 bg-zinc-900/30 border border-zinc-800/50 rounded-xl hover:border-neon-cyan/30 hover:bg-neon-cyan/5 transition-all duration-300"
                whileHover={{ y: -3 }}
                onMouseEnter={textEnter}
                onMouseLeave={textLeave}
              >
                <span className="text-zinc-400 group-hover:text-neon-cyan transition-colors">
                  {social.icon}
                </span>
                <span className="text-zinc-300 group-hover:text-white transition-colors">
                  {social.username}
                </span>
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* Availability Badge */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
        >
          <div className="inline-flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-neon-cyan/10 to-neon-purple/10 border border-neon-cyan/20 rounded-full">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
            </span>
            <span className="text-zinc-300">
              Currently available for freelance projects
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
