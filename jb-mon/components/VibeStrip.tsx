"use client";

import { motion } from "framer-motion";
import { VIBES } from "@/lib/data";

export default function VibeStrip() {
  return (
    <section className="bg-cream border-t-2 border-b-2 border-green/10 py-10 sm:py-14">
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-6">
        {VIBES.map((vibe, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
            whileHover={{ y: -4 }}
            className="flex flex-col items-center text-center p-6 rounded-2xl bg-white/60 hover:border-b-4 hover:border-orange transition-all cursor-default"
          >
            <span className="text-5xl mb-3">{vibe.icon}</span>
            <span className="font-display font-bold text-green text-sm sm:text-base">
              {vibe.label}
            </span>
            <span className="font-body text-charcoal/60 text-xs sm:text-sm mt-1">
              {vibe.sublabel}
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
