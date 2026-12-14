"use client";

import { Mail, MapPin, Github, Linkedin, Twitter, ArrowUpRight, Copy, Check } from "lucide-react";
import { useCursor } from "../context/CursorContext";
import { useState } from "react";
import { motion } from "framer-motion";

const Contact = () => {
  const { textEnter, textLeave } = useCursor();
  const [copied, setCopied] = useState(false);

  const email = "kishanjangid7552@gmail.com";

  const copyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const contactMethods = [
    {
      icon: <Mail size={20} />,
      label: "Email",
      value: email,
      href: `mailto:${email}`,
      action: "Send an email",
    },
    {
      icon: <MapPin size={20} />,
      label: "Location",
      value: "Rajasthan, India",
      href: null,
      action: null,
    },
  ];

  const socialLinks = [
    { icon: <Github size={18} />, href: "#", label: "GitHub", username: "@kishanjangid" },
    { icon: <Linkedin size={18} />, href: "#", label: "LinkedIn", username: "in/kishanjangid" },
    { icon: <Twitter size={18} />, href: "#", label: "Twitter", username: "@kishanjangid" },
  ];

  return (
    <section id="contact" className="py-16 lg:py-20 px-6 relative overflow-hidden scroll-mt-16">
      {/* Section divider */}
      <div className="section-divider mb-12 lg:mb-16" />

      {/* Background Elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-neon-purple/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="text-neon-cyan text-xs tracking-[0.3em] uppercase mb-3 block">
            Get in Touch
          </span>
          <h2
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 tracking-tight"
            onMouseEnter={textEnter}
            onMouseLeave={textLeave}
          >
            Let&apos;s <span className="text-gradient-cyan-purple">Connect</span>
          </h2>
          <p className="text-zinc-400 text-sm md:text-base max-w-xl mx-auto font-light">
            If you need a polished site that builds trust fast, I can turn the idea into a
            client-ready product that feels premium from the first click.
          </p>
        </div>

        {/* Main CTA - Email */}
        <motion.div 
          className="mb-8"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <div className="relative p-7 md:p-10 bg-zinc-900/10 backdrop-blur-md border border-white/5 rounded-3xl overflow-hidden group hover:border-neon-cyan/20 transition-all duration-300">
            {/* Background glow on hover */}
            <div className="absolute inset-0 bg-gradient-to-br from-neon-cyan/3 to-neon-purple/3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

            <div className="relative z-10 text-center">
              <p className="text-zinc-500 text-xs uppercase tracking-wider mb-4 font-semibold">
                Prefer email? Reach out directly for a proposal
              </p>
              <a
                href={`mailto:${email}`}
                className="relative text-lg sm:text-2xl md:text-3xl font-semibold text-white hover:text-neon-cyan transition-colors inline-flex items-center justify-center break-all group/link"
                onMouseEnter={textEnter}
                onMouseLeave={textLeave}
              >
                <span>{email}</span>
                <ArrowUpRight
                  size={22}
                  className="hidden sm:block absolute -right-8 text-neon-cyan opacity-0 -translate-x-1 translate-y-1 group-hover/link:opacity-100 group-hover/link:translate-x-0 group-hover/link:translate-y-0 transition-all duration-300"
                />
              </a>

              {/* Copy button */}
              <div>
                <button
                  onClick={copyEmail}
                  className="mt-6 px-5 py-2 inline-flex items-center gap-2 text-xs uppercase tracking-wider font-semibold text-zinc-400 bg-white/5 border border-white/5 rounded-full hover:border-neon-cyan/50 hover:text-neon-cyan hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
                  onMouseEnter={textEnter}
                  onMouseLeave={textLeave}
                >
                  {copied ? (
                    <>
                      <Check size={14} className="text-green-500" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy size={14} />
                      Copy email address
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Contact Methods Grid */}
        <motion.div 
          className="grid sm:grid-cols-2 gap-4 mb-10"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          {contactMethods.map((method, index) => (
            <div
              key={index}
              className="group p-6 bg-zinc-900/10 backdrop-blur-md border border-white/5 rounded-2xl hover:border-neon-cyan/20 transition-all duration-300 flex flex-col justify-between"
              onMouseEnter={textEnter}
              onMouseLeave={textLeave}
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/5 flex items-center justify-center text-neon-cyan mb-4 group-hover:bg-neon-cyan/10 group-hover:border-neon-cyan/25 transition-all duration-300">
                  {method.icon}
                </div>
                <p className="text-[10px] text-zinc-500 uppercase tracking-wider mb-1 font-semibold">
                  {method.label}
                </p>
                {method.href ? (
                  <a
                    href={method.href}
                    className="text-white text-sm hover:text-neon-cyan transition-colors font-medium"
                  >
                    {method.value}
                  </a>
                ) : (
                  <p className="text-white text-sm font-medium">{method.value}</p>
                )}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Social Links */}
        <motion.div 
          className="text-center"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <p className="text-zinc-500 text-xs font-semibold uppercase tracking-wider mb-6">
            Connect on social media
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {socialLinks.map((social, index) => (
              <a
                key={index}
                href={social.href}
                className="group flex items-center gap-2.5 px-4 py-2.5 bg-zinc-900/10 border border-white/5 rounded-xl hover:border-neon-cyan/25 hover:bg-neon-cyan/3 hover:-translate-y-0.5 transition-all duration-300"
                onMouseEnter={textEnter}
                onMouseLeave={textLeave}
              >
                <span className="text-zinc-400 group-hover:text-neon-cyan transition-colors">
                  {social.icon}
                </span>
                <span className="text-xs text-zinc-300 font-medium group-hover:text-white transition-colors">
                  {social.username}
                </span>
              </a>
            ))}
          </div>
        </motion.div>

        {/* Availability Badge */}
        <div className="mt-10 text-center">
          <div className="inline-flex items-center gap-3 px-6 py-2.5 bg-gradient-to-r from-neon-cyan/5 to-neon-purple/5 border border-neon-cyan/15 rounded-full">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500" />
            </span>
            <span className="text-xs text-zinc-400 font-medium">Open to freelance work and full project builds</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
