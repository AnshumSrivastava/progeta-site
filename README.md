# Progeta Technologies — Main Site

The primary SvelteKit website for Progeta Technologies. It brings company information together with product and community experiences, including LaunchPad, Inner Circle, SelfOS, events, training, and contact pages.

## Stack and structure

SvelteKit, Svelte 5, TypeScript, Vite, GSAP, Lenis, and Lucide Svelte; Supabase client dependencies are also present for integration features. Route pages are organized beneath top-level route directories such as `contact/`, `games/`, and `intel/`, with shared application code under `src/`. Public brand files live in `static/`. See `STRUCTURE.md` for the more detailed route/source map.

## Develop and build

Requires Node.js and npm. From this directory:

```sh
npm install
npm run dev
npm run check
npm run build
```

`npm run preview` serves the built output. Review `.env.example` and configure only the integrations needed for the feature being developed; do not commit secrets. The project includes static-adapter configuration, so check its deployment assumptions before changing route behavior.

## Contribution notes

Keep product names and links consistent with the Progeta identity. Reuse shared components for navigation and page sections, and check responsive layout and reduced-motion behavior when editing animation. The sibling `testing/` and `deployment/` apps are separate projects.
