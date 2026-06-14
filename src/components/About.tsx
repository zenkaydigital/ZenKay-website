'use client';

import React from "react";
import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-20 bg-white dark:bg-dark-bg relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Narrative Mission */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 flex flex-col items-start"
          >
            <span className="text-sm font-bold tracking-wider text-primary dark:text-accent uppercase mb-3">
              About Us
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white leading-tight mb-6">
              Building Digital Growth, One Business at a Time.
            </h2>
            <div className="space-y-4 text-slate-655 dark:text-slate-350 leading-relaxed text-sm sm:text-base">
              <p>
                ZenKay Digital was created with a simple mission: make digital growth accessible, practical, and effective for businesses of all sizes.
              </p>
              <p>
                Whether it's a professional website, automation solution, AI integration, marketing strategy, or custom digital tool, our focus remains the same — helping businesses grow through technology.
              </p>
              <p>
                We do not lock our clients into proprietary platforms or inflate project scopes with generic buzzwords. We deliver outcomes that matter directly to your operating efficiency and sales inquiries.
              </p>
            </div>

            {/* Bullets */}
            <div className="mt-8 space-y-3">
              {["100% IP Code Ownership", "No Proprietary Builder Lock-ins", "Direct Developer Communication"].map((bullet, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <CheckCircle className="text-accent h-5 w-5 flex-shrink-0" />
                  <span className="font-semibold text-slate-700 dark:text-slate-300 text-sm">
                    {bullet}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Conceptual Growth Model SVG Illustration */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-6 flex justify-center w-full animate-float"
          >
            <div className="relative w-full max-w-[420px] aspect-square rounded-3xl bg-slate-50 dark:bg-dark-card border border-slate-200/50 dark:border-slate-800/50 shadow-xl overflow-hidden flex items-center justify-center p-6">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/5 to-accent/5 pointer-events-none" />
              
              <svg width="100%" height="100%" viewBox="0 0 200 200" fill="none" className="w-full h-full max-h-[300px]">
                {/* Outer concentric decorative circles */}
                <circle cx="100" cy="100" r="75" stroke="currentColor" className="text-slate-200/40 dark:text-slate-800/40" strokeWidth="1" strokeDasharray="4 4" />
                <circle cx="100" cy="100" r="55" stroke="currentColor" className="text-slate-200/40 dark:text-slate-800/40" strokeWidth="1" strokeDasharray="4 4" />

                {/* Center Node: Growth */}
                <circle cx="100" cy="100" r="26" className="fill-blue-500/10 stroke-primary stroke-[1.5]" />
                <text x="100" y="103" textAnchor="middle" className="fill-primary dark:fill-accent font-bold text-[8px] font-sans tracking-wider">GROWTH</text>

                {/* Connecting lines & Sub-nodes */}
                {/* Top Node: Simplify */}
                <line x1="100" y1="100" x2="100" y2="40" className="stroke-slate-300 dark:stroke-slate-700" strokeWidth="1" strokeDasharray="3 3" />
                <circle cx="100" cy="40" r="15" className="fill-white dark:fill-slate-900 stroke-accent stroke-[1] shadow-sm" />
                <text x="100" y="42.5" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[6px] font-bold">Simplify</text>

                {/* Left Node: Build */}
                <line x1="100" y1="100" x2="40" y2="100" className="stroke-slate-300 dark:stroke-slate-700" strokeWidth="1" strokeDasharray="3 3" />
                <circle cx="40" cy="100" r="15" className="fill-white dark:fill-slate-900 stroke-primary stroke-[1] shadow-sm" />
                <text x="40" y="102.5" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[6px] font-bold">Build</text>

                {/* Right Node: Scale */}
                <line x1="100" y1="100" x2="160" y2="100" className="stroke-slate-300 dark:stroke-slate-700" strokeWidth="1" strokeDasharray="3 3" />
                <circle cx="160" cy="100" r="15" className="fill-white dark:fill-slate-900 stroke-primary stroke-[1] shadow-sm" />
                <text x="160" y="102.5" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[6px] font-bold">Scale</text>

                {/* Bottom Node: Support */}
                <line x1="100" y1="100" x2="100" y2="160" className="stroke-slate-300 dark:stroke-slate-700" strokeWidth="1" strokeDasharray="3 3" />
                <circle cx="100" cy="160" r="15" className="fill-white dark:fill-slate-900 stroke-accent stroke-[1] shadow-sm" />
                <text x="100" y="162.5" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[6px] font-bold">Support</text>
              </svg>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
