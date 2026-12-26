# 3D Interactive Portfolio Template

A dark-luxury, responsive personal portfolio template built with **React**, **TypeScript**, **Tailwind CSS**, **Three.js**, **Framer Motion**, **GSAP**, and **Lenis**.

Designed to be forked, customized in minutes through clean local configuration files, and deployed anywhere as a static frontend site.

## Features

- **3D Metallic Identity Card Intro**: Gravity-driven falling card rendered in Three.js with realistic bounce, dynamic contact shadow, pointer parallax, click-to-enter flip transition, **Skip Intro**, **Replay Intro**, session memory, `prefers-reduced-motion` support, and a lightweight fallback.
- **Interactive 3D Hero Sculpture**: Multi-part metallic and smoked-glass composition reacting smoothly to cursor movement, auto-framed to stay unclipped across mobile, desktop, and fullscreen viewports, and paused automatically when offscreen or when the tab is hidden.
- **Editable Local Data Layer**: Every name, role, skill, project, certificate, service, workflow step, and contact link is configured in `src/data/` without touching 3D scene or layout code.
- **Zero-Re-Render 3D Tilt Cards**: Hardware-accelerated perspective tilt and specular sheen powered by `requestAnimationFrame` DOM transforms.
- **Graceful Empty & Unconfigured States**: Missing project URLs hide their buttons automatically, unconfigured contact channels show clean *Ready to configure* states, and an empty certificates list renders a styled credential vault.
- **Accessible & Performance-Aware**: Semantic HTML, keyboard modal controls (`Escape` to close), lazy-decoded images, `1.5x` pixel-ratio capping, and zero concurrent WebGL contexts.

## Quick Start

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

Type-check:

```bash
npm run lint
```

## Customization Guide

All personal content lives in `src/data/`:

| File | Purpose |
| --- | --- |
| `src/data/personal.ts` | Name, brand, tagline, biography, education, portrait image, and copyright year. Automatically updates the **3D identity card** front & back textures. |
| `src/data/experience.ts` | Work experience timeline entries, roles, dates, descriptions, and achievements. |
| `src/data/skills.ts` | Tabbed skill categories and items (no fabricated mastery scores). |
| `src/data/projects.ts` | Project cards, modal details, tech stack, roles, screenshots, and optional GitHub / live demo links. |
| `src/data/certificates.ts` | Leave empty for the vault view, or add entries to activate the 3D gallery and fullscreen lightbox. |
| `src/data/services.ts` | Capabilities and 5-step creative process items. |
| `src/data/socials.ts` | Single config for Email, WhatsApp, LinkedIn, GitHub, and Instagram. |

Replace the placeholder abstract renders inside `src/assets/images/` with your own portrait and project screenshots, then update the paths in `personal.ts` and `projects.ts`.

Also update `<title>` and meta tags in `index.html` and the app name/description in `metadata.json`.

## License

MIT - Feel free to use, adapt, and publish as your own portfolio.
