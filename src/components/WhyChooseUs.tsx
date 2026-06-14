'use client';

import React from "react";
import { motion } from "framer-motion";
import { whyChooseUsData, statsData } from "@/data/agencyData";
import Icon from "./ui/Icon";

export default function WhyChooseUs() {
  return (
    <section id="why-zenkay" className="py-20 bg-white dark:bg-dark-bg relative overflow-hidden">
      {/* Decorative Blur Orb */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-72 h-72 bg-blue-500/5 rounded-full blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Text & Stats */}
          <div className="lg:col-span-5 flex flex-col items-start">
            <span className="text-sm font-bold tracking-wider text-primary dark:text-accent uppercase mb-3">
              Why ZenKay
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white leading-tight mb-6">
              Practical Solutions Built for Performance.
            </h2>
            <p className="text-slate-655 dark:text-slate-350 mb-8 leading-relaxed">
              We focus on clean coding, custom architectures, and absolute communication clarity. We don't use generic builders that slow down your pages or create lock-in dependencies. Every platform we build belongs 100% to you.
            </p>

            {/* Statistics Grid */}
            <div className="grid grid-cols-2 gap-6 w-full">
              {statsData.map((stat, idx) => (
                <motion.div
                  key={stat.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1, duration: 0.5 }}
                  className="p-5 rounded-2xl bg-slate-50 dark:bg-dark-card border border-slate-200/50 dark:border-slate-800/50"
                >
                  <span className="block text-2xl sm:text-3xl font-extrabold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-1">
                    {stat.value}
                  </span>
                  <span className="text-xs sm:text-sm font-semibold text-slate-500 dark:text-slate-400 leading-snug">
                    {stat.label}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Column: Value Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {whyChooseUsData.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: idx * 0.08, duration: 0.5 }}
                className="group p-6 rounded-2xl bg-white dark:bg-dark-card border border-slate-200/50 dark:border-slate-800/50 hover:border-slate-300 dark:hover:border-slate-700 shadow-sm hover:shadow-lg transition-all"
              >
                {/* Icon wrapper */}
                <div className="h-10 w-10 rounded-lg bg-blue-500/10 dark:bg-accent/10 text-primary dark:text-accent flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                  <Icon name={item.iconName} size={20} />
                </div>

                {/* Title */}
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2 group-hover:text-primary dark:group-hover:text-accent transition-colors">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-slate-655 dark:text-slate-400 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
