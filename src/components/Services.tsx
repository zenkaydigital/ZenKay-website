'use client';

import React from "react";
import { motion } from "framer-motion";
import { servicesData } from "@/data/agencyData";
import Icon from "./ui/Icon";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.05
    }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut" as const
    }
  }
};

export default function Services() {
  return (
    <section id="services" className="py-20 bg-slate-50 dark:bg-dark-bg/60 relative overflow-hidden">
      {/* Decorative accent glow */}
      <div className="absolute top-0 right-1/4 w-80 h-80 bg-accent/5 rounded-full blur-[80px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-primary/5 rounded-full blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-sm font-bold tracking-wider text-primary dark:text-accent uppercase block mb-3">
            Services
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mb-4">
            Services Designed for Growth
          </h2>
          <p className="text-slate-650 dark:text-slate-350">
            We build modern digital experiences and technical systems designed to deliver measurable business outcomes.
          </p>
        </div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {servicesData.map((service) => (
            <motion.div
              key={service.id}
              variants={cardVariants}
              whileHover={{ y: -6, scale: 1.01 }}
              className="group relative p-8 rounded-2xl bg-white dark:bg-dark-card border border-slate-200/50 dark:border-slate-800/50 hover:border-slate-300 dark:hover:border-slate-700 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              {/* Card Hover Border Glow */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/10 to-accent/10 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

              <div>
                {/* Icon Circle */}
                <div className="h-12 w-12 rounded-xl bg-blue-500/10 dark:bg-accent/10 text-primary dark:text-accent flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Icon name={service.iconName} size={24} className="stroke-[2px]" />
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3 group-hover:text-primary dark:group-hover:text-accent transition-colors">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-5">
                  {service.description}
                </p>

                {/* Outcome block (Answers buyer: What do I get?) */}
                <div className="pt-4 border-t border-slate-100 dark:border-slate-800/60 mb-6">
                  <div className="flex items-start gap-2">
                    <CheckCircle2 size={14} className="text-emerald-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <span className="block text-[10px] font-bold text-emerald-500 uppercase tracking-wider mb-0.5">Target Outcome</span>
                      <span className="text-xs text-slate-500 dark:text-slate-405 leading-relaxed block">
                        {service.outcome}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Link */}
              <a
                href="#contact"
                className="flex items-center text-xs font-bold text-primary dark:text-accent gap-1 mt-auto group-hover:gap-2 transition-all cursor-pointer"
              >
                <span>Learn More</span>
                <ArrowRight size={14} />
              </a>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
