"use client";

import { motion } from "framer-motion";
import { TESTIMONIALS } from "@/lib/data";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const item = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

export default function Testimonials() {
  return (
    <section id="reviews" className="bg-cream py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="text-orange font-body font-semibold text-sm uppercase tracking-widest">
            What People Are Saying
          </span>
          <h2 className="font-display font-[800] text-3xl sm:text-4xl lg:text-5xl text-green mt-3">
            San Antonio Approved.
          </h2>
        </div>

        {/* Cards */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {TESTIMONIALS.map((testimonial, i) => (
            <motion.div
              key={i}
              variants={item}
              whileHover={{ y: -6 }}
              className="bg-green rounded-2xl p-8 border-b-4 border-orange relative"
            >
              {/* Decorative quote */}
              <span className="text-orange text-6xl font-display leading-none absolute top-4 right-6 opacity-60">
                &ldquo;
              </span>

              {/* Stars */}
              <div className="text-gold text-lg mb-4 tracking-wider">
                {"★".repeat(testimonial.stars)}
              </div>

              {/* Quote */}
              <p className="font-body italic text-white/90 text-sm sm:text-base leading-relaxed relative z-10">
                &ldquo;{testimonial.quote}&rdquo;
              </p>

              {testimonial.author && (
                <p className="font-body text-white/50 text-xs mt-4">
                  — {testimonial.author}
                </p>
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
