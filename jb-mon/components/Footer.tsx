import { RESTAURANT, HOURS } from "@/lib/data";

const quickLinks = [
  { label: "Menu", href: "#menu" },
  { label: "About", href: "#about" },
  { label: "Reviews", href: "#reviews" },
  { label: "Hours", href: "#hours" },
];

export default function Footer() {
  return (
    <footer className="relative bg-green overflow-hidden">
      {/* Scattered Thai characters */}
      <div className="absolute inset-0 pointer-events-none select-none">
        <span className="absolute top-8 left-[10%] text-white/[0.03] text-6xl font-thai">
          อาหาร
        </span>
        <span className="absolute bottom-12 right-[15%] text-white/[0.03] text-5xl font-thai">
          ไทย
        </span>
        <span className="absolute top-1/2 left-[60%] text-white/[0.03] text-7xl font-thai">
          อร่อย
        </span>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 py-14 sm:py-20 grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* Left — Logo */}
        <div>
          <span className="font-display font-[800] text-2xl text-white">
            J.B MON 🚚
          </span>
          <p className="text-orange font-body text-sm mt-1">
            Thai &amp; Asian Cuisine
          </p>
          <p className="font-body text-white/50 text-sm mt-3">
            Late night Thai done right.
          </p>
        </div>

        {/* Center — Links + Hours */}
        <div>
          <h4 className="font-display font-bold text-white text-sm mb-4 uppercase tracking-wider">
            Quick Links
          </h4>
          <div className="flex flex-col gap-2 mb-6">
            {quickLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-body text-white/60 text-sm hover:text-orange transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          <h4 className="font-display font-bold text-white text-sm mb-3 uppercase tracking-wider">
            Hours
          </h4>
          <div className="flex flex-col gap-1">
            {HOURS.map((entry) => (
              <div
                key={entry.day}
                className="flex justify-between font-body text-white/50 text-xs"
              >
                <span>{entry.day.slice(0, 3)}</span>
                <span>
                  {entry.closed
                    ? "Closed"
                    : `${entry.open} – ${entry.close}`}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Right — Contact */}
        <div>
          <h4 className="font-display font-bold text-white text-sm mb-4 uppercase tracking-wider">
            Contact
          </h4>
          <p className="font-body text-white/60 text-sm mb-2">
            {RESTAURANT.address}
          </p>
          <p className="font-body text-white/60 text-sm mb-4">
            {RESTAURANT.phone}
          </p>
          <a
            href={RESTAURANT.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-body text-orange hover:text-orange-light text-sm font-medium transition-colors"
          >
            Facebook →
          </a>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-orange/30">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="font-body text-white/30 text-xs">
            © {new Date().getFullYear()} {RESTAURANT.name}. All rights
            reserved.
          </p>
          <p className="font-body text-white/20 text-xs">
            Made with 🧡 in San Antonio
          </p>
        </div>
      </div>
    </footer>
  );
}
