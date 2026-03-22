"use client";

import { motion } from "framer-motion";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15 } },
};

const item = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-green"
    >
      {/* Organic blob */}
      <div
        className="absolute top-[-10%] right-[-10%] w-[60%] h-[60%] opacity-15"
        style={{
          background: "var(--orange)",
          borderRadius: "30% 70% 70% 30% / 30% 30% 70% 70%",
        }}
      />

      {/* Decorative Thai text */}
      <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white/[0.04] text-[20rem] sm:text-[30rem] font-thai font-bold select-none pointer-events-none leading-none">
        ไทย
      </span>

      {/* Content */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 text-center px-4 max-w-4xl mx-auto flex flex-col items-center"
      >
        {/* Badge */}
        <motion.div
          variants={item}
          className="inline-flex items-center gap-2 bg-orange text-white text-xs sm:text-sm font-body font-semibold px-4 py-2 rounded-full mb-8 animate-pulse-slow"
        >
          🚚 Now Open Until Midnight
        </motion.div>

        {/* Headlines */}
        <motion.h1
          variants={item}
          className="font-display font-[800] text-5xl sm:text-7xl lg:text-8xl text-white leading-[1.05] tracking-tight"
        >
          Late Night.
        </motion.h1>
        <motion.h1
          variants={item}
          className="font-display font-[800] text-5xl sm:text-7xl lg:text-8xl text-white leading-[1.05] tracking-tight"
        >
          Thai Food.
        </motion.h1>
        <motion.h1
          variants={item}
          className="font-display font-[800] text-5xl sm:text-7xl lg:text-8xl text-orange leading-[1.05] tracking-tight"
        >
          Done Right.
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          variants={item}
          className="mt-6 text-white/80 font-body text-base sm:text-lg max-w-2xl leading-relaxed"
        >
          Authentic Thai &amp; Asian street food — parked near UTSA and serving
          San Antonio&apos;s best Pad Thai, Sesame Chicken, and Orange Chicken
          until the night is done.
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          variants={item}
          className="mt-8 flex flex-col sm:flex-row gap-4"
        >
          <a
            href="#menu"
            className="bg-orange hover:bg-orange-light text-white font-display font-bold text-base sm:text-lg px-8 py-4 rounded-full transition-colors"
          >
            See Our Menu
          </a>
          <a
            href="https://www.google.com/maps/search/?api=1&query=7038+UTSA+Blvd+San+Antonio+TX+78249"
            target="_blank"
            rel="noopener noreferrer"
            className="border-2 border-white text-white hover:bg-white hover:text-green font-display font-bold text-base sm:text-lg px-8 py-4 rounded-full transition-colors"
          >
            Find the Truck 📍
          </a>
        </motion.div>

        {/* Floating truck */}
        <motion.div
          variants={item}
          className="mt-10 text-7xl sm:text-8xl animate-float"
          style={{
            filter: "drop-shadow(0 8px 24px rgba(244, 99, 30, 0.4))",
          }}
        >
          🚚
        </motion.div>

        {/* Stats bar */}
        <motion.div
          variants={item}
          className="mt-8 flex flex-wrap items-center justify-center gap-3 text-white/70 text-xs sm:text-sm font-body"
        >
          <span>Open 6 Nights a Week</span>
          <span className="text-orange">·</span>
          <span>Near UTSA Blvd</span>
          <span className="text-orange">·</span>
          <span>Until 1AM on Weekends</span>
        </motion.div>
      </motion.div>

      {/* Wave divider */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none">
        <svg
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="w-full h-16 sm:h-24"
        >
          <path
            d="M0 60L48 52C96 44 192 28 288 24C384 20 480 28 576 40C672 52 768 68 864 72C960 76 1056 68 1152 56C1248 44 1344 28 1392 20L1440 12V120H1392C1344 120 1248 120 1152 120C1056 120 960 120 864 120C768 120 672 120 576 120C480 120 384 120 288 120C192 120 96 120 48 120H0V60Z"
            fill="#FFF8EE"
          />
        </svg>
      </div>
    </section>
  );
}
