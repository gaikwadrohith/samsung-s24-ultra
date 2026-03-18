# Samsung Galaxy S24 Ultra — Scrollytelling Product Website

A high-end, scroll-driven product page for the Samsung Galaxy S24 Ultra. Built with Next.js 14, Framer Motion, Lenis smooth scroll, and HTML5 Canvas frame scrubbing.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Animation | Framer Motion 11 |
| Smooth Scroll | Lenis 1.1.9 |
| Rendering | HTML5 Canvas |
| Fonts | Bebas Neue (display) + DM Sans (body) |

---

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Seed placeholder frames (dev only)

```bash
node scripts/generate_assets.js
```

This creates 120 transparent 1×1 WebP stubs in `/public/sequence/` so the canvas doesn't throw 404s during development. **Replace these with your real exploded-view render frames before deploying.**

### 3. Run dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Asset Requirements

### Frame sequence (required for canvas animation)
Place **120 WebP frames** in `/public/sequence/`:
```
/public/sequence/frame_001.webp
/public/sequence/frame_002.webp
...
/public/sequence/frame_120.webp
```
- **Recommended size:** 1920×1080px minimum
- **Format:** WebP (smaller file size, hardware-decoded in browsers)
- **Content:** Exploded-view animation of the S24 Ultra Titanium frame + internal cooling

### Static images (required)
```
/public/s24-titanium-back.webp    — Titanium Gray back panel (portrait crop)
/public/s24-internal-vapor.webp   — Vapor chamber enlarged view (landscape)
```

---

## Project Structure

```
s24-ultra/
├── app/
│   ├── globals.css          # Fonts, CSS variables, custom cursor, scrollbar
│   ├── layout.tsx           # Root layout + metadata
│   └── page.tsx             # Page composition
│
├── components/
│   ├── SmoothScrolling.tsx  # Lenis wrapper
│   ├── CustomCursor.tsx     # Dot + lagging ring cursor
│   ├── Nav.tsx              # Fixed nav (transparent → frosted on scroll)
│   ├── ScrollyCanvas.tsx    # 500vh sticky + 120-frame canvas scrubber
│   ├── Overlay.tsx          # 6 scroll-phase text overlays
│   ├── FeaturesGrid.tsx     # Apple-style feature rows + vapor chamber callout
│   ├── AISection.tsx        # Galaxy AI features grid
│   ├── CameraSection.tsx    # 4-lens selector + specs
│   ├── SPenSection.tsx      # S Pen stats + AI use cases
│   ├── SpecsTable.tsx       # Full tech specs (grouped, two-column)
│   ├── PricingSection.tsx   # Storage variants + Buy CTA
│   └── Footer.tsx           # Minimal 2-row footer
│
├── scripts/
│   └── generate_assets.js   # Dev placeholder frame generator
│
├── public/
│   ├── sequence/            # frame_001–frame_120.webp (you provide)
│   ├── s24-titanium-back.webp
│   └── s24-internal-vapor.webp
│
└── [config files]
```

---

## Page Flow

```
Nav (sticky)
  └── ScrollyCanvas (500vh)        ← canvas frame scrubber
        + Overlay (6 phases)       ← text fades in/out over canvas
  └── FeaturesGrid                 ← 6 feature rows + vapor image
  └── AISection                    ← Galaxy AI deep dive
  └── CameraSection                ← Lens selector + video specs
  └── SPenSection                  ← S Pen stats + AI
  └── SpecsTable                   ← Full tech specs
  └── PricingSection               ← 256/512/1TB + Buy CTA
  └── Footer
```

---

## Design System

```css
--black:   #000000   /* backgrounds */
--white:   #ffffff   /* primary text */
--divider: #1a1a1a   /* borders, grid gaps */
--easing:  cubic-bezier(0.16, 1, 0.3, 1)  /* all transitions */

font-display: 'Bebas Neue'   /* hero, section headings */
font-sans:    'DM Sans'      /* body, captions */
```

---

## Deployment

```bash
npm run build
npm run start
```

Or deploy to [Vercel](https://vercel.com) — zero config for Next.js.

> ⚠️ Make sure your real frame sequence is in `/public/sequence/` before building for production.

---

## License

This project is a design/development demonstration. Samsung, Galaxy, S24 Ultra, Snapdragon, and related marks are trademarks of their respective owners.
