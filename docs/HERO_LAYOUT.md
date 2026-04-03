# HERO SECTION IMPLEMENTATION

## Project Context
This project is a personal interactive landing page built with:

- Next.js (App Router)
- TypeScript
- Tailwind CSS v4
- Modern Korean-inspired minimal aesthetic
- Experimental AI creator branding

The hero section MUST feel cinematic, modern, and artistic — NOT like a developer portfolio.

---

# Design Philosophy

Create a **Korean modern editorial hero** inspired by:

- hanbok color balance
- museum exhibition layouts
- large negative space
- asymmetric composition
- subtle red & blue accents
- minimal typography

DO NOT use:
- traditional Korean patterns
- heavy gradients
- glassmorphism
- startup SaaS hero style
- centered generic layouts

This is an **artist interface**, not a product landing page.

---

# Layout Requirements

## Overall Structure

Hero height:
- min-height: 100vh

Layout behavior:
- asymmetric composition
- left-weighted main title
- strong whitespace
- cinematic calm feeling

Structure:

HEADER
↓
HERO MAIN AREA
↓
CTA + SCROLL INDICATOR

---

# Header

Position:
- fixed
- transparent background
- backdrop blur allowed

Layout:

Left:
- Logo text: NAYE.EXE

Center Navigation:
- Home
- About
- Skills
- Collaborate

Style:
- minimal typography
- thin font weight
- subtle hover underline animation

---

# Hero Content

## Title

Main Title:
"나예 여정"

Requirements:
- large typography
- NOT centered perfectly
- slightly left aligned
- feels editorial

Tailwind hints:
- text-6xl to text-8xl
- tracking-tight
- font-light

---

## Secondary Label (Signature Element)

Text:
"훔쳐보기"

Placement:
- top-right of title
- rotated about 25–30 degrees
- smaller typography
- feels like handwritten annotation

Style:
- accent color
- subtle opacity
- playful but elegant

---

## Subtitle

Content:
Worldbuilder · Musician · AI Explorer

Requirements:
- minimal
- calm spacing
- cinematic breathing room

Style:
- muted text color
- letter spacing slightly expanded

---

# Korean Color System

Base:
- background: near black (#0A0A0A)
- surface: dark neutral

Accent Rule:
Use Korean red and blue VERY sparingly.

Red accent:
#D11A2A

Blue accent:
#1E3A8A

Accent usage allowed ONLY in:
- hover states
- underline animation
- CTA border
- micro UI details

Never as large backgrounds.

---

# CTA Section

Primary CTA text:
"같이 만들어볼까요?"

English subtext:
"Let's Build Something"

Design:
- rectangular button
- thin border
- minimal fill
- elegant hover interaction

Hover behavior:
- border transitions red → blue
- subtle scale (1.03 max)
- smooth animation

DO NOT create rounded startup buttons.

---

# Motion Design

Use subtle motion only.

Allowed:
- fade-in
- upward reveal
- slight parallax
- slow opacity transitions

Timing:
300ms–700ms preferred.

Avoid:
- bouncing
- flashy animations
- aggressive motion

---

# Background Treatment

Background should feel alive but quiet.

Allowed options:
- soft grain texture
- slow gradient shift
- faint noise overlay
- minimal moving light

Forbidden:
- busy visuals
- particle explosions
- strong neon cyberpunk

---

# Responsive Rules

Mobile behavior:
- title scales responsively
- subtitle stacks naturally
- CTA centered on mobile
- maintain whitespace priority

Never compress vertically.

---

# Accessibility

- readable contrast
- semantic HTML
- keyboard focus visible
- reduced motion support

---

# Expected Emotional Result

When users land on the page they should feel:

1. curiosity
2. calm confidence
3. artistic identity
4. technological creativity
5. desire to collaborate

This hero section should feel like entering an artist’s universe.