'use client';

import React from "react";
import { motion } from "framer-motion";
import { processData } from "@/data/agencyData";

export default function Process() {
  return (
    <section id="process" className="py-20 bg-white dark:bg-dark-bg relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-sm font-bold tracking-wider text-primary dark:text-accent uppercase block mb-3">
            Process
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mb-4">
            Our Project Lifecycle
          </h2>
          <p className="text-slate-655 dark:text-slate-350">
            We follow a structured, collaborative process to take your digital products from strategy to launch.
          </p>
        </div>

        {/* Timeline Path Container */}
        <div className="relative">
          
          {/* Vertical Center Line (Desktop only) */}
          <div className="absolute left-1/2 transform -translate-x-1/2 top-4 bottom-4 w-[2px] bg-slate-200 dark:bg-slate-800 hidden lg:block" />
          
          {/* Vertical Left Line (Mobile only) */}
          <div className="absolute left-4 transform -translate-x-1/2 top-4 bottom-4 w-[2px] bg-slate-200 dark:bg-slate-800 lg:hidden" />

          {/* Timeline Steps */}
          <div className="space-y-12 lg:space-y-20">
            {processData.map((step, idx) => {
              const isEven = idx % 2 === 0;

              return (
                <div
                  key={step.id}
                  className={`flex flex-col lg:flex-row relative items-start lg:items-center ${
                    isEven ? "lg:flex-row-reverse" : ""
                  }`}
                >
                  
                  {/* Timeline Glowing Dot */}
                  {/* Desktop placement */}
                  <div className="absolute left-1/2 transform -translate-x-1/2 h-10 w-10 rounded-full border-4 border-white dark:border-dark-bg bg-primary shadow-lg hidden lg:flex items-center justify-center text-white font-bold text-sm z-10">
                    {step.stepNumber}
                  </div>
                  {/* Mobile placement */}
                  <div className="absolute left-4 transform -translate-x-1/2 h-8 w-8 rounded-full border-2 border-white dark:border-dark-bg bg-primary shadow-md flex lg:hidden items-center justify-center text-white font-bold text-xs z-10">
                    {step.stepNumber}
                  </div>

                  {/* Left Side Content Container */}
                  <div className="w-full lg:w-1/2 lg:px-16" />

                  {/* Right Side Content Container */}
                  <motion.div
                    initial={{ opacity: 0, x: isEven ? -40 : 40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="w-full lg:w-1/2 pl-12 lg:pl-0 lg:px-16"
                  >
                    <div className="p-6 sm:p-8 rounded-3xl bg-slate-50 dark:bg-dark-card border border-slate-200/50 dark:border-slate-800/50 shadow-sm hover:shadow-md transition-all relative group">
                      
                      {/* Accent glow corner */}
                      <div className="absolute top-0 right-0 h-16 w-16 bg-gradient-to-bl from-primary/10 to-transparent rounded-tr-3xl rounded-bl-3xl opacity-0 group-hover:opacity-100 transition-opacity" />

                      <span className="block text-primary dark:text-accent font-bold text-lg mb-2">
                        Phase {step.stepNumber}
                      </span>
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
                        {step.title}
                      </h3>
                      <p className="text-sm sm:text-base text-slate-600 dark:text-slate-350 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </motion.div>

                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
