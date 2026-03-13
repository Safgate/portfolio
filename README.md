# Ahmed Azimi - AI Automation Portfolio

A world-class futuristic developer portfolio designed to look like a product landing page from Apple, Tesla, or a top AI startup.

## Tech Stack

- **Next.js 16** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Three.js / React Three Fiber** - 3D particle background
- **Framer Motion** - Animations
- **GSAP** - Advanced animations (available)
- **Lenis** - Smooth scrolling

## Features

- Dark futuristic theme with electric blue and orange accents
- Glassmorphism UI components
- Custom animated cursor (desktop only)
- Smooth Lenis scroll
- 3D particle background in hero
- Page loading animation
- Scroll-triggered animations
- Mobile responsive design
- SEO optimized

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Build

```bash
npm run build
npm start
```

## Project Structure

```
src/
├── app/              # Next.js App Router
├── components/
│   ├── animations/   # Page loader, etc.
│   ├── layout/      # Navbar
│   ├── providers/   # Smooth scroll
│   ├── sections/    # Page sections
│   ├── three/      # 3D components
│   └── ui/         # Reusable UI
└── assets/
```

## Customization

- Update contact links in `Contact.tsx`
- Modify products in `FeaturedProducts.tsx`
- Edit testimonials in `Testimonials.tsx`
- Change color palette in `globals.css`
