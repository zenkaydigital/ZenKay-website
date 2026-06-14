'use client';

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { portfolioData } from "@/data/agencyData";
import { ArrowUpRight } from "lucide-react";

const filterCategories = [
  { label: "All Projects", key: "all" },
  { label: "Web & Analytics", key: "web" },
  { label: "Automation", key: "automation" },
  { label: "AI Solutions", key: "ai" }
];

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState("all");

  const filteredProjects = portfolioData.filter((project) => {
    if (activeFilter === "all") return true;
    if (activeFilter === "web") {
      return (
        project.category === "Web Development" ||
        project.category === "Data Visualization"
      );
    }
    if (activeFilter === "automation") {
      return project.category === "Automation";
    }
    if (activeFilter === "ai") {
      return (
        project.category === "AI / Computer Vision" ||
        project.category === "AI Solutions"
      );
    }
    return true;
  });

  return (
    <section id="portfolio" className="py-20 bg-slate-50 dark:bg-dark-bg/50 relative overflow-hidden">
      {/* Decorative Glow Orb */}
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-accent/5 rounded-full blur-[90px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-sm font-bold tracking-wider text-primary dark:text-accent uppercase block mb-3">
            Selected Work
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mb-4">
            Projects & Solutions
          </h2>
          <p className="text-slate-650 dark:text-slate-350">
            A selection of projects demonstrating technical capability and problem-solving expertise.
          </p>
        </div>

        {/* Filter Navigation */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
          {filterCategories.map((filter) => (
            <button
              key={filter.key}
              onClick={() => setActiveFilter(filter.key)}
              className={`relative px-5 py-2 rounded-full text-xs sm:text-sm font-medium transition-all ${
                activeFilter === filter.key
                  ? "text-white"
                  : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
              }`}
            >
              {activeFilter === filter.key && (
                <motion.div
                  layoutId="active-filter-bg"
                  className="absolute inset-0 bg-primary dark:bg-primary rounded-full z-0 shadow-md shadow-primary/20"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              <span className="relative z-10">{filter.label}</span>
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                key={project.id}
                className="group relative h-[360px] rounded-3xl overflow-hidden shadow-sm hover:shadow-xl border border-slate-200/40 dark:border-slate-800/40 bg-slate-900"
              >
                {/* Background Image */}
                <div className="absolute inset-0 z-0">
                  <div
                    className="w-full h-full bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-105"
                    style={{ backgroundImage: `url(${project.image})` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/70 to-transparent opacity-85 z-1" />
                </div>

                {/* Content Overlay */}
                <div className="absolute inset-0 p-6 flex flex-col justify-end z-10">
                  {/* Category Tag */}
                  <span className="self-start inline-block px-2.5 py-1 rounded-lg bg-white/10 backdrop-blur-sm text-[10px] font-bold text-accent mb-3 border border-white/10 uppercase tracking-wider">
                    {project.category}
                  </span>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-white mb-2 leading-snug">
                    {project.title}
                  </h3>

                  {/* Description */}
                  <p className="text-xs text-slate-350 line-clamp-3 mb-4 leading-relaxed group-hover:text-slate-200 transition-colors">
                    {project.description}
                  </p>

                  {/* Technology Tags */}
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag, i) => (
                      <span key={i} className="text-[10px] bg-slate-800/60 dark:bg-slate-900/60 text-slate-300 dark:text-slate-400 border border-slate-700/50 px-2 py-0.5 rounded-md">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Icon Trigger */}
                <div className="absolute top-6 right-6 z-10 opacity-0 group-hover:opacity-100 transition-opacity">
                  <a
                    href="#contact"
                    className="h-10 w-10 bg-white text-slate-900 rounded-xl flex items-center justify-center shadow-lg transform translate-y-[-10px] group-hover:translate-y-0 transition-transform cursor-pointer"
                    aria-label={`Inquire about ${project.title}`}
                  >
                    <ArrowUpRight size={18} />
                  </a>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
