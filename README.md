# Birthday Surprise for Someone Special

A romantic, interactive birthday web app built with React + Vite + TypeScript.

## Functionality Summary

- Multi-screen story flow with smooth transitions: `Intro → Surprise → Memory Lane → Love Letter`.
- Animated intro celebration (`HappyBirthday`) with canvas fireworks and balloon effects.
- Visitor counter on intro screen using the CountAPI endpoint.
- Surprise gift screen with flip-card interaction and themed motion effects.
- Memory lane carousel using preloaded photos and per-card animated interactions.
- Love letter screen with profile image, custom message, floating heart particles, and celebration CTA.
- Background music toggle (mute/unmute) available globally from the top-right corner.

## Tech Stack

- React 19
- TypeScript
- Vite
- Motion (`motion/react`)
- Lucide React icons
- SCSS modules + utility-first styling

## Run Locally

1. Install dependencies:
   - `npm install`
2. Start development server:
   - `npm run dev`
3. Open in browser:
   - `http://localhost:3000`

## Available Scripts

- `npm run dev` — start dev server
- `npm run build` — create production build
- `npm run preview` — preview production build
- `npm run lint` — run TypeScript type check
