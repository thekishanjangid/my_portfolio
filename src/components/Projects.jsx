"use client";

import { useState } from "react";
import { ExternalLink, Github, ArrowUpRight, ShoppingBag, Code2 } from "lucide-react";
import { useCursor } from "../context/CursorContext";
import { motion } from "framer-motion";
import Image from "next/image";

const CATEGORIES = [
  { id: "all", label: "All Projects" },
  { id: "shopify", label: "Shopify Development" },
  { id: "web", label: "Web Development" },
];

const projects = [
  // Featured Priority: Streetwear, Jewellery, and Next.js Projects
  {
    slug: "kymoh",
    title: "Kymoh",
    category: "shopify",
    description:
      "Drop-based oversized streetwear Shopify store crafted with bold full-bleed campaign banners, high-contrast minimal navigation, and responsive catalog browsing.",
    tech: ["Shopify", "Liquid", "Theme Customization", "Shopify 2.0", "Store Setup"],
    image: "/projects/kymoh.jpg",
    featured: true,
    live: "https://kymoh.in/",
  },
  {
    slug: "nvr-fashion",
    title: "NVR Fashion",
    category: "shopify",
    description:
      "High-volume fashion jewellery storefront featuring visual category tiles, predictive product search, wishlist integration, and promotional code banners.",
    tech: ["Shopify", "E-commerce", "Liquid", "Catalog Setup", "UI/UX"],
    image: "/projects/nvr-fashion.jpg",
    featured: true,
    live: "https://nvrfashion.com/",
  },
  {
    slug: "neha-enterprises",
    title: "Neha Enterprises",
    category: "web",
    description:
      "A premium Next.js e-commerce storefront for industrial machinery and supplies, featuring dynamic process timelines, responsive UI layouts, and automated components.",
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    image: "/projects/nehaenterprises.png",
    featured: true,
    live: "https://www.nehaenterprises.store/",
  },
  {
    slug: "dhandhara-developers",
    title: "Dhandhara Developers",
    category: "web",
    description:
      "An elite, high-performance web presence showcasing ultra-luxury residential real estate and modern architectural landmarks for visionary investors.",
    tech: ["Next.js", "React", "Framer Motion", "Tailwind CSS"],
    image: "/projects/dhandhara.png",
    featured: true,
    live: "https://dhandhara-developers-project.vercel.app/",
  },

  // Upper Grid: Crystal Jewellery, Streetwear Bottomwear & Full-Stack Apps
  {
    slug: "jaipur-crystal-gems",
    title: "Jaipur Crystal Gems",
    category: "shopify",
    description:
      "Certified natural healing crystal and gemstone store built with rich multi-collection navigation, quick-access category strips, and structured CSV catalog management.",
    tech: ["Shopify", "Shopify 2.0", "CSV Import / Export", "Liquid", "E-commerce"],
    image: "/projects/jaipur-crystal-gems.jpg",
    featured: false,
    live: "https://jaipurcrystalgems.com/",
  },
  {
    slug: "kedarraj",
    title: "KedarRaj",
    category: "shopify",
    description:
      "Women's bottomwear and activewear e-commerce storefront spotlighting cargo pants, joggers, and palazzos with product feature callouts and order tracking.",
    tech: ["Shopify", "Shopify Store Setup", "Liquid", "Product Management", "E-commerce"],
    image: "/projects/kedarraj.jpg",
    featured: false,
    live: "https://kedarraj.in/",
  },
  {
    slug: "leedsphere",
    title: "Leedsphere",
    category: "web",
    description:
      "A collaborative workspace platform for design and engineering teams to consolidate messages, Figmas, and async critique threads in a unified flow.",
    tech: ["React", "Node.js", "Figma API", "Tailwind CSS"],
    image: "/projects/leedsphere.png",
    featured: false,
    live: "https://www.leedsphere.com/",
  },
  {
    slug: "crivient",
    title: "Crivient",
    category: "web",
    description:
      "A modern CRM dashboard designed for growing businesses to manage sales pipelines, organize customer data, and track real-time analytics.",
    tech: ["React", "Express", "Node.js", "MongoDB"],
    image: "/projects/crivient.png",
    featured: false,
    live: "https://www.crivient.com/",
  },
  {
    slug: "aayuzaa",
    title: "Aayuzaa",
    category: "shopify",
    description:
      "Direct-to-consumer Ayurvedic wellness storefront built around flagship herbal formulations, highlighting ingredient transparency, pack selection, and sticky buy CTAs.",
    tech: ["Shopify", "Shopify 2.0", "Conversion UX", "Liquid", "Store Setup"],
    image: "/projects/aayuzaa.jpg",
    featured: false,
    live: "https://aayuzaa.com/",
  },
  {
    slug: "pyjama-party",
    title: "Pyjama Party",
    category: "shopify",
    description:
      "Vibrant sleepwear, maternity, and family-twinning Shopify store tailored with playful visual branding, value-club merchandising, and prepaid offer bars.",
    tech: ["Shopify", "Theme Customization", "Product Management", "Liquid", "E-commerce"],
    image: "/projects/pyjama-party.jpg",
    featured: false,
    live: "https://shoppyjamaparty.com/",
  },

  // Bottom: Shopify Ethnic & Saree Brands
  {
    slug: "dinaya",
    title: "Dinaya",
    category: "shopify",
    description:
      "Contemporary Indian women's ethnic wear Shopify store showcasing breathable cotton kurtas and co-ord sets with custom navigation, hero merchandising, and mobile-first checkout UX.",
    tech: ["Shopify", "Shopify 2.0", "Liquid", "Theme Customization", "E-commerce"],
    image: "/projects/dinaya.jpg",
    featured: false,
    live: "https://dinaya.in/",
  },
  {
    slug: "vorneel",
    title: "Vorneel",
    category: "shopify",
    description:
      "Curated Indian saree e-commerce brand featuring wedding wear, festive drapes, and digital print collections with trust badges and streamlined bag experience.",
    tech: ["Shopify", "Shopify 2.0", "Liquid", "Custom Sections", "E-commerce"],
    image: "/projects/vorneel.jpg",
    featured: false,
    live: "https://vorneel.com/",
  },
  {
    slug: "house-of-resmi",
    title: "House of Resmi",
    category: "shopify",
    description:
      "Heritage handloom silk and cotton saree storefront featuring split-screen editorial hero imagery, countdown sale bars, and curated weave collections.",
    tech: ["Shopify", "Liquid", "Theme Customization", "Store Setup", "E-commerce"],
    image: "/projects/house-of-resmi.jpg",
    featured: false,
    live: "https://www.houseofresmi.com/",
  },
  {
    slug: "label-ruchita-jain",
    title: "Label Ruchita Jain",
    category: "shopify",
    description:
      "Luxury Indian designer atelier storefront presenting handcrafted Aari, Zardozi, and bespoke festive ensembles with refined editorial typography and worldwide shipping flows.",
    tech: ["Shopify", "Shopify 2.0", "Liquid", "Editorial UI", "E-commerce"],
    image: "/projects/label-ruchita-jain.jpg",
    featured: false,
    live: "https://labelruchitajain.com/",
  },
];

function CategoryBadge({ category, featured }) {
  const isShopify = category === "shopify";
  return (
    <div className="flex flex-wrap items-center gap-2">
      {featured && (
        <span className="px-3 py-1 text-[10px] uppercase font-bold tracking-wider bg-neon-cyan/10 text-neon-cyan rounded-full border border-neon-cyan/20">
          Featured Project
        </span>
      )}
      <span
        className={`inline-flex items-center gap-1.5 px-3 py-1 text-[10px] uppercase font-semibold tracking-wider rounded-full border ${
          isShopify
            ? "bg-neon-cyan/10 text-neon-cyan border-neon-cyan/20"
            : "bg-neon-purple/15 text-purple-300 border-neon-purple/25"
        }`}
      >
        {isShopify ? <ShoppingBag size={11} /> : <Code2 size={11} />}
        {isShopify ? "Shopify Store" : "Web Development"}
      </span>
    </div>
  );
}

function ProjectPreview({ project, sizes, className = "", textEnter, textLeave }) {
  return (
    <a
      href={project.live}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Preview ${project.title} live website`}
      className={`relative w-full aspect-[16/10] rounded-xl lg:rounded-2xl overflow-hidden border border-white/10 bg-zinc-950 shadow-[0_12px_32px_rgba(0,0,0,0.45)] group-hover:border-neon-cyan/35 transition-colors duration-500 block ${className}`}
      onMouseEnter={textEnter}
      onMouseLeave={textLeave}
    >
      <Image
        src={project.image}
        alt={`${project.title} homepage hero screenshot`}
        fill
        sizes={sizes}
        className="object-cover object-top group-hover:scale-[1.03] transition-transform duration-700 ease-out"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
      <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-zinc-950/85 backdrop-blur-md border border-white/15 text-[10px] font-semibold uppercase tracking-wider text-white opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 pointer-events-none">
        Live Hero Preview
        <ArrowUpRight size={11} className="text-neon-cyan" />
      </span>
    </a>
  );
}

function ProjectActions({ project, textEnter, textLeave }) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      {project.live && (
        <a
          href={project.live}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-xs uppercase tracking-wider font-semibold text-zinc-200 hover:border-neon-cyan/50 hover:bg-neon-cyan/10 hover:text-neon-cyan transition-all duration-300 group/link"
          onMouseEnter={textEnter}
          onMouseLeave={textLeave}
        >
          <ExternalLink size={14} />
          <span>Visit Website</span>
          <ArrowUpRight
            size={12}
            className="opacity-70 group-hover/link:opacity-100 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform"
          />
        </a>
      )}
      {project.repo && project.repo !== "#" && (
        <a
          href={project.repo}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-white/10 text-xs uppercase tracking-wider font-semibold text-zinc-300 hover:border-neon-cyan/40 hover:text-neon-cyan transition-colors group/link"
          onMouseEnter={textEnter}
          onMouseLeave={textLeave}
        >
          <Github size={14} />
          <span>Source Code</span>
        </a>
      )}
    </div>
  );
}

const Projects = () => {
  const { textEnter, textLeave } = useCursor();
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredProjects =
    activeCategory === "all"
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  const featuredProjects = filteredProjects.filter((project) => project.featured);
  const gridProjects = filteredProjects.filter((project) => !project.featured);

  const getCategoryCount = (id) =>
    id === "all"
      ? projects.length
      : projects.filter((project) => project.category === id).length;

  return (
    <section id="projects" className="py-16 lg:py-20 px-6 relative overflow-hidden scroll-mt-16">
      {/* Section divider */}
      <div className="section-divider mb-12 lg:mb-16" />

      {/* Background Elements */}
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-neon-cyan/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute top-1/3 right-0 w-80 h-80 bg-neon-purple/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-10">
          <span className="text-neon-cyan text-xs tracking-[0.3em] uppercase mb-3 block">
            Proof of Work
          </span>
          <h2
            className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight"
            onMouseEnter={textEnter}
            onMouseLeave={textLeave}
          >
            Selected <span className="text-gradient-cyan-purple">Projects</span>
          </h2>
          <p className="text-zinc-400 max-w-2xl mx-auto text-sm md:text-base font-light">
            Live Shopify e-commerce storefronts and custom full-stack web platforms built to elevate brands and convert customers.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          className="flex flex-wrap items-center justify-center gap-2.5 mb-10"
          role="tablist"
          aria-label="Filter projects by category"
        >
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category.id)}
                onMouseEnter={textEnter}
                onMouseLeave={textLeave}
                className={`inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-full text-xs uppercase tracking-wider font-semibold transition-all duration-300 border ${
                  isActive
                    ? "bg-gradient-to-r from-neon-cyan/20 to-neon-purple/20 border-neon-cyan/50 text-white shadow-[0_0_24px_rgba(0,245,255,0.16)]"
                    : "bg-zinc-900/30 border-white/10 text-zinc-400 hover:border-neon-cyan/30 hover:text-zinc-200"
                }`}
              >
                <span>{category.label}</span>
                <span
                  className={`px-2 py-0.5 text-[10px] rounded-full ${
                    isActive
                      ? "bg-neon-cyan/20 text-neon-cyan"
                      : "bg-white/5 text-zinc-500"
                  }`}
                >
                  {getCategoryCount(category.id)}
                </span>
              </button>
            );
          })}
        </div>

        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
        >
          {/* Featured Projects - Large Showcase Cards */}
          {featuredProjects.length > 0 && (
            <div className="space-y-8 mb-10">
              {featuredProjects.map((project, index) => (
                <motion.div
                  key={project.slug}
                  className="group relative"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="grid lg:grid-cols-12 gap-8 items-center p-5 sm:p-6 lg:p-8 bg-zinc-900/20 backdrop-blur-md border border-white/5 rounded-3xl overflow-hidden hover:border-neon-cyan/25 hover:bg-zinc-900/30 transition-all duration-500 shadow-[0_20px_50px_rgba(0,0,0,0.35)]">
                    {/* Project Preview */}
                    <div
                      className={`lg:col-span-7 ${
                        index % 2 === 1 ? "lg:order-2" : ""
                      }`}
                    >
                      <ProjectPreview
                        project={project}
                        sizes="(max-width: 1024px) 100vw, 60vw"
                        textEnter={textEnter}
                        textLeave={textLeave}
                      />
                    </div>

                    {/* Project Info */}
                    <div
                      className={`lg:col-span-5 flex flex-col justify-center py-2 ${
                        index % 2 === 1 ? "lg:order-1" : ""
                      }`}
                    >
                      <div className="mb-4">
                        <CategoryBadge category={project.category} featured />
                      </div>

                      <h3
                        className="text-2xl sm:text-3xl font-bold text-white mb-3 group-hover:text-neon-cyan transition-colors duration-300 tracking-tight"
                        onMouseEnter={textEnter}
                        onMouseLeave={textLeave}
                      >
                        <a href={project.live} target="_blank" rel="noopener noreferrer">
                          {project.title}
                        </a>
                      </h3>

                      <p className="text-zinc-400 text-sm leading-relaxed mb-6 font-light">
                        {project.description}
                      </p>

                      {/* Tech Stack */}
                      <div className="flex flex-wrap gap-1.5 mb-7">
                        {project.tech.map((t) => (
                          <span
                            key={t}
                            className="px-3 py-1 text-xs bg-white/5 text-zinc-300 rounded-lg border border-white/5"
                          >
                            {t}
                          </span>
                        ))}
                      </div>

                      <ProjectActions
                        project={project}
                        textEnter={textEnter}
                        textLeave={textLeave}
                      />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          {/* Project Grid - Full-Aspect Hero Previews */}
          {gridProjects.length > 0 && (
            <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
              {gridProjects.map((project, index) => (
                <motion.div
                  key={project.slug}
                  className="group h-full"
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.45, delay: (index % 2) * 0.08 }}
                >
                  <div className="h-full p-5 sm:p-6 bg-zinc-900/20 backdrop-blur-md border border-white/5 rounded-2xl hover:border-neon-cyan/25 hover:bg-zinc-900/30 transition-all duration-300 flex flex-col justify-between shadow-[0_16px_40px_rgba(0,0,0,0.3)]">
                    <div>
                      <ProjectPreview
                        project={project}
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="mb-5"
                        textEnter={textEnter}
                        textLeave={textLeave}
                      />

                      <div className="mb-3">
                        <CategoryBadge category={project.category} featured={false} />
                      </div>

                      <h3
                        className="text-xl font-bold text-white mb-2.5 group-hover:text-neon-cyan transition-colors duration-300 tracking-tight"
                        onMouseEnter={textEnter}
                        onMouseLeave={textLeave}
                      >
                        <a href={project.live} target="_blank" rel="noopener noreferrer">
                          {project.title}
                        </a>
                      </h3>

                      <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed mb-5 font-light">
                        {project.description}
                      </p>
                    </div>

                    <div className="pt-2 border-t border-white/5">
                      <div className="flex flex-wrap gap-1.5 my-4">
                        {project.tech.map((t) => (
                          <span
                            key={t}
                            className="px-2.5 py-1 text-[11px] bg-white/5 text-zinc-400 rounded-md border border-white/5"
                          >
                            {t}
                          </span>
                        ))}
                      </div>

                      <ProjectActions
                        project={project}
                        textEnter={textEnter}
                        textLeave={textLeave}
                      />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>

        {/* View All CTA */}
        <div className="text-center mt-12">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 border border-zinc-800 text-xs uppercase tracking-wider font-semibold text-zinc-300 rounded-full hover:border-neon-cyan hover:text-neon-cyan hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
            onMouseEnter={textEnter}
            onMouseLeave={textLeave}
          >
            <Github size={16} />
            View Everything on GitHub
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;
