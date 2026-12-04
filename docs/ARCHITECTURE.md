# How Hot Path works

Hot Path is a website that teaches how a backend works by letting you send one request through it and watch each stop. It is free and public, so there is no login and no security layer. Almost everything runs in the browser.

## The idea in UI terms

There are three kinds of screen.

1. **Hero.** The first screen. Dark-glass 3D slabs, one per stop, with a glowing packet. Its job is to make you want to scroll. It is the only place 3D is used at launch.
2. **Spine.** A long scrolling page, "Six stops. One packet." As you scroll, the packet moves down a rail and each stop's card opens. It tells the story and links to the labs.
3. **Labs.** One page per backend idea (rate limiter, JWT, database index, event loop, LLM guardrail, plus three later). A lab is where you play: sliders and buttons change a real algorithm and you watch it respond.

Navigation is simple: hero -> spine -> lab -> back to the spine. Each lab is its own route (`/labs/rate-limiter`), so it can be linked and shared.

## The one rule that makes it solid

Every lab is split into four parts that never mix:

| Part       | What it is                                                                                                                                  | Lives in                         |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------- |
| Simulation | The real algorithm as plain TypeScript. No React, no DOM, no timers. It takes state and an action and returns new state. It is unit tested. | `src/scenes/<lab>/simulation.ts` |
| Renderer   | A React component that draws the simulation's state: buckets, packets, tokens.                                                              | `src/scenes/<lab>/Stage.tsx`     |
| Code panel | The real source of that algorithm as lines of text. The simulation reports which line just ran, and the panel lights it.                    | `src/scenes/<lab>/code.ts`       |
| Controls   | Sliders and buttons that call the simulation.                                                                                               | `src/scenes/<lab>/Controls.tsx`  |

Why: the page is honest because the lit line is the line that really executed, and the algorithm can be tested without a browser. A new lab is then mostly filling in this template. The shared layout in `src/shell/` (frame, code panel, stat tile, status line, controls) means labs look the same without copying markup.

Data flow inside a lab: `controls -> simulation (pure) -> new state -> renderer + code panel + stat tiles`. One direction only.

## Why the boilerplate in `src/` exists

`App.tsx` is a throwaway page that proves the pieces fit together and match the canvas. It will be replaced by the router. The files in `src/shell/` are the real shared components. Nothing in `src/scenes/` exists yet.

## Folder map

    src/design/   tokens.css (colours, fonts, radius, timing), motion.ts (same timings for JS)
    src/shell/    shared lab layout and controls
    src/scenes/   one folder per lab
    src/spine/    the scrolling story and the hero
    src/three/    3D components, loaded lazily so the first screen stays fast
    src/hooks/    reusable hooks (playback loop, reduced motion, media query)
    src/lib/      small pure helpers
    src/test/     test setup

## Packages and why

| Package                                                    | Why it is here                                                                                                |
| ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| react, react-dom                                           | The UI library.                                                                                               |
| react-router-dom                                           | One route per lab and one for the home page.                                                                  |
| tailwindcss, @tailwindcss/vite                             | Styling from design tokens. Tokens in `tokens.css` become classes such as `bg-panel`.                         |
| gsap, @gsap/react                                          | Scroll-driven timeline for the spine (ScrollTrigger) and precise sequencing. `useGSAP` handles React cleanup. |
| motion                                                     | Small, declarative transitions for panels, buttons and layout changes.                                        |
| three, @react-three/fiber, @react-three/drei               | The hero's 3D scene. Fiber lets you write Three.js as React components; drei adds ready-made helpers.         |
| lenis                                                      | Smooth scrolling that stays in sync with GSAP.                                                                |
| @fontsource-variable/*                                     | Inter, Space Grotesk and JetBrains Mono served from our own site, so no third-party font request.             |
| vitest, jsdom, @testing-library/*                          | Tests for simulations and components.                                                                         |
| eslint, typescript-eslint, react hooks and refresh plugins | Linting. Replaced the generated oxlint because ESLint is the one you know.                                    |
| prettier, prettier-plugin-tailwindcss                      | Formatting, and consistent ordering of Tailwind classes.                                                      |
| @types/three                                               | Types for Three.js.                                                                                           |

GSAP and Motion overlap on purpose. GSAP owns scroll and big timelines; Motion owns small UI transitions. Do not use both on the same element.

## Setup decisions

- TypeScript is pinned to 6.0 because typescript-eslint does not support 7 yet.
- `@/` points to `src/`, so imports read `@/shell/SceneFrame`.
- three.js and gsap are split into their own chunks, so the first load does not pay for them.
- `vercel.json` rewrites every path to `index.html`, so a direct link to `/labs/rate-limiter` works on Vercel.
- Fonts come from npm, not a CDN.

## Not decided yet

Final name, domain, and the small server (only needed if a lab wants live data).
