"use client";

import { motion } from "framer-motion";
import { HOURS, RESTAURANT } from "@/lib/data";

export default function HoursLocation() {
  const todayIndex = new Date().getDay();
  // JS: 0=Sun, 1=Mon... Our HOURS array: 0=Mon, 1=Tue... 6=Sun
  const hoursIndex = todayIndex === 0 ? 6 : todayIndex - 1;

  return (
    <section id="hours" className="bg-green py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-start">
        {/* Left — Hours */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="text-orange font-body font-semibold text-sm uppercase tracking-widest">
            Hours &amp; Location
          </span>
          <h2 className="font-display font-[800] text-3xl sm:text-4xl text-white mt-3 mb-8">
            Come Find Us
          </h2>

          <div className="flex flex-col gap-2">
            {HOURS.map((entry, i) => {
              const isToday = i === hoursIndex;
              return (
                <div
                  key={entry.day}
                  className={`flex items-center justify-between px-4 py-2.5 rounded-lg font-body text-sm sm:text-base ${
                    isToday
                      ? "bg-orange text-white font-semibold"
                      : "text-white/80"
                  }`}
                >
                  <span>{entry.day}</span>
                  <span className={entry.closed ? "text-white/40" : ""}>
                    {entry.closed
                      ? "Closed"
                      : `${entry.open} – ${entry.close}`}
                  </span>
                </div>
              );
            })}
          </div>

          <p className="font-body text-white/40 text-xs mt-4">
            Hours may vary — follow us on Facebook for updates
          </p>
        </motion.div>

        {/* Right — Location card */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="bg-cream rounded-2xl p-8 sm:p-10"
        >
          <span className="text-5xl block mb-4">📍</span>
          <h3 className="font-display font-bold text-green text-xl sm:text-2xl mb-1">
            {RESTAURANT.address}
          </h3>
          <p className="text-orange font-body text-sm mb-4">
            Near UTSA Boulevard
          </p>
          <p className="font-body text-charcoal text-base mb-6">
            {RESTAURANT.phone}
          </p>

          <a
            href={RESTAURANT.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-orange hover:bg-orange-light text-white font-display font-bold text-sm px-6 py-3 rounded-full transition-colors mb-6"
          >
            Get Directions →
          </a>

          <p className="font-body text-charcoal/50 text-xs mb-4">
            Food truck · Outdoor ordering · Takeout only
          </p>

          <a
            href={RESTAURANT.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-body text-green hover:text-orange text-sm font-medium transition-colors"
          >
            Follow us for real-time updates 📱
          </a>
        </motion.div>
      </div>
    </section>
  );
}
