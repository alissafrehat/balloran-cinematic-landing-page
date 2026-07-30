# Balloran Cinematic Landing Page

Balloran is a premium, cinematic landing page for a combined gym, spa, pool,
and Blue Lounge experience in Damascus. The page presents the destination as a
sequence of calm, editorial scenes rather than as a conventional service list.

## Live demo

[Open the public demo](https://balloran-wellness-cinematic.alissafrehat2001.chatgpt.site/)

## Purpose

The project turns Balloran's visual identity into a focused digital experience:
quiet luxury, deep green and teal atmosphere, warm coral accents, restrained
typography, and a clear invitation to book a visit.

## Main features

- Full-screen hero with a scroll-controlled frame expansion.
- Cinematic GYM → SPA → POOL scene sequence with image morphing and depth.
- Pause section with a second image-to-message transition.
- Native parallax, layered depth, pointer tilt, text reveals, and staggered image reveals.
- Responsive layouts for mobile, tablet, and desktop.
- A visible `CINEMATIC ON` control for switching to a calmer motion mode.
- Accessible semantic headings, descriptive image alternatives, keyboard-friendly controls,
  and reduced-motion fallbacks.
- Local image assets supplied for the Balloran visual direction.

## Visual and interaction concept

The visual language is deliberately spacious and tactile. Large photographs act
as scenes, while typography and interface details sit on separate visual planes.
Scrolling functions as the camera: the hero frame opens into the page, experience
images enter and leave through clipped layers, and the final pause section resolves
into a simple booking-oriented message.

The motion system is 2.5D rather than WebGL. CSS perspective, transforms,
clip-path, opacity, color interpolation, and CSS custom properties create the
depth system while keeping the content searchable and the experience resilient
on lower-end devices.

## Design and development process

1. **Identity and content analysis** — Balloran's Gym, Spa, Pool, and Blue Lounge
   offer were organized into a single wellness narrative with clear Arabic and
   English hierarchy.
2. **Visual direction with Stitch** — the visual direction was established from
   the supplied Balloran references in Stitch: editorial image crops, dark green
   and teal surfaces, warm coral highlights, generous whitespace, and cinematic
   scene sequencing.
3. **Stitch-to-Codex handoff** — Stitch context was connected to Codex through MCP
   so the approved visual decisions could be translated into the local project
   structure. MCP is a design workflow tool here, not a runtime dependency of the
   published page.
4. **Implementation** — the existing React page was refined in
   `app/BalloranLanding.tsx` and `app/globals.css`. Scroll progress is calculated
   in one requestAnimationFrame loop and written to CSS custom properties. Native
   IntersectionObserver, ResizeObserver, Pointer Events, and browser media
   queries handle scene activation, measurement, interaction, and graceful
   fallbacks.

## Technology stack

- React 19 and React DOM.
- TypeScript.
- Next-compatible App Router structure compiled with vinext.
- Vite 8 and the Cloudflare Vite integration for the build pipeline.
- Tailwind CSS 4 as the configured CSS foundation.
- Native CSS, CSS custom properties, and browser APIs for the motion system.
- Cloudflare Workers-compatible output through the existing `worker/index.ts` entry.
- ESLint with the Next.js configuration for static checks.

No GSAP, Three.js, Lenis, Framer Motion, or other animation runtime is used.

## Local setup

### Prerequisites

- Node.js `>=22.13.0`.
- npm.

No environment variables are required for the public landing page.

```bash
npm install
npm run dev
```

Open the local URL printed by the development server.

## Production build

```bash
npm run build
npm run start
```

The build produces the server and client output required by the existing
vinext/Cloudflare-compatible deployment flow.

## Project structure

```text
app/
  BalloranLanding.tsx   Main landing page and motion controller
  globals.css           Brand system, layout, responsive rules, and motion CSS
  layout.tsx            Metadata and RTL document shell
  page.tsx              Route entry
public/balloran/        Balloran logo and supplied visual assets
worker/                 Cloudflare Workers-compatible entry point
scripts/                Local preview and static preview helpers
tests/                  Rendered HTML and local asset checks
```

## Accessibility and responsive behavior

The page uses semantic landmarks, headings, buttons, links, meaningful image
alt text, and Arabic RTL document configuration. The cinematic mode is paired
with a visible calm-mode control. When calm mode is selected, animated reveals,
perspective, and sticky morph scenes are reduced or removed. Layouts and motion
depth are also reduced on smaller screens and lower-capability devices.

## Screenshots

The repository keeps the visual assets used by the experience locally so the
README remains self-contained:

![Balloran pool hero visual](public/balloran/pool-loungers.jpg)

![Balloran spa visual](public/balloran/spa-relaxation.jpg)

## Project status

Public release preparation is complete. The repository is prepared locally on
the `main` branch and has not been pushed to GitHub by this workflow. The live
demo remains available at the link above.

## Author

**Alissa Frehat** — [@alissafrehat](https://github.com/alissafrehat)
