# Digital First Media

A modern, interactive web experience featuring 3D cube animations and smooth scroll transitions built with Next.js and Framer Motion.

## Features

- Smooth scroll-based animations
- 3D cube transformations with interactive hover effects
- Responsive design
- Optimized performance with GPU acceleration

## Tech Stack

- Next.js 15
- React 19
- TypeScript
- Framer Motion
- Tailwind CSS

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
app/
├── components/
│   ├── AnimatedCube.tsx       # Scroll-based cube animation logic
│   ├── Cube.tsx               # 3D cube component with hover interaction
│   ├── HeroSection.tsx        # Main scroll container
│   └── HeroSection.module.css # Hero section styles
├── constants/
│   └── cubes.ts               # Cube configuration data
├── types/
│   └── index.ts               # TypeScript interfaces
├── globals.css                # Global styles
├── layout.tsx                 # Root layout
└── page.tsx                   # Home page
```

## Implementation Details

- **Scroll Progress**: Uses Framer Motion's `useScroll` to track scroll position
- **3D Transforms**: CSS 3D transforms with `preserve-3d` for realistic cube rendering
- **Animation Timing**: Cubes emerge from logo (0-20%), spread out (20-60%), become interactive (60-100%)
- **Interactive Hover**: Bottom two cubes (5 & 6) have mouse-tracking rotation after animation completes
- **Performance**: GPU-accelerated transforms with `will-change` optimization
