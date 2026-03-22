"use client";

import { motion } from "framer-motion";

const floatingEmojis = [
  { emoji: "🍜", className: "top-8 left-8", delay: 0 },
  { emoji: "🧋", className: "top-12 right-12", delay: 0.5 },
  { emoji: "🥟", className: "bottom-16 left-12", delay: 1.0 },
  { emoji: "🍊", className: "bottom-8 right-8", delay: 1.5 },
];

export default function About() {
  return (
    <section id="about" className="py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
        {/* Left — text */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-3 mb-4">
            <span className="text-orange font-body font-semibold text-sm uppercase tracking-widest">
              Our Story
            </span>
            <span className="h-px w-12 bg-orange" />
          </div>

          <h2 className="font-display font-[800] text-3xl sm:text-4xl lg:text-5xl text-green leading-tight mb-6">
            A Food Truck. A Family. A Flavor You Can&apos;t Forget.
          </h2>

          <p className="font-body text-charcoal/80 text-base leading-relaxed mb-4">
            Parked along UTSA Boulevard in San Antonio, J.B Mon Thai &amp; Asian
            Cuisine isn&apos;t your average food truck. What started as a passion
            for authentic Thai cooking has become a late-night institution — a
            place where students, night owls, and foodies line up for
            restaurant-quality dishes served from a truck with heart.
          </p>

          <p className="font-body text-charcoal/80 text-base leading-relaxed mb-6">
            The owners don&apos;t just cook — they care. Every plate is made
            fresh, every portion is generous, and every customer is treated like
            family. That dedication has turned J.B Mon into one of San
            Antonio&apos;s best-kept secrets — a cult favorite that people drive
            across town for.
          </p>

          {/* Pull quote */}
          <div className="border-l-4 border-orange pl-5 py-2 mb-8">
            <p className="font-body italic text-green text-base sm:text-lg">
              &quot;They stayed open past their hours just to fill our
              order.&quot;
            </p>
          </div>

          <a
            href="#menu"
            className="inline-block bg-orange hover:bg-orange-light text-white font-display font-bold text-sm sm:text-base px-6 py-3 rounded-full transition-colors"
          >
            See What We&apos;re Cooking →
          </a>
        </motion.div>

        {/* Right — visual */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative bg-green rounded-3xl min-h-[400px] flex items-center justify-center overflow-hidden"
        >
          {/* Floating emojis */}
          {floatingEmojis.map((item, i) => (
            <span
              key={i}
              className={`absolute text-3xl sm:text-4xl animate-float ${item.className}`}
              style={{ animationDelay: `${item.delay}s` }}
            >
              {item.emoji}
            </span>
          ))}

          {/* Center truck */}
          <span
            className="text-8xl sm:text-9xl animate-float"
            style={{
              filter: "drop-shadow(0 8px 24px rgba(244, 99, 30, 0.3))",
            }}
          >
            🚚
          </span>
        </motion.div>
      </div>
    </section>
  );
}
