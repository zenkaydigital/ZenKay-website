'use client';

import React from "react";
import { Linkedin, Instagram, Facebook } from "lucide-react";

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Work", href: "#portfolio" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" }
];

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-400 border-t border-slate-800">
      
      {/* Upper Footer: Branding & Details */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          
          {/* Brand Col */}
          <div className="lg:col-span-5 flex flex-col items-start">
            <a href="#home" className="flex items-center gap-3 mb-5 group">
              <div className="h-9 w-9 rounded-full overflow-hidden bg-slate-100 flex-shrink-0 shadow-sm">
                <img
                  src="/images/logo.jfif"
                  alt="ZenKay Digital Logo"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    (e.target as any).src = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='40' height='40' viewBox='0 0 40 40'><rect width='40' height='40' fill='%232563EB'/><text x='15' y='25' fill='white' font-family='sans-serif' font-size='16' font-weight='bold'>Z</text></svg>";
                  }}
                />
              </div>
              <span className="font-bold text-lg text-white tracking-tight">
                ZenKay <span className="text-accent font-semibold font-sans">Digital</span>
              </span>
            </a>
            <p className="text-sm text-slate-400 leading-relaxed mb-6 max-w-sm">
              We focus on practical solutions, transparent communication, and long-term partnerships. Growth, Simplified.
            </p>
            
            {/* Social List */}
            <div className="flex items-center gap-3">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="h-10 w-10 rounded-xl bg-slate-800 hover:bg-primary hover:text-white flex items-center justify-center transition-colors text-slate-400"
                aria-label="LinkedIn Profile"
              >
                <Linkedin size={18} />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="h-10 w-10 rounded-xl bg-slate-800 hover:bg-pink-600 hover:text-white flex items-center justify-center transition-colors text-slate-400"
                aria-label="Instagram Profile"
              >
                <Instagram size={18} />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="h-10 w-10 rounded-xl bg-slate-800 hover:bg-blue-600 hover:text-white flex items-center justify-center transition-colors text-slate-400"
                aria-label="Facebook Profile"
              >
                <Facebook size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links Col */}
          <div className="lg:col-span-3 lg:col-start-7 flex flex-col items-start">
            <h4 className="text-white text-sm font-bold uppercase tracking-wider mb-5">
              Quick Navigation
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Tagline Col */}
          <div className="lg:col-span-3 flex flex-col items-start text-left">
            <h4 className="text-white text-sm font-bold uppercase tracking-wider mb-5">
              Our Agency Focus
            </h4>
            <p className="text-sm text-slate-400 leading-relaxed">
              We replace technical complexity with operational outcome models, ensuring your digital growth is practical and measurable.
            </p>
          </div>

        </div>
      </div>

      {/* Lower Footer: Copyright details & Policies */}
      <div className="bg-slate-950/60 py-6 border-t border-slate-800/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <span>&copy; 2026 ZenKay Digital. All Rights Reserved.</span>
          <div className="flex gap-6">
            <a href="#home" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#home" className="hover:text-white transition-colors">Terms & Conditions</a>
          </div>
        </div>
      </div>

    </footer>
  );
}

// custom WhatsApp SVG Icon helper
function WhatsAppIcon({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M12.012 2c-5.506 0-9.988 4.482-9.988 9.988 0 1.76.46 3.473 1.334 4.985L2 22l5.233-1.373c1.472.802 3.125 1.226 4.779 1.227h.005c5.502 0 9.988-4.487 9.988-9.99A9.93 9.93 0 0 0 12.012 2zm0 1.664c4.587 0 8.32 3.733 8.32 8.324 0 2.22-.876 4.308-2.47 5.901a8.267 8.267 0 0 1-5.85 2.42h-.004c-1.503 0-2.98-.394-4.276-1.14l-.307-.182-3.18.834.85-3.097-.2-.318a8.28 8.28 0 0 1-1.267-4.417c0-4.591 3.737-8.325 8.334-8.325zM9.467 7.747c-.167 0-.342.02-.505.093-.162.072-.378.2-.533.37-.156.17-.594.58-.594 1.417 0 .836.608 1.644.693 1.758.084.113 1.196 1.826 2.898 2.56.405.174.72.279.966.357.407.129.778.11 1.07.067.327-.048 1.008-.412 1.15-.81.141-.399.141-.741.098-.813-.042-.072-.156-.113-.327-.199-.17-.085-1.008-.497-1.164-.553-.156-.057-.27-.086-.384.085-.114.17-.44.553-.54.667-.1.114-.199.128-.37.043-.17-.086-.719-.265-1.37-.845-.506-.45-847-.948-.946-1.12-.099-.17-.01-.263.076-.348.077-.076.17-.2.256-.3.085-.1.114-.17.17-.284.057-.114.029-.214-.014-.3-.043-.085-.384-.926-.527-1.268-.139-.336-.28-.29-.385-.295-.1-.005-.213-.005-.313-.005z" />
    </svg>
  );
}
