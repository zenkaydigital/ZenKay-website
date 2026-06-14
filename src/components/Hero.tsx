'use client';

import React from "react";
import { motion as motionFramer } from "framer-motion";
import { ArrowRight, Sparkles, CheckCircle2 } from "lucide-react";

export default function Hero() {
  const trustIndicators = [
    "20+ Projects Built",
    "Modern Technology Stack",
    "Transparent Communication",
    "Long-Term Partnership"
  ];

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-28 pb-16 overflow-hidden bg-gradient-to-b from-slate-50 via-white to-slate-50 dark:from-dark-bg dark:via-dark-bg dark:to-dark-bg"
    >
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-35 dark:opacity-10 pointer-events-none" />

      {/* Decorative Glow Orbs */}
      <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-primary/20 dark:bg-primary/10 rounded-full blur-[100px] animate-pulse-slow pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/10 w-96 h-96 bg-accent/20 dark:bg-accent/10 rounded-full blur-[100px] animate-float pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Hero Typography */}
          <motionFramer.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 flex flex-col items-start text-left"
          >
            {/* Tagline Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 dark:bg-blue-900/30 border border-blue-200/50 dark:border-blue-800/50 text-blue-600 dark:text-blue-400 mb-6 text-sm font-semibold tracking-wide">
              <Sparkles size={14} />
              <span>Growth, Simplified.</span>
            </div>

            {/* Headline (Answers: What do you do?) */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.1] mb-6">
              Digital Solutions That Help{" "}
              <span className="bg-gradient-to-r from-primary via-blue-500 to-accent bg-clip-text text-transparent">
                Businesses Grow.
              </span>
            </h1>

            {/* Subheadline (Answers: Who it helps & Why it matters) */}
            <p className="text-lg text-slate-650 dark:text-slate-350 max-w-xl mb-6 leading-relaxed">
              From websites and business tools to marketing, automation, and AI solutions, ZenKay Digital helps businesses build, scale, and simplify their digital presence.
            </p>

            {/* Trust Markers Checklist */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-4 mb-8 w-full max-w-md">
              {trustIndicators.map((text, idx) => (
                <div key={idx} className="flex items-center gap-2.5 text-sm font-medium text-slate-700 dark:text-slate-300">
                  <CheckCircle2 size={16} className="text-accent flex-shrink-0" />
                  <span>{text}</span>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <a
                href="#contact"
                className="inline-flex items-center justify-center px-8 py-4 bg-primary hover:bg-primary/95 text-white font-semibold rounded-2xl text-base shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/35 hover:translate-y-[-2px] transition-all gap-2"
              >
                <span>Book a Free Consultation</span>
                <ArrowRight size={18} />
              </a>
              <a
                href="#services"
                className="inline-flex items-center justify-center px-8 py-4 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/80 text-slate-800 dark:text-white font-semibold rounded-2xl text-base transition-all hover:shadow-md"
              >
                Explore Services
              </a>
            </div>
          </motionFramer.div>

          {/* Hero Illustration (Right) */}
          <motionFramer.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-5 flex justify-center relative"
          >
            <div className="relative w-full max-w-[460px] aspect-square rounded-3xl bg-gradient-to-tr from-white/30 to-white/10 dark:from-slate-800/30 dark:to-slate-800/10 border border-slate-200/50 dark:border-slate-700/50 shadow-2xl backdrop-blur-sm p-6 flex items-center justify-center">
              
              <svg
                width="100%"
                height="100%"
                viewBox="0 0 400 400"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full h-full max-h-[380px]"
              >
                {/* Background Grid Lines */}
                <path d="M 0 100 L 400 100" stroke="currentColor" className="text-slate-200/40 dark:text-slate-800/30" strokeWidth="1" />
                <path d="M 0 200 L 400 200" stroke="currentColor" className="text-slate-200/40 dark:text-slate-800/30" strokeWidth="1" />
                <path d="M 0 300 L 400 300" stroke="currentColor" className="text-slate-200/40 dark:text-slate-800/30" strokeWidth="1" />
                <path d="M 100 0 L 100 400" stroke="currentColor" className="text-slate-200/40 dark:text-slate-800/30" strokeWidth="1" />
                <path d="M 200 0 L 200 400" stroke="currentColor" className="text-slate-200/40 dark:text-slate-800/30" strokeWidth="1" />
                <path d="M 300 0 L 300 400" stroke="currentColor" className="text-slate-200/40 dark:text-slate-800/30" strokeWidth="1" />

                {/* Animated Path Connections */}
                <motionFramer.path
                  d="M 50 200 Q 150 50, 200 200 T 350 200"
                  stroke="url(#svg-gradient-1)"
                  strokeWidth="3"
                  strokeLinecap="round"
                  fill="none"
                  initial={{ strokeDasharray: "15 300", strokeDashoffset: 0 }}
                  animate={{ strokeDashoffset: -315 }}
                  transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
                />
                
                <motionFramer.path
                  d="M 100 300 C 150 150, 250 150, 300 300"
                  stroke="url(#svg-gradient-2)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  fill="none"
                  initial={{ strokeDasharray: "20 400", strokeDashoffset: 0 }}
                  animate={{ strokeDashoffset: -420 }}
                  transition={{ repeat: Infinity, duration: 6, ease: "linear" }}
                />

                {/* Connecting Lines */}
                <line x1="200" y1="90" x2="110" y2="210" stroke="currentColor" className="text-slate-300 dark:text-slate-700" strokeWidth="2" strokeDasharray="4 4" />
                <line x1="200" y1="90" x2="290" y2="210" stroke="currentColor" className="text-slate-300 dark:text-slate-700" strokeWidth="2" strokeDasharray="4 4" />
                <line x1="110" y1="210" x2="200" y2="310" stroke="currentColor" className="text-slate-300 dark:text-slate-700" strokeWidth="2" strokeDasharray="4 4" />
                <line x1="290" y1="210" x2="200" y2="310" stroke="currentColor" className="text-slate-300 dark:text-slate-700" strokeWidth="2" strokeDasharray="4 4" />
                <line x1="110" y1="210" x2="290" y2="210" stroke="currentColor" className="text-slate-300 dark:text-slate-700" strokeWidth="1.5" />

                {/* Center Node */}
                <motionFramer.circle
                  cx="200"
                  cy="200"
                  r="28"
                  fill="url(#circle-radial-gradient)"
                  animate={{ r: [28, 32, 28] }}
                  transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                />
                <circle cx="200" cy="200" r="14" fill="#2563EB" />
                <circle cx="200" cy="200" r="6" fill="#06B6D4" />

                {/* Node 1 */}
                <motionFramer.g animate={{ y: [0, -8, 0] }} transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}>
                  <circle cx="200" cy="90" r="22" fill="url(#node-grad-1)" />
                  <circle cx="200" cy="90" r="16" className="fill-white dark:fill-slate-900" />
                  <rect x="190" y="83" width="20" height="12" rx="2" fill="#2563EB" />
                  <line x1="187" y1="96" x2="213" y2="96" stroke="#2563EB" strokeWidth="2" />
                </motionFramer.g>

                {/* Node 2 */}
                <motionFramer.g animate={{ y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 0.5 }}>
                  <circle cx="110" cy="210" r="22" fill="url(#node-grad-2)" />
                  <circle cx="110" cy="210" r="16" className="fill-white dark:fill-slate-900" />
                  <rect x="102" y="204" width="4" height="12" fill="#06B6D4" rx="1" />
                  <rect x="108" y="198" width="4" height="18" fill="#06B6D4" rx="1" />
                  <rect x="114" y="208" width="4" height="8" fill="#06B6D4" rx="1" />
                </motionFramer.g>

                {/* Node 3 */}
                <motionFramer.g animate={{ y: [0, -6, 0] }} transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut", delay: 1 }}>
                  <circle cx="290" cy="210" r="22" fill="url(#node-grad-3)" />
                  <circle cx="290" cy="210" r="16" className="fill-white dark:fill-slate-900" />
                  <circle cx="290" cy="210" r="6" stroke="#2563EB" strokeWidth="3" />
                  <line x1="290" y1="200" x2="290" y2="204" stroke="#2563EB" strokeWidth="2.5" />
                  <line x1="290" y1="216" x2="290" y2="220" stroke="#2563EB" strokeWidth="2.5" />
                  <line x1="280" y1="210" x2="284" y2="210" stroke="#2563EB" strokeWidth="2.5" />
                  <line x1="296" y1="210" x2="300" y2="210" stroke="#2563EB" strokeWidth="2.5" />
                </motionFramer.g>

                {/* Node 4 */}
                <motionFramer.g animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 5.5, ease: "easeInOut", delay: 1.5 }}>
                  <circle cx="200" cy="310" r="22" fill="url(#node-grad-4)" />
                  <circle cx="200" cy="310" r="16" className="fill-white dark:fill-slate-900" />
                  <path d="M 194 313 A 4 4 0 0 1 194 305 A 5 5 0 0 1 204 303 A 5 5 0 0 1 206 313 Z" fill="#06B6D4" />
                </motionFramer.g>

                {/* SVG gradients */}
                <defs>
                  <linearGradient id="svg-gradient-1" x1="50" y1="200" x2="350" y2="200" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#2563EB" />
                    <stop offset="50%" stopColor="#06B6D4" />
                    <stop offset="100%" stopColor="#3B82F6" />
                  </linearGradient>
                  
                  <linearGradient id="svg-gradient-2" x1="100" y1="300" x2="300" y2="300" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#06B6D4" />
                    <stop offset="100%" stopColor="#2563EB" />
                  </linearGradient>

                  <radialGradient id="circle-radial-gradient" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#2563EB" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="#06B6D4" stopOpacity="0" />
                  </radialGradient>

                  <linearGradient id="node-grad-1" x1="178" y1="68" x2="222" y2="112" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#2563EB" />
                    <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.2" />
                  </linearGradient>
                  
                  <linearGradient id="node-grad-2" x1="88" y1="188" x2="132" y2="232" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#06B6D4" />
                    <stop offset="100%" stopColor="#22D3EE" stopOpacity="0.2" />
                  </linearGradient>

                  <linearGradient id="node-grad-3" x1="268" y1="188" x2="312" y2="232" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#3B82F6" />
                    <stop offset="100%" stopColor="#2563EB" stopOpacity="0.2" />
                  </linearGradient>

                  <linearGradient id="node-grad-4" x1="178" y1="288" x2="222" y2="332" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#22D3EE" />
                    <stop offset="100%" stopColor="#06B6D4" stopOpacity="0.2" />
                  </linearGradient>
                </defs>
              </svg>

              {/* Floating Decorative Badges */}
              <div className="absolute top-6 left-6 px-3 py-1.5 bg-white dark:bg-slate-900 shadow-md border border-slate-200/50 dark:border-slate-800/50 rounded-xl text-xs flex items-center gap-1.5 animate-float pointer-events-none">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-ping" />
                <span className="font-semibold text-slate-755 dark:text-slate-300">Fast Loading</span>
              </div>

              <div className="absolute bottom-6 right-6 px-3 py-1.5 bg-white dark:bg-slate-900 shadow-md border border-slate-200/50 dark:border-slate-800/50 rounded-xl text-xs flex items-center gap-1.5 animate-float pointer-events-none [animation-delay:2s]">
                <span className="text-blue-500 font-bold">20+</span>
                <span className="font-semibold text-slate-755 dark:text-slate-300">Built Projects</span>
              </div>
            </div>
          </motionFramer.div>
          
        </div>
      </div>
    </section>
  );
}
