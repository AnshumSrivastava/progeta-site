# Progeta Technologies — Website Design & Architecture Document

> **Version:** 1.0 | **Date:** May 2026 | **Status:** Draft for Review

---

## 1. Business Understanding

### 1.1 What Is Progeta?

Progeta Technologies is an **elite professional ecosystem** — not a product company, not an ed-tech startup. It is a structured system designed to take a person's existing conviction and equip it with the right skills, the right tools, and the right people to realize their highest potential.

**Core Philosophy:**
- Selectivity over accessibility
- Depth over volume
- Signal over noise
- Long-term growth over instant gratification

**Tagline:** *"Take Back Control. Rise Above."*

**Mission:** *"To help people realise and achieve their dreams and goals."*

### 1.2 The Three Layers

| Layer | Name | Purpose | Priority |
|-------|------|---------|----------|
| 01 | **LaunchPad** | Skill Acquisition — Cybersecurity tracks, workshops, certifications, student chapters | HIGH |
| 02 | **SelfOS** | Personal Systems — Local-first personal OS (in development) | LOW (coming soon) |
| 03 | **InnerCircle** | The Network — Vetted community of serious builders | HIGH |

### 1.3 Current Focus Areas

1. **Community (PRIMARY)** — InnerCircle + Student Chapters + Events
2. **LaunchPad Events** — Workshops, campus drives, mixers
3. **SelfOS** — Teaser/coming-soon presence only

---

## 2. Design Philosophy — "The Digital Ecosystem OS"

### 2.1 The Feeling

The user should feel like they've entered a **new operating system** — not a website. Every interaction should feel like interfacing with a premium, purpose-built digital environment.

**On Desktop:** Think command center. Clean, precise, information-dense but never cluttered. Like opening a terminal on a machine built for operators.

**On Mobile:** Think mission-critical mobile app. Every tap is intentional. No hamburger menus buried in corners — the OS dock is always accessible at the bottom.

### 2.2 Visual Identity

| Property | Value |
|----------|-------|
| **Background** | Pure black `#000000` — absolute, infinite |
| **Surface 1** | `#0A0A0A` — cards, panels |
| **Surface 2** | `#111111` — hover states, elevated |
| **Borders** | `#161616` to `#333333` — hairline precision |
| **Primary Text** | `#FFFFFF` — high contrast |
| **Secondary Text** | `#B3B3B3` — body copy |
| **Muted Text** | `#4D4D4D` — labels, metadata |
| **Accent** | Pure white `#FFFFFF` — monochrome precision |
| **Font Display** | Inter (200–700) |
| **Font Mono** | DM Mono (300–500) |
| **Corner Radii** | 4px (sm), 6px (md), 8px (lg), 99px (pill for nav) |
| **Motion** | Flat, immediate transitions. No bounce. |

### 2.3 Design Principles

1. **Architectural Precision** — Every pixel is deliberate. Grid-aligned, mathematically spaced.
2. **Monochrome Authority** — No accent colors. White on black. The content IS the color.
3. **Restrained Motion** — Animations serve function (reveal, transition), never decoration.
4. **Information Hierarchy** — DM Mono for metadata/labels, Inter for content, outlined text for editorial impact.
5. **OS-Native Feel** — Floating dock nav, command palette search, keyboard shortcuts.

---

## 3. User Experience — How It Should Feel

### 3.1 First Visit Flow

```
[Loading Screen] → Pure black, horizon line expands, "PROGETA Technologies" fades in (2s)
        ↓
[Landing Page] → Hero with massive editorial typography, scroll to discover layers
        ↓
[OS Dock] → Floating pill at bottom, always accessible — user explores freely
```

### 3.2 Emotional Journey

| Moment | User Feels |
|--------|-----------|
| Loading screen | "This is different. This is deliberate." |
| Hero section | "These people know exactly what they're doing." |
| Scrolling layers | "This isn't a product — it's a system. I want in." |
| InnerCircle page | "This is exclusive. I need to earn my place." |
| Global search (Ctrl+K) | "This is like Spotlight/VS Code. This is MY tool." |
| Mobile dock | "This feels like an app, not a website." |

### 3.3 Desktop vs Mobile — Separate UI/UX

#### Desktop (1024px+)
- **Navigation:** Floating glassmorphic pill dock at viewport bottom center, `max-content` width
- **Mega Menus:** Animate upward from dock on hover
- **Search:** Full command palette overlay (Ctrl+K), featured items + live search
- **Layout:** Grid-based editorial layouts, 1400px max-width
- **Custom Cursor:** Ring + dot cursor with hover expansion on interactive elements
- **Interactions:** Hover reveals, border-color transitions, subtle parallax

#### Mobile (<1024px)
- **Navigation:** Full-width dock bar at bottom, hamburger opens full-screen drawer
- **Search:** Full-screen takeover on tap
- **Layout:** Single column, generous spacing, touch-optimized tap targets (min 48px)
- **Cards:** Full-width, swipeable where applicable
- **Typography:** Fluid scaling with clamp(), readable at all sizes
- **Gestures:** Swipe to navigate, pull-to-refresh feel

---

## 4. Feature Specifications

### 4.1 Global Search (Command Palette)

**Trigger:** `Ctrl+K` (desktop) / Search icon tap (mobile)

**Features:**
- Full-screen overlay with backdrop blur
- Auto-focus input with placeholder: "Search mission, tracks, resources..."
- ESC key badge visible
- Arrow key navigation through results
- Enter to navigate
- Featured item card (configurable)
- "Current Highlights" section when empty
- Fuzzy search across all pages, tracks, modules, events
- Result types: Product, Community, Track, LaunchPad, Learn, Resources, Tool

**Search Index:** Static array in `GlobalSearch.svelte` — migrate to Supabase full-text search later

### 4.2 Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `Ctrl+K` | Open global search |
| `Escape` | Close any overlay/modal/search |
| `↑ / ↓` | Navigate search results |
| `Enter` | Select search result |
| `G then H` | Go to Home (vim-style, future) |
| `G then L` | Go to LaunchPad (future) |
| `G then C` | Go to Community (future) |

### 4.3 Loading Screen

**Sequence (2s total):**
1. `0ms` — Pure black screen
2. `200ms` — Horizon line expands to 180px
3. `600ms` — "PROGETA / Technologies" wordmark fades in
4. `1400ms` — Wordmark fades out
5. `1550ms` — Line contracts
6. `1750ms` — Screen fades
7. `2000ms` — Content reveals

**Optimization:** `sessionStorage` flag skips animation on subsequent visits (300ms fast-fade only).

### 4.4 Page Transitions

- **Exit:** 180ms opacity fade + 10px upward translate
- **Enter:** 280ms opacity fade + 10px downward translate with standard easing
- **Scroll Reset:** `window.scrollTo(0, 0)` on every navigation

### 4.5 Scroll Reveal Animations

- **Component:** `ScrollReveal.svelte` wrapping `IntersectionObserver`
- **Defaults:** 20px distance, 800ms duration, staggered delays
- **Respects:** `prefers-reduced-motion: reduce`

### 4.6 Toast Notifications

- Position: Bottom-right
- Auto-dismiss: 4s
- Types: success, error, info

### 4.7 Enrollment Modal

- Full-screen overlay for track enrollment
- Multi-step form
- Google Sheets integration via Apps Script (current)
- Future: Supabase form submissions

---

## 5. Site Architecture — Pages & Routes

### 5.1 Route Map

```
/                        → Landing Page (Hero + Layers Timeline + Directive)
/about                   → Mission, Philosophy, Team
/community               → Community Hub (PRIORITY — currently "Coming Soon")
/innercircle             → InnerCircle Application (multi-stage gate)
/launchpad               → LaunchPad Hub (tracks, stages overview)
/launchpad/programmes    → All programmes
/launchpad/chapters      → Student chapters
/launchpad/certifications→ Certification info
/launchpad/workshops     → Workshop listings
/launchpad/events        → LaunchPad-specific events
/launchpad/students      → Student pathway
/launchpad/colleges      → Institutional partnerships
/tracks                  → All 6 career tracks grid
/tracks/[id]             → Individual track detail
/modules                 → Searchable module catalog (54 modules)
/events                  → Community events (technical + career)
/events/[id]             → Individual event detail
/events/hireready        → Specific event page
/selfos                  → SelfOS teaser (Launching Soon)
/selfos/app              → SelfOS web app (separate layout, no site nav)
/simulations             → Interactive learning simulations
/workshops               → Workshop catalog
/resources/articles      → Intelligence briefs
/resources/glossary      → Technical glossary
/pricing                 → Pricing plans
/contact                 → Contact form
/verify                  → Certificate verification tool
/download                → Downloads page
/legal/*                 → Privacy, Terms, Cookies, Disclaimer
/auth/*                  → Authentication pages
/sitemap.xml             → Auto-generated sitemap
```

### 5.2 Priority Pages for Redesign

| Priority | Page | Reason |
|----------|------|--------|
| P0 | `/community` | PRIMARY FOCUS — needs full build-out |
| P0 | `/innercircle` | Core community funnel |
| P0 | `/events` | Community engagement driver |
| P1 | `/launchpad` | Main product hub |
| P1 | `/launchpad/events` | Event discovery |
| P1 | `/` | First impression |
| P2 | `/selfos` | Teaser only for now |
| P2 | `/tracks` | Existing, needs polish |
| P3 | All others | Iterative improvement |

---

## 6. Community Section — Deep Design

### 6.1 Community Hub (`/community`)

**Current State:** "Coming Soon" placeholder with floating particles.

**Target State:** Full community landing page.

**Sections:**
1. **Hero** — "The Network" with editorial typography
2. **What We Are** — Philosophy of community at Progeta
3. **Three Pillars:**
   - InnerCircle (vetted builders network)
   - Student Chapters (campus presence)
   - Events & Gatherings
4. **Upcoming Events Feed** — Pull from events data, filterable
5. **Chapter Map** — Visual representation of active chapters
6. **Join CTA** — Clear pathways: Apply to InnerCircle / Start a Chapter / Attend an Event

### 6.2 InnerCircle (`/innercircle`)

**Already built — 1662 lines, very polished.**

**Key Features:**
- Cinematic hero with staggered text reveals
- "Gate" application overlay with animated progress bar
- 3-question multi-stage application form
- Network SVG visualization with pulsing nodes
- Character count with color feedback
- Focus trap for accessibility
- Formspree integration for submissions
- 72-hour response commitment

**Improvements Needed:**
- Connect to Supabase for application storage
- Admin dashboard for reviewing applications
- Email notification on submission

### 6.3 Events System

**Current Data Structure:**

```typescript
// events.ts — General community events
interface Event {
  type: string;           // "Technical Events" | "Soft Skill & Career Events"
  title: string;
  description: string;
  date?: string;
  status?: string;
}

// events-data.ts — LaunchPad-specific events
interface LaunchpadEvent {
  date: string;
  name: string;
  type: 'workshop' | 'campus-drive' | 'chapter-event' | 'mixer' | 'online';
  typeLabel: string;
  location: string;
  status: 'open' | 'confirmed' | 'soon' | 'invite-only' | 'announcing';
  statusLabel: string;
  action: string;
  actionLink: string;
  description?: string;
}
```

**Creating a New Event (Current):**
1. Open `src/lib/content/events.ts` or `events-data.ts`
2. Add object to array
3. Commit & deploy

**Target: Unified Event System** (see Section 8)

---

## 7. File Structure — Optimized for Speed

### 7.1 Current Structure

```
src/
├── app.css                    # Global import hub
├── app.html                   # HTML shell
├── data/
│   └── glossary.json          # Glossary data
├── styles/
│   ├── reset.css              # CSS reset
│   ├── tokens.css             # Design tokens (colors, spacing, motion)
│   ├── typography.css         # Type scale, fonts, utilities
│   └── utilities.css          # Layout helpers
├── lib/
│   ├── index.ts               # Barrel export
│   ├── types.ts               # SelfOS types (Task, Habit, Goal, etc.)
│   ├── supabase.ts            # Supabase client init
│   ├── actions/
│   │   └── reveal.ts          # IntersectionObserver reveal action
│   ├── components/
│   │   ├── ComingSoon.svelte   # Reusable coming soon page
│   │   ├── animations/        # 11 animation components
│   │   ├── site/              # 6 site-level components
│   │   └── ui/                # 7 UI primitives
│   ├── content/               # 15 data files (TS)
│   ├── core/
│   │   └── storage.ts
│   ├── data/
│   │   ├── controller.ts      # Read/write controller (local + Supabase)
│   │   └── local-adapter.ts   # localStorage wrapper
│   ├── stores/
│   │   ├── auth.svelte.ts     # Auth state (Supabase)
│   │   ├── progress.ts        # Module completion tracking
│   │   └── theme.ts           # Theme store
│   ├── ui/
│   │   ├── actions.ts         # reveal + tilt actions
│   │   └── components/        # Additional UI components
│   └── games/                 # Game logic
└── routes/                    # 21 route directories + 4 root files
```

### 7.2 Proposed Structure (Optimized)

```
src/
├── styles/                    # NO CHANGES — design system stays
├── lib/
│   ├── components/
│   │   ├── site/              # Nav, Footer, Loading, Search, BrandMark
│   │   ├── ui/                # Button, Card, Input, Modal, Tag, Toast
│   │   ├── animations/        # ScrollReveal, CountUp, etc.
│   │   └── community/         # NEW — Community-specific components
│   │       ├── EventCard.svelte
│   │       ├── EventFilters.svelte
│   │       ├── ChapterCard.svelte
│   │       └── MemberBadge.svelte
│   ├── content/               # Static data — ADD:
│   │   ├── community-data.ts  # NEW — chapters, member counts
│   │   └── ...existing files
│   ├── services/              # NEW — Supabase service layer
│   │   ├── events.ts          # CRUD for events
│   │   ├── applications.ts    # InnerCircle applications
│   │   └── registrations.ts   # Event registrations
│   └── ...existing
└── routes/
    ├── community/
    │   ├── +page.svelte       # REBUILD — Community Hub
    │   ├── chapters/
    │   │   └── +page.svelte   # NEW — Chapters directory
    │   └── events/
    │       └── +page.svelte   # NEW — Community events
    └── ...existing
```

### 7.3 Creating a New Event — Target Workflow

**Step 1: Add to content file (30 seconds)**
```typescript
// src/lib/content/events-data.ts — just add an object:
{
  date: 'JUN 15',
  name: 'Cloud Security Workshop',
  type: 'workshop',
  typeLabel: 'WORKSHOP',
  location: 'Online',
  status: 'open',
  statusLabel: '● OPEN',
  action: 'Register →',
  actionLink: '/events/cloud-security',
  description: 'Hands-on AWS security hardening.',
}
```

**Step 2 (Future with Supabase): Admin panel**
- `/admin/events/new` — form-based event creation
- Auto-generates event page
- Sends notifications to registered users

---

## 8. Supabase Integration Plan

### 8.1 Current State

- `@supabase/supabase-js` installed
- Client initialized in `src/lib/supabase.ts`
- Auth store built (`src/lib/stores/auth.svelte.ts`)
- Data controller with local/cloud mode switching
- Env vars: `PUBLIC_SUPABASE_URL`, `PUBLIC_SUPABASE_ANON_KEY`
- **Not yet connected** — runs in local-only mode

### 8.2 Database Schema (Proposed)

```sql
-- Events
create table events (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  type text not null, -- 'workshop','campus-drive','chapter-event','mixer','online'
  date timestamptz,
  location text,
  status text default 'upcoming',
  max_capacity int,
  registration_link text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Event Registrations
create table event_registrations (
  id uuid primary key default gen_random_uuid(),
  event_id uuid references events(id),
  name text not null,
  email text not null,
  institution text,
  created_at timestamptz default now()
);

-- InnerCircle Applications
create table innercircle_applications (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  q1 text not null,
  q2 text not null,
  q3 text not null,
  status text default 'pending', -- 'pending','accepted','rejected'
  reviewed_at timestamptz,
  created_at timestamptz default now()
);

-- Chapters
create table chapters (
  id uuid primary key default gen_random_uuid(),
  institution text not null,
  city text not null,
  leader_name text,
  leader_email text,
  member_count int default 0,
  status text default 'active',
  created_at timestamptz default now()
);

-- Contact Form Submissions
create table contact_submissions (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  message text not null,
  type text, -- 'general','partnership','chapter'
  created_at timestamptz default now()
);
```

### 8.3 Row Level Security

- Events: Public read, authenticated admin write
- Registrations: Public insert, admin read
- Applications: Public insert, admin read/update
- Contact: Public insert, admin read

---

## 9. Component Library

### 9.1 Existing Components

| Component | Path | Purpose |
|-----------|------|---------|
| `Button` | `ui/Button.svelte` | Primary/secondary/ghost/text variants |
| `Card` | `ui/Card.svelte` | Generic card container |
| `Input` | `ui/Input.svelte` | Form input with label |
| `Modal` | `ui/Modal.svelte` | Overlay modal |
| `Tag` | `ui/Tag.svelte` | Status/category tags |
| `Toast` | `ui/Toast.svelte` | Notification toasts |
| `EnrollmentModal` | `ui/EnrollmentModal.svelte` | Track enrollment flow |
| `SiteNav` | `site/SiteNav.svelte` | Floating OS dock with mega menus |
| `SiteFooter` | `site/SiteFooter.svelte` | Massive typography footer |
| `GlobalSearch` | `site/GlobalSearch.svelte` | Command palette search |
| `LoadingScreen` | `site/LoadingScreen.svelte` | Boot sequence animation |
| `BrandMark` | `site/BrandMark.svelte` | Logo/wordmark component |
| `CursorGlow` | `site/CursorGlow.svelte` | Custom ring+dot cursor |
| `ScrollReveal` | `animations/ScrollReveal.svelte` | Intersection observer reveal |

### 9.2 New Components Needed

| Component | Purpose |
|-----------|---------|
| `EventCard` | Unified event display card |
| `EventFilters` | Type/status/date filter bar |
| `ChapterCard` | Chapter info display |
| `Timeline` | Reusable vertical timeline |
| `StatusBadge` | Event status indicators |
| `CountdownTimer` | Event countdown |
| `RegistrationForm` | Inline event registration |
| `MobileDrawer` | Full-screen mobile nav (improve existing) |
| `CommandPalette` | Enhanced search with actions |
| `Breadcrumb` | Navigation breadcrumbs |
| `Skeleton` | Loading skeleton placeholders |
| `EmptyState` | Configurable empty state displays |

---

## 10. Animation System

### 10.1 Existing Animations

| Name | Type | Used For |
|------|------|----------|
| ScrollReveal | IntersectionObserver | Section entrance reveals |
| Constellation | Canvas/SVG | Background decoration |
| MorphingConstellation | Canvas | Dynamic background |
| ParticleField | Canvas | Particle effects |
| Universe | Canvas | Space background |
| OrbitalSystem | SVG | SelfOS visual |
| GridMorph | SVG | LaunchPad background |
| CountUp | JS | Statistics animation |
| TypewriterReveal | JS | Text typing effect |
| LineDrawing | SVG | Line animation |
| NoiseTexture | Canvas | Texture overlay |

### 10.2 Animation Guidelines

- **Duration:** 250–800ms for UI, up to 2s for cinematic
- **Easing:** `cubic-bezier(0.16, 1, 0.3, 1)` standard, `linear` for precise
- **Distance:** 10–20px maximum for reveals
- **Always respect** `prefers-reduced-motion`
- **No bounce** — flat, immediate, controlled

### 10.3 Unique Animations to Add

1. **Boot Sequence (Enhanced)** — Terminal-style text rendering on first visit
2. **Dock Hover Magnification** — macOS-style icon scaling on nav hover
3. **Card Depth Shift** — Subtle translateZ on hover for 3D feel
4. **Section Wipe Transitions** — Horizontal line sweep between sections
5. **Status Pulse** — Subtle pulse on "OPERATIONAL" indicators
6. **Typing Cursor** — Blinking cursor on hero taglines
7. **Network Graph** — Animated connection lines for community visualization
8. **Progress Ring** — Circular progress for module completion

---

## 11. SEO & Performance

### 11.1 Current SEO

- Proper `<title>` and `<meta description>` per page
- Open Graph and Twitter Card meta tags
- JSON-LD structured data (Organization)
- Canonical URLs
- Semantic HTML structure
- Sitemap generation

### 11.2 Performance Targets

| Metric | Target |
|--------|--------|
| LCP | < 2.5s |
| FID | < 100ms |
| CLS | < 0.1 |
| Bundle Size | < 200KB initial |
| Font Loading | `display=swap`, preconnect to Google Fonts |

---

## 12. Tech Stack Summary

| Layer | Technology |
|-------|-----------|
| Framework | SvelteKit (Svelte 5 with runes) |
| Styling | Vanilla CSS + CSS Variables |
| Animation | Svelte transitions + GSAP + IntersectionObserver |
| Icons | lucide-svelte |
| Backend | Supabase (Auth + Database + Storage) |
| Forms | Google Apps Script (current) → Supabase (target) |
| Deployment | Static adapter → GitHub Pages |
| Domain | progeta.in |

---

## 13. Content Data Architecture

### 13.1 Data Files

| File | Records | Purpose |
|------|---------|---------|
| `events.ts` | 18 events | Community events catalog |
| `events-data.ts` | 6 events | LaunchPad events with registration |
| `launchpad-data.ts` | 6 tracks | Track metadata, competencies, prerequisites |
| `modules.ts` | 54+ modules | Full module catalog |
| `workshops.ts` | ~10 workshops | Workshop curriculum data |
| `workshops-data.ts` | 3 events | Upcoming workshop events |
| `jobs.ts` | Large | Career track job data |
| `articles.ts` | 3 articles | Intelligence briefs |
| `games-catalog.ts` | Games | Interactive simulation data |
| `simulations.ts` | 1 game | Cmd Hero game data |
| `certificates-data.ts` | 3 certs | Issued certificates |
| `highlights.ts` | Config | Homepage highlights, stats, testimonials |
| `constants.ts` | Config | Button labels, form helpers, empty states |
| `concepts.ts` | Large | Educational concepts |
| `glossary.json` | 21 terms | Technical glossary |

### 13.2 Adding Content — Quick Reference

**New Event:** Add to `events-data.ts` array → deploy  
**New Module:** Add to `modules.ts` array → deploy  
**New Article:** Add to `articles.ts` array → deploy  
**New Track:** Add to `launchpad-data.ts` + `jobs.ts` → deploy  
**New Workshop:** Add to `workshops-data.ts` array → deploy  
**New Certificate:** Add to `certificates-data.ts` → deploy  
**New Glossary Term:** Add to `glossary.json` → deploy  

---

## 14. Roadmap

### Phase 1: Community Foundation (Current Sprint)
- [ ] Build out `/community` hub page
- [ ] Enhance `/events` with filters and search
- [ ] Connect InnerCircle form to Supabase
- [ ] Create event registration flow
- [ ] Mobile-optimize all community pages

### Phase 2: LaunchPad Polish
- [ ] Unify event data structures
- [ ] Add event detail pages (`/events/[id]`)
- [ ] Workshop registration integration
- [ ] Chapter application form

### Phase 3: SelfOS Teaser
- [ ] Enhanced coming-soon page with email capture
- [ ] Feature preview cards
- [ ] Countdown to launch

### Phase 4: Admin & Automation
- [ ] Supabase admin dashboard
- [ ] Event CRUD from admin panel
- [ ] Email notifications via Supabase Edge Functions
- [ ] Analytics dashboard

---

## 15. Design Tokens Quick Reference

```css
/* Colors */
--ground: #000000;
--surface-1: #0A0A0A;
--ink-1: #FFFFFF;
--ink-2: #B3B3B3;
--ink-4: #4D4D4D;
--border-1: #161616;
--border-2: #242424;

/* Typography */
--font-display: 'Inter', system-ui, sans-serif;
--font-mono: 'DM Mono', monospace;
--text-base: clamp(14px, 1.5vw, 16px);
--text-4xl: clamp(64px, 8vw, 120px);

/* Spacing */
--sp-4: 16px;
--sp-8: 64px;
--section-pad: clamp(96px, 15vw, 200px);

/* Motion */
--ease-standard: cubic-bezier(0.16, 1, 0.3, 1);
--dur-short: 250ms;
--dur-medium: 400ms;
```

---

*This document is the single source of truth for all design and architecture decisions. Edit sections directly as requirements evolve.*
