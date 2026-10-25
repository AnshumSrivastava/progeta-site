# Progeta Technologies

**Take Back Control. Rise Above.** Progeta’s public web platform brings together professional learning, cyber training, community programs, events, and the SelfOS personal operating system in one branded SvelteKit site.

## Explore the platform

- **LaunchPad:** subject and career tracks, modules, and enrollment information.
- **Training Labs:** a catalog of interactive learning games with profile and progress views.
- **Events and community:** event listings, registration pages, and InnerCircle information.
- **Resources:** articles, glossary, gallery, and learning materials.
- **SelfOS:** web application and download information, including tasks, habits, goals, notes, journal, and finance views.
- **Company pages:** pricing, contact, verification, and legal information.

The site uses SvelteKit 2 and Svelte 5, custom CSS, reusable Svelte components, and content modules/JSON under `src/lib/content/` and `src/data/`. Supabase and browser storage support application features where configured.

## Local development

Requirements: Node.js and npm.

```bash
npm install
npm run dev
```

Then open the URL shown by Vite. Available checks and build commands:

```bash
npm run check
npm run build
npm run preview
```

## Code map

- `src/routes/` defines pages and parameterized routes.
- `src/lib/components/` contains site, UI, animation, and community components.
- `src/lib/content/` and `src/data/` hold structured page and catalog content.
- `assets/` contains shared styles, images, and data used by the site.
- `static/` contains files served directly from the site root.

Prefer editing content data for copy or catalog updates; keep presentation reusable in `src/lib/components/`. Dynamic route data should continue to handle unknown slugs gracefully.

## Deployment and configuration

This repository includes GitHub Actions deployment workflows and static-site configuration. Review `.env.example` for local configuration and never commit real credentials. Before changing the deployment target, check `svelte.config.js`, `vite.config.ts`, and `.github/workflows/` together.
