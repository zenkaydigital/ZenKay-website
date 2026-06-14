'use5 client'; // Wait! Typo 'use5' ? Let me write 'use client'
'use client';

import React from "react";
import { motion } from "framer-motion";
import { AlertTriangle, CheckCircle, ArrowRight, ShieldAlert, Sparkles } from "lucide-react";

const comparisonData = [
  {
    problem: "Outdated websites that fail to convert",
    solution: "High-Converting Websites",
    details: "We build custom React & Next.js sites optimized for conversion rates, mobile devices, and core web vitals."
  },
  {
    problem: "Lack of online visibility",
    solution: "Organic SEO & Keyword Ranking",
    details: "We execute structured SEO keyword research and content optimizations to attract high-intent buyers from Google."
  },
  {
    problem: "Manual business processes",
    solution: "Workflow Automation Pipelines",
    details: "We automate repetitive database entries, calendar invites, and customer notifications, saving hours daily."
  },
  {
    problem: "Weak social media presence",
    solution: "Cohesive Social Management",
    details: "We plan, design, and manage content calendars that establish authority and grow active communities."
  },
  {
    problem: "Poor lead generation",
    solution: "Targeted Lead Funnels",
    details: "We design optimized landing pages and marketing campaigns aimed at driving qualified project inquiries."
  },
  {
    problem: "Disconnected digital tools",
    solution: "System & API Integrations",
    details: "We sync CRM databases, email marketing tools, and internal task managers so they communicate automatically."
  }
];

export default function ProblemSolution() {
  return (
    <section id="why-zenkay" className="py-20 bg-slate-50 dark:bg-dark-bg/40 relative overflow-hidden">
      {/* Decorative gradients */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-primary/5 rounded-full blur-[90px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-accent/5 rounded-full blur-[90px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-sm font-bold tracking-wider text-primary dark:text-accent uppercase block mb-3">
            Relevance & Strategy
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mb-4">
            Growing a Business Shouldn't Feel Complicated.
          </h2>
          <p className="text-slate-650 dark:text-slate-350">
            Disconnected tools, silent socials, and outdated designs slow operations. We replace friction with unified digital strategies.
          </p>
        </div>

        {/* Problem vs Solution Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {comparisonData.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: idx * 0.08, duration: 0.5 }}
              className="group flex flex-col p-6 rounded-3xl bg-white dark:bg-dark-card border border-slate-200/50 dark:border-slate-800/50 shadow-sm hover:shadow-lg transition-all"
            >
              {/* Problem Block */}
              <div className="flex items-start gap-3 pb-5 border-b border-dashed border-slate-100 dark:border-slate-800/50">
                <div className="h-8 w-8 rounded-lg bg-red-500/10 text-red-500 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <ShieldAlert size={16} />
                </div>
                <div>
                  <span className="text-xs text-red-500 font-bold uppercase tracking-wider block mb-1">Pain Point</span>
                  <p className="text-sm font-semibold text-slate-700 dark:text-slate-300 leading-snug">
                    {item.problem}
                  </p>
                </div>
              </div>

              {/* Solution Block */}
              <div className="flex items-start gap-3 pt-5 mt-auto">
                <div className="h-8 w-8 rounded-lg bg-emerald-500/10 text-emerald-500 flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:scale-105 transition-transform">
                  <CheckCircle size={16} />
                </div>
                <div>
                  <span className="text-xs text-emerald-500 font-bold uppercase tracking-wider block mb-1">ZenKay Solution</span>
                  <h4 className="text-base font-bold text-slate-900 dark:text-white mb-2">
                    {item.solution}
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    {item.details}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Quick Action Banner */}
        <div className="mt-16 text-center">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 text-sm font-bold text-primary dark:text-accent group hover:underline"
          >
            <span>Simplify your operations today</span>
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

      </div>
    </section>
  );
}
