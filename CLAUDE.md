# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**NAYE.EXE** — An interactive personal landing website for 신나예 (Shin Naye), a multi-disciplinary creative. This is a static frontend site with no backend or server component. The full PRD and TRD live in `docs/plan`.

Deployment target: `https://shinnaye.vercel.app` via Vercel auto-deploy from GitHub.

## Tech Stack

- **HTML5** — single `index.html`
- **Tailwind CSS** — via `tailwind.config.js`
- **Vanilla JavaScript (ES6)** — no framework
- **GSAP** — animation engine
- **Lenis** — smooth scrolling
- **Howler.js** — audio playback

Optional for v1.1: Three.js (background effects), Lottie (micro animations)

## Project Structure

```
naye-exe/
├── index.html
├── tailwind.config.js
├── /assets
│   ├── images/     (WebP format, lazy-loaded)
│   ├── audio/      (MP3 compressed)
│   ├── video/      (max 720p)
│   └── pixel/      (pixel art assets)
├── /css
│   └── style.css
└── /js
    ├── main.js         — entry point, initialization
    ├── animation.js    — GSAP reveal/scroll animations
    ├── gacha.js        — Creator Generator feature
    ├── audio.js        — Howler.js music player
    └── scroll.js       — Lenis smooth scroll setup
```

## Page Sections (in scroll order)

1. **Hero** — name, one-liner declaration, background animation, scroll indicator
2. **Story Timeline** — 7 vertical chapters (Creative Origin → Vibe Coding Awakening)
3. **Skills** — capability-based display (Music Production, Worldbuilding, Video Direction, AI Prototyping, Vibe Coding)
4. **Works & Media** — grid with hover reveal and modal expand
5. **Music Player** — floating, persistent, manual-play only, loop-enabled
6. **Creator Generator** — signature gacha feature (pixel avatar spin → random identity → CTA)
7. **Contact** — Email, Instagram, YouTube, GitHub

## Creator Generator (Core Feature)

The gacha system in `gacha.js` selects from a fixed identity pool:

```js
const identities = [
  "Creative Chimera", "AI Mystic", "Worldbuilder", "Chaos Designer",
  "Future Producer", "Experimental Human", "Reality Hacker",
  "Sound Architect", "Digital Nomad Artist", "Narrative Engineer",
  "Emotional Technologist", "Undefined Entity"
];
```

Animation flow: Click → Spin Loop → Glitch Effect → Slow Down → Stop → Reveal Text → Show CTA ("Want to build something together? [ Collaborate ]")

## Design System

**Color palette:**
- Background: `#0B0B0F`, Surface: `#111118`
- Primary text: `#FFFFFF`, Secondary: `#A1A1AA`
- Accents: Purple `#8B5CF6`, Cyan `#22D3EE`, Gold `#FBBF24`
- Rule: 80% dark / 20% accent

**Typography:** Pretendard or Inter — Hero: 56–72px, Section Title: 32px, Body: 16–18px

**Layout:** max-width 1200px, centered, 24px padding, 120px section top/bottom padding

**Motion:** No sudden motion. Durations: micro 0.3s, reveal 0.6s, cinematic 1.2s — ease-out curves only.

**Pixel elements:** Only on interactive areas (especially Creator Generator), never as full backgrounds.

## Responsive Breakpoints

| Device  | Width     | Notes                              |
|---------|-----------|------------------------------------|
| Mobile  | <768px    | Timeline stacked, gacha fullscreen |
| Tablet  | 768–1024px |                                   |
| Desktop | >1024px   |                                   |

## Performance Targets

- Lighthouse score ≥ 90
- First load < 3s
- JS bundle < 500KB
- Images: WebP + lazy loading
- Video: muted preview autoplay allowed, max 720p
- Required meta: `<title>`, `<description>`, OpenGraph image, social preview
