# Seismic Landing Page

A responsive landing page for an international shipping and shopping service targeting Nigerian customers. Built with Next.js and Tailwind CSS.

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS 4
- **Animations:** Framer Motion
- **Fonts:** Geist Sans & Geist Mono (via `next/font`)

## Getting Started

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
├── app/
│   ├── globals.css        # Global styles and Tailwind config
│   ├── layout.tsx         # Root layout with metadata and fonts
│   └── page.tsx           # Main page composing all sections
├── components/
│   ├── Navbar.tsx                  # Fixed navbar with mobile slide-in menu
│   ├── Hero.tsx                    # Hero section with animated product cards
│   ├── PopularStores.tsx           # Store logos grid
│   ├── HowItWorks.tsx              # Step-by-step process with SVG connectors
│   ├── Platformhighlights.tsx      # Feature cards grid
│   ├── Builtforsectionprecise.tsx  # Target audience cards
│   ├── WhyChooseUs.tsx             # Trust indicators row
│   ├── Faq.tsx                     # FAQ section with contact link
│   ├── Startshippingsection.tsx    # CTA section with image grid
│   └── Footer.jsx                  # Footer with navigation and copyright
public/
└── images/                # All static images (hero, stores, features, etc.)
```

## Dependencies

| Package | Purpose |
|---|---|
| `next` | React framework with SSR and file-based routing |
| `react` / `react-dom` | UI library |
| `framer-motion` | Animations (hero card floating, text stagger) |
| `tailwindcss` | Utility-first CSS |
| `@tailwindcss/postcss` | PostCSS integration for Tailwind |
| `typescript` | Type safety |

## Mobile Design

- **Navbar:** Slide-in panel from the right with close button, underline hover effects on links
- **Hero:** Auto-sliding card carousel with dot indicators (3-second interval)
- **All sections:** Responsive layouts using Tailwind breakpoints (`sm`, `md`, `lg`)
- **Store grid:** 2 columns on mobile, 3 on tablet, 4 on desktop
- **Feature cards:** Single column on mobile, 2 on tablet, 3 on desktop

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Create production build |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
