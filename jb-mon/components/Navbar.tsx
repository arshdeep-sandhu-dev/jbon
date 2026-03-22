"use client";

import { useState, useEffect } from "react";
import { RESTAURANT } from "@/lib/data";

const NAV_LINKS = [
  { label: "Menu", href: "#menu" },
  { label: "About", href: "#about" },
  { label: "Hours", href: "#hours" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-cream shadow-md border-b-2 border-green"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <a href="#" className="flex flex-col leading-tight">
            <span
              className={`font-display font-[800] text-xl sm:text-2xl tracking-tight ${
                scrolled ? "text-green" : "text-white"
              }`}
            >
              J.B MON 🚚
            </span>
            <span className="text-orange text-[10px] sm:text-xs uppercase tracking-widest font-body font-semibold">
              Thai &amp; Asian Cuisine
            </span>
          </a>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`font-body font-medium text-sm transition-colors hover:text-orange ${
                  scrolled ? "text-charcoal" : "text-white"
                }`}
              >
                {link.label}
              </a>
            ))}
            <a
              href={RESTAURANT.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-orange hover:bg-orange-light text-white font-body font-semibold text-sm px-5 py-2 rounded-full transition-colors"
            >
              Find Us 📍
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className={`md:hidden text-2xl ${
              scrolled ? "text-green" : "text-white"
            }`}
            aria-label="Toggle menu"
          >
            {mobileOpen ? "✕" : "☰"}
          </button>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="md:hidden pb-4 flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`font-body font-medium text-sm ${
                  scrolled ? "text-charcoal" : "text-white"
                } hover:text-orange`}
              >
                {link.label}
              </a>
            ))}
            <a
              href={RESTAURANT.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-orange hover:bg-orange-light text-white font-body font-semibold text-sm px-5 py-2 rounded-full transition-colors text-center"
            >
              Find Us 📍
            </a>
          </div>
        )}
      </div>
    </nav>
  );
}
