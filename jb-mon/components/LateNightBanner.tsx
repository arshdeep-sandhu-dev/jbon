import { RESTAURANT } from "@/lib/data";

export default function LateNightBanner() {
  return (
    <section className="bg-orange py-16 sm:py-20">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <span className="text-5xl sm:text-6xl block mb-6 animate-pulse-slow">
          🌙
        </span>
        <h2 className="font-display font-[800] text-3xl sm:text-4xl lg:text-5xl text-white mb-4">
          Still Hungry at Midnight?
        </h2>
        <p className="font-body text-white/90 text-base sm:text-lg max-w-xl mx-auto mb-8">
          We&apos;re open until 12AM every night, and 1AM on Fridays and
          Saturdays. Come find us.
        </p>
        <a
          href={RESTAURANT.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-white text-orange font-display font-bold text-sm sm:text-base px-8 py-3 rounded-full hover:bg-cream transition-colors"
        >
          Get Directions 📍
        </a>
      </div>
    </section>
  );
}
