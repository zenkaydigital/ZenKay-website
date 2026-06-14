'use client';

import React from "react";
import { motion } from "framer-motion";
import { Mail, ArrowUpRight } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-slate-50 dark:bg-dark-bg/50 relative overflow-hidden">
      {/* Background gradients */}
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-blue-500/5 rounded-full blur-[90px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-80 h-80 bg-cyan-500/5 rounded-full blur-[90px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-sm font-bold tracking-wider text-primary dark:text-accent uppercase block mb-3">
            Contact
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mb-4">
            Let's Discuss Your Next Project.
          </h2>
          <p className="text-slate-655 dark:text-slate-350">
            Ready to scale your business presence and simplify operations? Connect with our engineering partners directly via email.
          </p>
        </div>

        {/* Channels Cards Grid - Centered single card for clean appearance */}
        <div className="flex justify-center items-stretch w-full">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5 }}
            className="w-full max-w-md p-8 rounded-3xl bg-white dark:bg-dark-card border border-slate-200/50 dark:border-slate-800/50 shadow-sm hover:shadow-xl hover:border-slate-300 dark:hover:border-slate-700 transition-all duration-350 flex flex-col justify-between text-center items-center"
          >
            <div className="flex flex-col items-center">
              {/* Decorative Gradient Top border */}
              <div className="h-1.5 w-16 rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 mb-8" />
              
              {/* Icon */}
              <div className="h-12 w-12 rounded-2xl bg-blue-500/10 dark:bg-accent/10 text-primary dark:text-accent flex items-center justify-center mb-6">
                <Mail size={24} />
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
                Email Us
              </h3>

              {/* Description */}
              <p className="text-sm text-slate-605 dark:text-slate-400 leading-relaxed mb-6">
                Send us your project specifications, operational scopes, or general inquiries.
              </p>
            </div>

            {/* Info and button */}
            <div className="w-full">
              <span className="block text-lg font-bold text-slate-950 dark:text-white mb-5 hover:text-primary dark:hover:text-accent transition-colors">
                zenkaydigital@gmail.com
              </span>
              
              <a
                href="mailto:zenkaydigital@gmail.com"
                className="w-full py-3.5 px-4 bg-slate-50 hover:bg-primary dark:bg-slate-800/40 dark:hover:bg-accent text-slate-800 hover:text-white dark:text-slate-200 dark:hover:text-slate-950 font-bold rounded-2xl text-sm transition-all flex items-center justify-center gap-1.5 border border-slate-200/50 dark:border-slate-750/50"
              >
                <span>Send Email</span>
                <ArrowUpRight size={14} />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Trust response promise banner */}
        <div className="mt-16 p-6 rounded-3xl bg-slate-100/50 dark:bg-dark-card/30 border border-slate-200/40 dark:border-slate-800/40 text-center max-w-xl mx-auto space-y-2">
          <p className="text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-300">
            ✓ Phone and WhatsApp contact details are provided directly upon project alignment.
          </p>
          <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400">
            Response Promise: We typically respond to all project inquiries within one business day.
          </p>
        </div>

      </div>
    </section>
  );
}
