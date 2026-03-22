// lib/data.ts — All typed data for J.B Mon Thai & Asian Cuisine

export interface Restaurant {
  name: string;
  tagline: string;
  address: string;
  phone: string;
  googleMapsUrl: string;
  facebookUrl: string;
  type: string;
  priceRange: string;
  priceNote: string;
}

export interface HoursEntry {
  day: string;
  open: string;
  close: string;
  closed: boolean;
}

export interface MenuItem {
  name: string;
  description: string;
  vegetarian?: boolean;
  popular?: boolean;
}

export interface MenuCategory {
  id: string;
  label: string;
  emoji: string;
  items: MenuItem[];
}

export interface SignatureDish {
  emoji: string;
  name: string;
  description: string;
  badge?: string;
}

export interface Testimonial {
  quote: string;
  author?: string;
  stars: number;
}

export interface Vibe {
  icon: string;
  label: string;
  sublabel: string;
}

export const RESTAURANT: Restaurant = {
  name: "J.B Mon Thai & Asian Cuisine",
  tagline: "Late Night Thai Done Right.",
  address: "7038 UTSA Boulevard, San Antonio, TX 78249",
  phone: "(210) 400-8606",
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=7038+UTSA+Blvd+San+Antonio+TX+78249",
  facebookUrl: "https://www.facebook.com/J.B.MONThaiFoodAsianCuisine/",
  type: "Food Truck",
  priceRange: "$",
  priceNote: "Approximately $10–$15 per person",
};

export const HOURS: HoursEntry[] = [
  { day: "Monday", open: "6:30 PM", close: "12:00 AM", closed: false },
  { day: "Tuesday", open: "6:30 PM", close: "12:00 AM", closed: false },
  { day: "Wednesday", open: "6:30 PM", close: "12:00 AM", closed: false },
  { day: "Thursday", open: "6:30 PM", close: "12:00 AM", closed: false },
  { day: "Friday", open: "6:30 PM", close: "1:00 AM", closed: false },
  { day: "Saturday", open: "6:30 PM", close: "1:00 AM", closed: false },
  { day: "Sunday", open: "", close: "", closed: true },
];

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: "noodles-rice",
    label: "Noodles & Rice",
    emoji: "🍜",
    items: [
      {
        name: "Pad Thai",
        description:
          "The classic. Stir-fried rice noodles, egg, bean sprouts, scallions, crushed peanuts",
        popular: true,
      },
      {
        name: "Drunken Noodles (Pad Kee Mao)",
        description:
          "Wide rice noodles, fresh basil, chili, your choice of protein",
        popular: true,
      },
      {
        name: "Sesame Noodles",
        description:
          "Rich, nutty sesame sauce over noodles. Cold or warm.",
        vegetarian: true,
      },
      {
        name: "Lo Mein",
        description:
          "Egg noodles stir-fried with vegetables and savory sauce",
      },
      {
        name: "Fried Rice",
        description:
          "Classic Thai-style fried rice with egg and vegetables",
        vegetarian: true,
      },
    ],
  },
  {
    id: "chicken-protein",
    label: "Chicken & Protein",
    emoji: "🍗",
    items: [
      {
        name: "Sesame Chicken",
        description:
          "Crispy fried chicken in savory sesame sauce. Fan obsession.",
        popular: true,
      },
      {
        name: "Orange Chicken",
        description:
          'Crispy chicken in bright, tangy orange glaze. "Best in town."',
        popular: true,
      },
      {
        name: "Thai Basil Chicken (Pad Krapow)",
        description:
          "Ground chicken stir-fried with Thai basil and chili over rice",
      },
    ],
  },
  {
    id: "curries",
    label: "Curries",
    emoji: "🍛",
    items: [
      {
        name: "Red Curry",
        description:
          "Creamy coconut red curry with vegetables and your protein. Aromatic and bold.",
        popular: true,
      },
      {
        name: "Green Curry",
        description:
          "Bright, herbaceous coconut curry with bamboo shoots and Thai basil",
      },
      {
        name: "Panang Curry",
        description:
          "Rich, thick peanut-infused curry. Mild and deeply satisfying.",
      },
    ],
  },
  {
    id: "appetizers-sides",
    label: "Appetizers & Sides",
    emoji: "🥟",
    items: [
      {
        name: "Spring Rolls",
        description:
          "Crispy vegetable rolls, served with sweet chili dipping sauce",
        vegetarian: true,
        popular: true,
      },
      {
        name: "Cheese Egg Rolls",
        description:
          "A crowd pleaser. Crispy rolls filled with cheese and vegetables",
        popular: true,
      },
      {
        name: "Dumplings",
        description:
          "Steamed or pan-fried, filled with pork or vegetables",
      },
      {
        name: "Coconut Shrimp",
        description:
          "Crunchy coconut-crusted shrimp, served with dipping sauce",
        popular: true,
      },
    ],
  },
  {
    id: "drinks",
    label: "Drinks",
    emoji: "🧋",
    items: [
      {
        name: "Thai Tea",
        description:
          "House-brewed Thai tea with sweet condensed milk. A must.",
        popular: true,
      },
      {
        name: "Thai Green Tea",
        description: "Earthy, slightly sweet, and refreshing",
      },
      {
        name: "Water / Soft Drinks",
        description: "",
      },
    ],
  },
];

export const SIGNATURE_DISHES: SignatureDish[] = [
  {
    emoji: "🍜",
    name: "Pad Thai",
    description:
      "The one that started it all. Perfectly balanced sweet, savory, tangy.",
    badge: "Fan Favorite",
  },
  {
    emoji: "🍊",
    name: "Orange Chicken",
    description:
      "Crispy, tangy, and addictive. Customers call it the best in San Antonio.",
    badge: "Best in Town",
  },
  {
    emoji: "🥢",
    name: "Sesame Chicken",
    description:
      "Crispy chicken drenched in rich sesame sauce. Order every time.",
    badge: "Most Popular",
  },
  {
    emoji: "🌶️",
    name: "Drunken Noodles",
    description: "Wide noodles, fresh basil, bold chili heat. Unforgettable.",
  },
  {
    emoji: "🍛",
    name: "Red Curry",
    description: "Creamy coconut broth, vibrant spice, generous portions.",
  },
  {
    emoji: "🧋",
    name: "Thai Tea",
    description: "House-brewed, silky sweet, the perfect closer.",
    badge: "Must Try",
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "My favorite things to get are pad thai, sesame noodles, cheese rolls, spring rolls, and of course the Thai tea!! PERFECT every time.",
    stars: 5,
  },
  {
    quote:
      "The portion size was incredible — they did not cut corners for a food truck. Better service than most restaurants with a building. I will definitely be back.",
    stars: 5,
  },
  {
    quote:
      "The orange chicken is the BEST place in town. The food was absolutely fantastic — fresh flavors, fast service, and massive portions. This is a hidden gem.",
    stars: 5,
  },
];

export const VIBES: Vibe[] = [
  {
    icon: "🌶️",
    label: "Spice on Demand",
    sublabel: "Dial it up or keep it mild",
  },
  {
    icon: "🥡",
    label: "Generous Portions",
    sublabel: "Leave full every time",
  },
  {
    icon: "🌙",
    label: "Open Late",
    sublabel: "Until midnight (1AM Fri–Sat)",
  },
  {
    icon: "🥗",
    label: "Veggie Friendly",
    sublabel: "Vegetarian options available",
  },
];
