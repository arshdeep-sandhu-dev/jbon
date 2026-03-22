"use client";

import { motion } from "framer-motion";
import { SIGNATURE_DISHES } from "@/lib/data";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

export default function SignatureDishes() {
  return (
    <section id="signatures" className="bg-green py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="text-orange font-body font-semibold text-sm uppercase tracking-widest">
            Signature Dishes
          </span>
          <h2 className="font-display font-[800] text-3xl sm:text-4xl lg:text-5xl text-white mt-3">
            The Ones You&apos;ll Keep Coming Back For
          </h2>
        </div>

        {/* Grid */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {SIGNATURE_DISHES.map((dish, i) => (
            <motion.div
              key={i}
              variants={item}
              whileHover={{ y: -8, scale: 1.02 }}
              className="bg-cream rounded-2xl p-8 text-center cursor-default border-2 border-transparent hover:border-orange transition-colors"
            >
              <span className="text-7xl block mb-4">{dish.emoji}</span>
              {dish.badge && (
                <span className="inline-block bg-orange text-white text-xs font-body font-bold px-3 py-1 rounded-full mb-3">
                  {dish.badge}
                </span>
              )}
              <h3 className="font-display font-bold text-green text-lg sm:text-xl mb-2">
                {dish.name}
              </h3>
              <p className="font-body text-charcoal/70 text-sm leading-relaxed">
                {dish.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
