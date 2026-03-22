import { RESTAURANT } from "@/lib/data";

const floatingEmojis = [
  { emoji: "🍜", className: "top-10 left-[10%]", delay: "0s" },
  { emoji: "🧋", className: "top-16 right-[15%]", delay: "0.8s" },
  { emoji: "🥟", className: "bottom-12 left-[20%]", delay: "1.6s" },
  { emoji: "🌶️", className: "bottom-16 right-[25%]", delay: "0.4s" },
  { emoji: "🍊", className: "top-1/2 left-[5%]", delay: "1.2s" },
];

export default function CTABanner() {
  return (
    <section className="relative bg-charcoal py-20 sm:py-28 overflow-hidden">
      {/* Floating emojis */}
      {floatingEmojis.map((item, i) => (
        <span
          key={i}
          className={`absolute text-3xl sm:text-4xl opacity-10 animate-float ${item.className}`}
          style={{ animationDelay: item.delay }}
        >
          {item.emoji}
        </span>
      ))}

      <div className="relative z-10 max-w-3xl mx-auto px-4 text-center">
        <span className="text-orange font-body font-semibold text-sm uppercase tracking-widest">
          Ready to Eat?
        </span>
        <h2 className="font-display font-[800] text-3xl sm:text-4xl lg:text-5xl text-white mt-4 mb-4">
          Find the Truck Tonight.
        </h2>
        <p className="font-body text-white/50 text-base sm:text-lg max-w-xl mx-auto mb-8">
          Parked on UTSA Blvd. Open until midnight — or 1AM on weekends.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={`tel:${RESTAURANT.phone.replace(/[^0-9]/g, "")}`}
            className="bg-orange hover:bg-orange-light text-white font-display font-bold text-sm sm:text-base px-8 py-3 rounded-full transition-colors"
          >
            Call Us
          </a>
          <a
            href={RESTAURANT.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="border-2 border-white text-white hover:bg-white hover:text-charcoal font-display font-bold text-sm sm:text-base px-8 py-3 rounded-full transition-colors"
          >
            Get Directions
          </a>
        </div>
      </div>
    </section>
  );
}
