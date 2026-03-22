"use client";

import { motion } from "framer-motion";
import { MENU_CATEGORIES, RESTAURANT } from "@/lib/data";

export default function FullMenu() {
  const midpoint = Math.ceil(MENU_CATEGORIES.length / 2);
  const leftCol = MENU_CATEGORIES.slice(0, midpoint);
  const rightCol = MENU_CATEGORIES.slice(midpoint);

  return (
    <section id="menu" className="bg-cream py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <span className="text-orange font-body font-semibold text-sm uppercase tracking-widest">
            Full Menu
          </span>
          <h2 className="font-display font-[800] text-3xl sm:text-4xl lg:text-5xl text-green mt-3">
            Everything We Serve
          </h2>
          <p className="font-body text-charcoal/60 text-base mt-3 max-w-lg mx-auto">
            Everything made fresh. Portions that don&apos;t quit.
          </p>
        </motion.div>

        {/* Two columns */}
        <div className="grid md:grid-cols-2 gap-10 lg:gap-16">
          {[leftCol, rightCol].map((col, colIdx) => (
            <div key={colIdx} className="flex flex-col gap-10">
              {col.map((category) => (
                <motion.div
                  key={category.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                >
                  <h3 className="font-display font-bold text-green text-xl sm:text-2xl mb-1">
                    {category.emoji} {category.label}
                  </h3>
                  <div className="h-0.5 w-16 bg-orange mb-5" />

                  <div className="flex flex-col">
                    {category.items.map((menuItem, idx) => (
                      <div
                        key={idx}
                        className={`py-4 ${
                          idx < category.items.length - 1
                            ? "border-b border-dashed border-green/20"
                            : ""
                        }`}
                      >
                        <div className="flex items-start gap-2 flex-wrap">
                          <span className="font-body font-semibold text-charcoal text-sm sm:text-base">
                            {menuItem.name}
                          </span>
                          {menuItem.popular && (
                            <span className="text-xs bg-orange/10 text-orange font-body font-semibold px-2 py-0.5 rounded-full">
                              ⭐ Popular
                            </span>
                          )}
                          {menuItem.vegetarian && (
                            <span className="text-xs bg-green-light/10 text-green-light font-body font-semibold px-2 py-0.5 rounded-full">
                              🌿 Vegetarian
                            </span>
                          )}
                        </div>
                        {menuItem.description && (
                          <p className="font-body text-charcoal/50 text-xs sm:text-sm mt-1">
                            {menuItem.description}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          ))}
        </div>

        {/* Bottom note */}
        <p className="text-center font-body text-charcoal/40 text-xs sm:text-sm mt-14">
          Menu subject to change · Takeout only · {RESTAURANT.priceNote}
        </p>
      </div>
    </section>
  );
}
