# Prompt for Claude Opus — J.B Mon Thai & Asian Cuisine Next.js Website

---

You are an elite frontend developer and creative director tasked with scaffolding a complete, production-ready Next.js website for a real local food truck. This is a proposal preview intended to impress the owner — it must look like something a professional agency charged $10,000 to build. Output every file in full with no truncation, no placeholders, and no TODOs.

---

## Tech Stack

- **Framework:** Next.js 14 with the **App Router**
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS with a custom theme configured in `tailwind.config.ts`
- **Animations:** Framer Motion for scroll-triggered reveals, hover states, and hero elements
- **Fonts:** Google Fonts loaded via `next/font/google` — `Syne` (headlines), `Plus_Jakarta_Sans` (body), `Noto_Sans_Thai` (Thai script accents)
- **Icons:** Inline SVGs or Unicode/emoji only — do NOT install any icon library
- **No other dependencies** beyond `create-next-app` + `framer-motion` + `tailwindcss`

---

## Project Structure

Output every file listed below in full:

```
app/
  layout.tsx
  page.tsx
  globals.css

components/
  Navbar.tsx
  Hero.tsx
  VibeStrip.tsx
  About.tsx
  SignatureDishes.tsx
  FullMenu.tsx
  LateNightBanner.tsx
  HoursLocation.tsx
  Testimonials.tsx
  CTABanner.tsx
  Footer.tsx

lib/
  data.ts

tailwind.config.ts
```

---

## The Restaurant

**Name:** J.B Mon Thai & Asian Cuisine
**Type:** Food Truck 🚚
**Location:** 7038 UTSA Boulevard, San Antonio, TX 78249
**Phone:** (210) 400-8606
**Cuisine:** Thai & Asian Fusion — Pad Thai, curries, dumplings, sesame noodles, orange chicken
**Vibe:** A beloved late-night food truck parked near UTSA. Bright flavors, generous portions, affordable prices, and owners who genuinely care. A go-to for students, night owls, and anyone who's discovered it.

**Hours:**
- Monday–Thursday: 6:30 PM – 12:00 AM
- Friday–Saturday: 6:30 PM – 1:00 AM
- Sunday: Closed

**Highlights:**
- Food truck serving restaurant-quality Thai & Asian food
- Famous for Pad Thai, Sesame Chicken, Orange Chicken, Drunken Noodles
- Generous portions at affordable prices
- Vegetarian options available (Vegetarian Pad Thai is a fan favorite)
- Thai tea is a must-order
- Late-night staple for the UTSA area
- Owners praised for warmth and attentiveness
- Takeout only — no indoor dining

---

## lib/data.ts

Define and export typed data structures. All components import from here — no hardcoded strings in components.

Include:
- `RESTAURANT`: name, tagline, address, phone, googleMapsUrl, type ("Food Truck"), priceRange ("$", approx $10–$15)
- `HOURS`: `{ day: string, open: string, close: string, closed: boolean }[]`
- `MENU_CATEGORIES`: `{ id, label, emoji, items: { name, description, vegetarian?: boolean, popular?: boolean }[] }[]`
- `SIGNATURE_DISHES`: `{ emoji, name, description, badge? }[]` — 6 dishes
- `TESTIMONIALS`: `{ quote, author?, stars }[]` — 3 reviews
- `VIBES`: `{ icon, label, sublabel }[]` — 4 fun feature callouts

---

## Menu Data

### Noodles & Rice
- Pad Thai — The classic. Stir-fried rice noodles, egg, bean sprouts, scallions, crushed peanuts · popular
- Drunken Noodles (Pad Kee Mao) — Wide rice noodles, fresh basil, chili, your choice of protein · popular
- Sesame Noodles — Rich, nutty sesame sauce over noodles. Cold or warm. · vegetarian option
- Lo Mein — Egg noodles stir-fried with vegetables and savory sauce
- Fried Rice — Classic Thai-style fried rice with egg and vegetables · vegetarian option

### Chicken & Protein
- Sesame Chicken — Crispy fried chicken in savory sesame sauce. Fan obsession. · popular
- Orange Chicken — Crispy chicken in bright, tangy orange glaze. "Best in town." · popular
- Thai Basil Chicken (Pad Krapow) — Ground chicken stir-fried with Thai basil and chili over rice

### Curries
- Red Curry — Creamy coconut red curry with vegetables and your protein. Aromatic and bold. · popular
- Green Curry — Bright, herbaceous coconut curry with bamboo shoots and Thai basil
- Panang Curry — Rich, thick peanut-infused curry. Mild and deeply satisfying.

### Appetizers & Sides
- Spring Rolls — Crispy vegetable rolls, served with sweet chili dipping sauce · vegetarian · popular
- Cheese Egg Rolls — A crowd pleaser. Crispy rolls filled with cheese and vegetables · popular
- Dumplings — Steamed or pan-fried, filled with pork or vegetables
- Coconut Shrimp — Crunchy coconut-crusted shrimp, served with dipping sauce · popular

### Drinks
- Thai Tea — House-brewed Thai tea with sweet condensed milk. A must. · popular
- Thai Green Tea — Earthy, slightly sweet, and refreshing
- Water / Soft Drinks

---

## Signature Dishes (for SignatureDishes.tsx)

1. 🍜 Pad Thai — The one that started it all. Perfectly balanced sweet, savory, tangy. · badge: "Fan Favorite"
2. 🍊 Orange Chicken — Crispy, tangy, and addictive. Customers call it the best in San Antonio. · badge: "Best in Town"
3. 🥢 Sesame Chicken — Crispy chicken drenched in rich sesame sauce. Order every time. · badge: "Most Popular"
4. 🌶️ Drunken Noodles — Wide noodles, fresh basil, bold chili heat. Unforgettable.
5. 🍛 Red Curry — Creamy coconut broth, vibrant spice, generous portions.
6. 🧋 Thai Tea — House-brewed, silky sweet, the perfect closer. · badge: "Must Try"

---

## Testimonials

1. "My favorite things to get are pad thai, sesame noodles, cheese rolls, spring rolls, and of course the Thai tea!! PERFECT every time." — ★★★★★
2. "The portion size was incredible — they did not cut corners for a food truck. Better service than most restaurants with a building. I will definitely be back." — ★★★★★
3. "The orange chicken is the BEST place in town. The food was absolutely fantastic — fresh flavors, fast service, and massive portions. This is a hidden gem." — ★★★★★

---

## Design Direction

This site should feel **completely different** from a traditional sit-down restaurant website. J.B Mon is a **food truck** — it has energy, color, and personality. The design should feel like a vibrant street food market meets modern editorial design. Think: bold tropical warmth, neon accents, the feeling of stumbling onto the best food truck you've ever found at midnight.

**Aesthetic:** Warm, bold, maximalist street food energy. Deep tropical green as the dominant color, offset by vivid orange and warm cream. Playful but polished — fun without being childish. This is a site that makes you hungry the moment you land on it.

**DO NOT use:** dark/moody dark backgrounds, serif editorial fonts, muted palettes, anything that feels like a formal sit-down restaurant.

**Typography:**
- Headlines: `Syne` — weight 700, 800. Geometric, bold, slightly futuristic. Perfect for a modern food truck brand.
- Body: `Plus Jakarta Sans` — weights 300, 400, 500, 600. Clean and friendly.
- Thai accent text: `Noto Sans Thai` — used sparingly for a touch of authenticity

**Color Palette:**
```
--green:       #1B4332   (deep jungle green — primary brand color)
--green-mid:   #2D6A4F   (medium green for surfaces)
--green-light: #40916C   (accent green)
--orange:      #F4631E   (vivid Thai orange — main accent/CTA)
--orange-light:#FF8C42   (lighter orange for hover states)
--cream:       #FFF8EE   (warm cream — light section backgrounds)
--gold:        #F6C90E   (bright gold for highlights and stars)
--charcoal:    #1A1A2E   (near-black for text)
--white-warm:  #FEFAF5   (off-white)
```

**Mood:** It's midnight near UTSA. You can smell the wok from down the street. There's a warm glow coming from the truck. This website should make you feel that.

---

## Tailwind Custom Theme (tailwind.config.ts)

```ts
colors: {
  green: {
    DEFAULT: '#1B4332',
    mid: '#2D6A4F',
    light: '#40916C',
  },
  orange: {
    DEFAULT: '#F4631E',
    light: '#FF8C42',
  },
  cream: '#FFF8EE',
  gold: '#F6C90E',
  charcoal: '#1A1A2E',
  warm: '#FEFAF5',
}
fontFamily: {
  display: ['Syne', 'sans-serif'],
  body: ['Plus Jakarta Sans', 'sans-serif'],
  thai: ['Noto Sans Thai', 'sans-serif'],
}
animation: {
  marquee: 'marquee 25s linear infinite',
  float: 'float 3s ease-in-out infinite',
  pulse-slow: 'pulse 3s ease-in-out infinite',
  wiggle: 'wiggle 1s ease-in-out infinite',
}
keyframes: {
  marquee: { '0%': { transform: 'translateX(0)' }, '100%': { transform: 'translateX(-50%)' } },
  float: { '0%,100%': { transform: 'translateY(0px)' }, '50%': { transform: 'translateY(-12px)' } },
  wiggle: { '0%,100%': { transform: 'rotate(-3deg)' }, '50%': { transform: 'rotate(3deg)' } },
}
```

---

## Component Specifications

### `app/layout.tsx`
- Load fonts via `next/font/google`: `Syne` (700, 800), `Plus_Jakarta_Sans` (300, 400, 500, 600), `Noto_Sans_Thai` (400, 700)
- Apply CSS variables via className on `<html>`
- Metadata: title "J.B Mon Thai & Asian Cuisine · San Antonio", description about late-night Thai food truck near UTSA
- Warm cream background on `<body>` (`#FFF8EE`) — this is a LIGHT site, not dark
- Subtle diagonal stripe texture on body using CSS (repeating-linear-gradient at low opacity)

### `app/globals.css`
- CSS custom properties for all colors
- `html { scroll-behavior: smooth }`
- Custom scrollbar: green track, orange thumb
- Selection: orange background, white text
- Body texture: `background-image: repeating-linear-gradient(45deg, rgba(27,67,50,0.03) 0px, rgba(27,67,50,0.03) 1px, transparent 1px, transparent 10px)`

### `app/page.tsx`
- Compose all sections in order
- Clean, import-only file

---

### `components/Navbar.tsx`
`"use client"` — scroll listener

- Starts transparent over the hero
- On scroll past 60px: solid cream background with green bottom border
- Left: Logo — "J.B MON" in `font-display` weight 800, green. Below: "Thai & Asian Cuisine" in tiny orange uppercase
- Right: links — Menu · About · Hours · and an orange pill CTA button: "Find Us 📍"
- Mobile: stack logo and links gracefully
- Logo has a small 🚚 emoji next to it

---

### `components/Hero.tsx`
`"use client"` — Framer Motion

- Full viewport height
- **Background:** Deep green (`bg-green`) with an organic blob shape in orange at low opacity (use CSS clip-path or border-radius trick to create an irregular blob shape in the top-right corner)
- Large decorative Thai character "ไทย" (Thai) in the background at very low white opacity
- **Layout:** Centered, single column — this is a food truck, not a fine dining spot. Bold and direct.
- **Top badge:** Small animated pill — orange background, white text: "🚚 Now Open Until Midnight"
- **Headline (Framer Motion stagger on mount):**
  - Line 1: "Late Night." — massive Syne 800, white
  - Line 2: "Thai Food." — massive Syne 800, white  
  - Line 3: "Done Right." — same size but in orange (`text-orange`)
- **Subheadline:** "Authentic Thai & Asian street food — parked near UTSA and serving San Antonio's best Pad Thai, Sesame Chicken, and Orange Chicken until the night is done."
- **CTA row:** Two buttons:
  - "See Our Menu" — orange filled, large, bold
  - "Find the Truck 📍" — white ghost button with green text
- **Floating food truck illustration:** A large 🚚 emoji centered below the CTAs with `animate-float` and a warm orange drop shadow effect
- **Bottom wave divider:** CSS SVG wave shape in cream color transitioning into the next section
- **Stats bar** at the very bottom of the hero (above the wave):
  - "Open 6 Nights a Week" · "Near UTSA Blvd" · "Until 1AM on Weekends"
  - Small text, white, separated by orange dots

---

### `components/VibeStrip.tsx`
- Cream background
- 4 blocks in a horizontal row (wrap on mobile), each with:
  - Large emoji icon
  - Bold label in green (font-display)
  - Small sublabel in charcoal/muted
- Content:
  - 🌶️ **Spice on Demand** — Dial it up or keep it mild
  - 🥡 **Generous Portions** — Leave full every time
  - 🌙 **Open Late** — Until midnight (1AM Fri–Sat)
  - 🥗 **Veggie Friendly** — Vegetarian options available
- Each block has a subtle hover: lifts with orange bottom border
- Thin green top and bottom borders on the strip

---

### `components/About.tsx`
Framer Motion `whileInView`

- Two columns — **reversed from what you'd expect**
- **Right column (image/visual):** Green background. Large centered food truck emoji 🚚 with `animate-float`. Scattered floating food emojis around it (🍜 🧋 🥟 🍊) with staggered animations. Feels alive and fun.
- **Left column** (cream/warm background):
  - Orange eyebrow label + line: "Our Story"
  - Headline in Syne: "A Food Truck. A Family. A Flavor You Can't Forget."
  - Body copy: 2 paragraphs. Talk about the food truck parked near UTSA, the owners' warmth and dedication, how they serve restaurant-quality Thai food from a truck until midnight — and why that's made them a cult favorite in San Antonio.
  - A highlighted pull-quote block: orange left border, green italic text — "They stayed open past their hours just to fill our order." 
  - One orange CTA button: "See What We're Cooking →"

---

### `components/SignatureDishes.tsx`
Framer Motion `whileInView` stagger

- **Green background** (`bg-green`) — this section pops against the cream sections
- Section eyebrow in orange: "Signature Dishes"
- Headline in white Syne: "The Ones You'll Keep Coming Back For"
- Responsive grid: 3 col desktop, 2 tablet, 1 mobile
- Each card:
  - Cream card background (`bg-cream`)
  - Large emoji (text-7xl) centered
  - Badge (if applicable): small orange pill with bold short text
  - Dish name in Syne bold, green
  - Short description in charcoal light
  - Hover: card border turns orange, lifts with `whileHover={{ y: -8, scale: 1.02 }}`

---

### `components/FullMenu.tsx`
Framer Motion `whileInView`

- **Cream background**
- Eyebrow + headline: "Full Menu"
- Subtext: "Everything made fresh. Portions that don't quit."
- Layout: 2 columns desktop, 1 mobile — categories distributed across columns
- Each category:
  - Category emoji + name in Syne bold green with orange underline
  - Items listed: name (bold) + description (muted) + small "🌿 Vegetarian" or "⭐ Popular" badges inline where applicable
  - Items separated by a thin dashed green line
- Bottom note: "Menu subject to change · Takeout only · Approximately $10–$15 per person"

---

### `components/LateNightBanner.tsx`
- Full-width bold section — orange background (`bg-orange`)
- Centered large white text in Syne 800: "Still Hungry at Midnight?"
- Subtext in white: "We're open until 12AM every night, and 1AM on Fridays and Saturdays. Come find us."
- Animated clock emoji 🕛 or moon 🌙 with `animate-pulse-slow`
- White pill button: "Get Directions" with a 📍 icon

---

### `components/HoursLocation.tsx`
Framer Motion `whileInView`

- **Green background**
- Two columns
- **Left — Hours (white text):**
  - Section eyebrow in orange: "Hours & Location"
  - Headline: "Come Find Us"
  - Hours listed from `HOURS` data — each row: day name left, hours right
  - Sunday styled as "Closed" in muted
  - Today's row highlighted with orange background pill
  - Note: "Hours may vary — follow us on Facebook for updates"
- **Right — Location card (cream background, dark text):**
  - Large map pin emoji 📍
  - Address in Syne bold
  - "Near UTSA Boulevard" in orange small text
  - Phone number
  - "Get Directions →" orange button linking to Google Maps
  - Small note: "Food truck · Outdoor ordering · Takeout only"
  - Facebook link: "Follow us for real-time updates 📱"

---

### `components/Testimonials.tsx`
Framer Motion `whileInView` stagger

- **Cream background**
- Eyebrow: "What People Are Saying"
- Headline in Syne green: "San Antonio Approved."
- 3 cards in a row (stack on mobile)
- Each card:
  - Green card background
  - White quote text in Plus Jakarta Sans italic
  - Gold stars ★★★★★ at the top
  - Large orange decorative quotation mark
  - Subtle orange bottom border
- Hover: slight lift

---

### `components/CTABanner.tsx`
- **Charcoal background** (`bg-charcoal`) — only dark section on the site, creates contrast
- Centered:
  - Small orange eyebrow: "Ready to Eat?"
  - Large white Syne headline: "Find the Truck Tonight."
  - Subtext in muted white: "Parked on UTSA Blvd. Open until midnight — or 1AM on weekends."
  - Two buttons side by side: "Call Us" (orange filled) and "Get Directions" (white ghost)
  - Floating food emojis scattered in background at very low opacity (🍜 🧋 🥟 🌶️ 🍊) — `animate-float` at varying delays

---

### `components/Footer.tsx`
- **Green background** (`bg-green`)
- Three columns:
  - Left: Logo "J.B MON" in white Syne bold + "Thai & Asian Cuisine" in orange small + 🚚 emoji + tagline: "Late night Thai done right."
  - Center: Quick links + condensed hours
  - Right: Address · Phone · Facebook link
- Bottom bar: thin orange top border + copyright in small muted text
- Scattered tiny Thai characters in background at very low white opacity for texture

---

## Technical Requirements

- **`"use client"`** only for Navbar, Hero, and components using Framer Motion or browser APIs
- All remaining components = Server Components
- **Framer Motion scroll reveal pattern:**
  ```tsx
  <motion.div
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, ease: 'easeOut' }}
  >
  ```
- **Stagger children** with `variants` + `staggerChildren: 0.1` on parent `motion.div`
- **Today's hours highlight:** `new Date().getDay()` — 0 = Sunday (closed)
- **Google Maps link:** `https://www.google.com/maps/search/?api=1&query=7038+UTSA+Blvd+San+Antonio+TX+78249`
- **Facebook link:** `https://www.facebook.com/J.B.MONThaiFoodAsianCuisine/`
- All `<section>` elements have an `id` for nav anchor links
- Mobile-first — every component must reflow cleanly at 375px
- The diagonal stripe texture on `<body>` must be CSS only (no images)
- The hero blob shape must be CSS only (border-radius or clip-path)

---

## Key Design Differences from a Typical Restaurant Site

This is a **food truck** website, not a restaurant. The design must reflect that:

- **Light, warm, and energetic** — not dark and moody
- **Fun and approachable** — not formal or refined
- **Street food energy** — bold colors, big type, food emojis used intentionally as design elements
- **Late night identity** — lean into the "open until midnight" as a brand differentiator
- **College area vibe** — affordable, fast, generous, no pretension
- The dominant background color across most sections should be **cream or green** — not black

---

## Final Quality Bar

- [ ] Does the site feel like a vibrant food truck brand, not a formal restaurant?
- [ ] Is the green/orange/cream palette cohesive and energetic throughout?
- [ ] Does the hero immediately communicate "late-night Thai food truck"?
- [ ] Are Framer Motion animations snappy and fun (not slow or heavy)?
- [ ] Are all TypeScript types correct and all data sourced from `lib/data.ts`?
- [ ] Does the site look excellent on mobile (375px)?
- [ ] Would the owner see this and immediately recognize their brand?

Output every file completely. Do not truncate, summarize, or skip any file. Start with `tailwind.config.ts`, then `lib/data.ts`, then `app/layout.tsx`, then `app/globals.css`, then `app/page.tsx`, then each component in order.
