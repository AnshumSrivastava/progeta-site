# Progeta Technologies — Website Revamp: Execution Plan

> **Version:** 2.1 — Final (Post-Review)
> **Date:** 2 June 2026
> **Domain:** progeta.in
> **Status:** APPROVED — Ready for Execution

---

## Decisions Log (From Review)

| # | Question | Decision |
|---|----------|----------|
| 1 | Expert onboarding | **Admin-only** — no self-signup |
| 2 | Payment for bookings | **Cashfree** payment links + in-site scheduling |
| 3 | SelfOS waitlist fields | **Name, Goal, Why?** |
| 4 | Interview scheduling | **Booking system on the site** |
| 5 | Content migration | **Migrate all** existing content (54+ modules, 6 tracks, 18 events, articles, glossary, games) |
| 6 | Authentication | **Both sides** — students get accounts, admin/experts get accounts |
| 7 | Domain | **progeta.in** exclusively |
| 8 | Member count | **Not displayed** for now |
| 9 | InnerCircle events | **Not on website** (or simple list only) — community runs through **Discord** |
| 10 | SelfOS beta counter | **No live counter** for now |

---

## 1. Tech Stack (Final)

| Layer | Technology | Purpose |
|-------|-----------|---------|
| **Framework** | Next.js 15 (App Router) | SSR, RSC, Server Actions, API routes |
| **UI** | React 19 | Component library |
| **Language** | TypeScript 5 | Type safety |
| **Styling** | Vanilla CSS (CSS Modules + Custom Properties) | Full control, no framework overhead |
| **Database** | Supabase (PostgreSQL) | Auth, DB, Storage, Edge Functions, Realtime |
| **Auth** | Supabase Auth | Student accounts, admin accounts, expert accounts |
| **Payments** | Cashfree | Expert session payment links |
| **Email** | Resend (via Supabase Edge Functions) | Transactional emails (applications, waitlist, bookings) |
| **Icons** | Lucide React | Consistent icon set |
| **Fonts** | Google Fonts (Inter, DM Mono, Cormorant Garamond) | Typography system |
| **Deployment** | Vercel | Optimized for Next.js |
| **Community** | Discord | InnerCircle management (external) |

---

## 2. Route Architecture

```
app/
│
├── layout.tsx                         # Root: fonts, nav, footer, providers, metadata
├── page.tsx                           # Landing — hero, 3 pillars overview, CTA
├── globals.css                        # Design tokens, reset, typography, utilities
├── not-found.tsx                      # Custom 404
│
├── (auth)/                            # Auth route group (no site nav/footer)
│   ├── login/page.tsx                 # Login (students + admin + experts)
│   ├── signup/page.tsx                # Student signup
│   ├── forgot-password/page.tsx
│   └── callback/route.ts             # Supabase OAuth callback
│
├── (marketing)/                       # Public marketing pages
│   ├── about/page.tsx                 # Mission, philosophy, team
│   ├── contact/page.tsx               # Contact form
│   ├── pricing/page.tsx               # Pricing plans
│   └── legal/
│       ├── privacy/page.tsx
│       ├── terms/page.tsx
│       ├── cookies/page.tsx
│       └── disclaimer/page.tsx
│
├── launchpad/                         # ═══ PILLAR 1 ═══
│   ├── layout.tsx                     # Accent: --accent-launchpad
│   ├── page.tsx                       # LaunchPad hub
│   ├── tracks/
│   │   ├── page.tsx                   # All tracks grid
│   │   └── [slug]/page.tsx            # Track detail + modules
│   ├── modules/
│   │   ├── page.tsx                   # Searchable module catalog
│   │   └── [slug]/page.tsx            # Module detail
│   ├── experts/
│   │   ├── page.tsx                   # Expert directory (public)
│   │   └── [slug]/page.tsx            # Expert profile + reviews + book + pay
│   ├── events/
│   │   ├── page.tsx                   # Events listing (filterable)
│   │   └── [slug]/page.tsx            # Event detail + registration
│   └── competitions/
│       ├── page.tsx                   # Competitions listing
│       └── [slug]/page.tsx            # Competition detail + registration
│
├── innercircle/                       # ═══ PILLAR 2 ═══
│   ├── layout.tsx                     # Accent: --accent-innercircle
│   ├── page.tsx                       # InnerCircle landing + philosophy
│   └── apply/page.tsx                 # Multi-step application form
│
├── selfos/                            # ═══ PILLAR 3 ═══
│   ├── layout.tsx                     # Accent: --accent-selfos
│   └── page.tsx                       # SelfOS landing + waitlist form
│
├── resources/                         # Knowledge hub
│   ├── articles/
│   │   ├── page.tsx                   # Intel briefs listing
│   │   └── [slug]/page.tsx            # Article detail
│   ├── glossary/page.tsx              # Technical glossary
│   └── simulations/page.tsx           # Interactive simulations
│
├── dashboard/                         # Student dashboard (authenticated)
│   ├── layout.tsx                     # Auth guard — students only
│   ├── page.tsx                       # Student home (enrolled tracks, bookings)
│   ├── bookings/page.tsx              # My expert bookings
│   └── profile/page.tsx               # Edit profile
│
├── admin/                             # Admin panel (admin role only)
│   ├── layout.tsx                     # Auth guard — admin role
│   ├── page.tsx                       # Admin dashboard overview
│   ├── experts/
│   │   ├── page.tsx                   # Manage experts list
│   │   ├── new/page.tsx               # Add new expert form
│   │   └── [id]/edit/page.tsx         # Edit expert
│   ├── events/
│   │   ├── page.tsx                   # Manage events
│   │   ├── new/page.tsx               # Create event
│   │   └── [id]/edit/page.tsx         # Edit event
│   ├── applications/page.tsx          # Review InnerCircle applications
│   ├── waitlist/page.tsx              # SelfOS waitlist management
│   ├── bookings/page.tsx              # All expert bookings
│   └── users/page.tsx                 # User management
│
├── verify/page.tsx                    # Certificate verification
│
└── api/
    ├── auth/callback/route.ts         # Supabase auth callback
    ├── apply/route.ts                 # Application submission
    ├── waitlist/route.ts              # SelfOS waitlist
    ├── reviews/route.ts               # Expert review submission
    ├── register/route.ts              # Event registration
    ├── contact/route.ts               # Contact form
    ├── bookings/
    │   ├── create/route.ts            # Create booking + Cashfree link
    │   ├── confirm/route.ts           # Cashfree webhook confirmation
    │   └── slots/route.ts             # Get expert available slots
    └── webhooks/
        └── cashfree/route.ts          # Cashfree payment webhook
```

**Total: ~50 routes**

---

## 3. Database Schema

### 3.1 Auth & Users

```sql
-- Extends Supabase auth.users with profile data
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  avatar_url TEXT,
  institution TEXT,                     -- College name
  year_of_study TEXT,                   -- "1st Year", "2nd Year", etc.
  role TEXT DEFAULT 'student',          -- 'student' | 'admin' | 'super_admin'
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Trigger: auto-create profile on user signup
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO profiles (id, full_name, email)
  VALUES (NEW.id, COALESCE(NEW.raw_user_meta_data->>'full_name', ''), NEW.email);
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();
```

### 3.2 LaunchPad Tables

```sql
-- Career Tracks (migrated from launchpad-data.ts)
CREATE TABLE tracks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  tagline TEXT,
  description TEXT,
  long_description TEXT,               -- Markdown
  icon TEXT,                           -- Lucide icon name
  color TEXT,                          -- Hex accent color
  difficulty TEXT CHECK (difficulty IN ('beginner', 'intermediate', 'advanced')),
  duration TEXT,                       -- "12 weeks"
  prerequisites TEXT[],
  outcomes TEXT[],
  competencies TEXT[],
  is_active BOOLEAN DEFAULT true,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Modules (migrated from modules.ts — 54+ records)
CREATE TABLE modules (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  track_id UUID REFERENCES tracks(id) ON DELETE SET NULL,
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  code TEXT,                           -- e.g. "CYB-101"
  description TEXT,
  content TEXT,                        -- Markdown
  duration_minutes INTEGER,
  difficulty TEXT CHECK (difficulty IN ('beginner', 'intermediate', 'advanced')),
  tags TEXT[],
  sort_order INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Experts (admin-managed only)
CREATE TABLE experts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,  -- optional auth link
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  email TEXT NOT NULL,
  bio TEXT,
  short_bio TEXT,                      -- For card display
  photo_url TEXT,                      -- Supabase Storage
  expertise TEXT[] NOT NULL,           -- ['cybersecurity', 'cloud', 'ai']
  hourly_rate INTEGER NOT NULL,        -- In INR (paise not needed, whole numbers)
  currency TEXT DEFAULT 'INR',
  calendly_url TEXT,                   -- Fallback if no in-app scheduling
  linkedin_url TEXT,
  github_url TEXT,
  twitter_url TEXT,
  is_active BOOLEAN DEFAULT true,
  average_rating DECIMAL(3,2) DEFAULT 0.00,
  review_count INTEGER DEFAULT 0,
  total_sessions INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Expert Availability (for in-app scheduling)
CREATE TABLE expert_availability (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  expert_id UUID REFERENCES experts(id) ON DELETE CASCADE,
  day_of_week INTEGER NOT NULL CHECK (day_of_week BETWEEN 0 AND 6),  -- 0=Sunday
  start_time TIME NOT NULL,
  end_time TIME NOT NULL,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Bookings (expert sessions)
CREATE TABLE bookings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  expert_id UUID REFERENCES experts(id) ON DELETE CASCADE,
  student_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  booking_date DATE NOT NULL,
  start_time TIME NOT NULL,
  end_time TIME NOT NULL,
  duration_minutes INTEGER DEFAULT 60,
  topic TEXT,                          -- What the student wants to discuss
  status TEXT DEFAULT 'pending',       -- 'pending' | 'confirmed' | 'paid' | 'completed' | 'cancelled'
  amount INTEGER NOT NULL,             -- In INR
  cashfree_order_id TEXT,              -- Cashfree payment order ID
  cashfree_payment_link TEXT,          -- Payment link URL
  payment_status TEXT DEFAULT 'unpaid', -- 'unpaid' | 'paid' | 'refunded'
  meeting_link TEXT,                   -- Google Meet / Zoom link (auto-generated or manual)
  notes TEXT,                          -- Post-session notes
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Expert Reviews
CREATE TABLE expert_reviews (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  expert_id UUID REFERENCES experts(id) ON DELETE CASCADE,
  reviewer_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  reviewer_name TEXT NOT NULL,
  rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
  review_text TEXT,
  is_approved BOOLEAN DEFAULT false,   -- Admin moderation required
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Function: Auto-update expert rating on new review
CREATE OR REPLACE FUNCTION update_expert_rating()
RETURNS TRIGGER AS $$
BEGIN
  UPDATE experts SET
    average_rating = (SELECT AVG(rating)::DECIMAL(3,2) FROM expert_reviews WHERE expert_id = NEW.expert_id AND is_approved = true),
    review_count = (SELECT COUNT(*) FROM expert_reviews WHERE expert_id = NEW.expert_id AND is_approved = true),
    updated_at = now()
  WHERE id = NEW.expert_id;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER on_review_change
  AFTER INSERT OR UPDATE ON expert_reviews
  FOR EACH ROW EXECUTE FUNCTION update_expert_rating();

-- Events (workshops, lectures, competitions, campus drives, mixers)
CREATE TABLE events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description TEXT,
  long_description TEXT,               -- Markdown
  type TEXT NOT NULL CHECK (type IN ('workshop', 'lecture', 'competition', 'campus-drive', 'mixer', 'online')),
  pillar TEXT DEFAULT 'launchpad' CHECK (pillar IN ('launchpad', 'innercircle', 'general')),
  date TIMESTAMPTZ,
  end_date TIMESTAMPTZ,
  location TEXT,
  is_online BOOLEAN DEFAULT false,
  meeting_link TEXT,
  max_capacity INTEGER,
  current_registrations INTEGER DEFAULT 0,
  status TEXT DEFAULT 'upcoming' CHECK (status IN ('upcoming', 'open', 'sold-out', 'completed', 'cancelled')),
  is_invite_only BOOLEAN DEFAULT false,
  image_url TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Event Registrations
CREATE TABLE event_registrations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  event_id UUID REFERENCES events(id) ON DELETE CASCADE,
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,  -- nullable for non-logged-in
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  institution TEXT,
  year_of_study TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE(event_id, email)
);

-- Competitions (extra fields beyond events)
CREATE TABLE competitions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  event_id UUID REFERENCES events(id) ON DELETE CASCADE,
  rules TEXT,                          -- Markdown
  prizes JSONB,                        -- [{position: 1, title: "1st", prize: "₹10,000"}, ...]
  submission_deadline TIMESTAMPTZ,
  team_size_min INTEGER DEFAULT 1,
  team_size_max INTEGER DEFAULT 1,
  created_at TIMESTAMPTZ DEFAULT now()
);
```

### 3.3 InnerCircle Tables

```sql
-- InnerCircle Applications (core CTA)
CREATE TABLE applications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,  -- if logged in
  -- Step 1
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  institution TEXT,
  year_of_study TEXT,
  -- Step 2-4
  what_building TEXT NOT NULL,
  why_join TEXT NOT NULL,
  what_bring TEXT NOT NULL,
  -- Status
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'shortlisted', 'interview_scheduled', 'interviewed', 'accepted', 'rejected')),
  admin_notes TEXT,
  interview_date TIMESTAMPTZ,          -- Scheduled interview date/time
  interview_link TEXT,                 -- Meeting link for interview
  reviewed_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  reviewed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Interview Slots (admin sets available slots for InnerCircle interviews)
CREATE TABLE interview_slots (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  date DATE NOT NULL,
  start_time TIME NOT NULL,
  end_time TIME NOT NULL,
  is_booked BOOLEAN DEFAULT false,
  booked_by UUID REFERENCES applications(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ DEFAULT now()
);
```

### 3.4 SelfOS Tables

```sql
-- SelfOS Waitlist
CREATE TABLE selfos_waitlist (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  goal TEXT NOT NULL,                  -- "What's your goal?"
  why TEXT NOT NULL,                   -- "Why SelfOS?"
  position SERIAL,                    -- Auto-incrementing position
  beta_eligible BOOLEAN DEFAULT false, -- Set via trigger: true if position <= 100
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Trigger: mark first 100 as beta-eligible
CREATE OR REPLACE FUNCTION check_beta_eligibility()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.position <= 100 THEN
    NEW.beta_eligible := true;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER on_waitlist_insert
  BEFORE INSERT ON selfos_waitlist
  FOR EACH ROW EXECUTE FUNCTION check_beta_eligibility();
```

### 3.5 Shared Tables

```sql
-- Contact Form
CREATE TABLE contact_submissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  subject TEXT,
  message TEXT NOT NULL,
  type TEXT DEFAULT 'general' CHECK (type IN ('general', 'partnership', 'chapter', 'feedback', 'media')),
  is_read BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Articles / Intel Briefs (migrated from articles.ts)
CREATE TABLE articles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  excerpt TEXT,
  content TEXT NOT NULL,               -- Markdown
  category TEXT,
  tags TEXT[],
  author TEXT DEFAULT 'Progeta',
  cover_image_url TEXT,
  is_published BOOLEAN DEFAULT true,
  published_at TIMESTAMPTZ DEFAULT now(),
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Glossary Terms (migrated from glossary.json)
CREATE TABLE glossary (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  term TEXT UNIQUE NOT NULL,
  definition TEXT NOT NULL,
  category TEXT,
  related_terms TEXT[],
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Certificates (for verification)
CREATE TABLE certificates (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  certificate_id TEXT UNIQUE NOT NULL,  -- Public verification ID
  holder_name TEXT NOT NULL,
  course_name TEXT NOT NULL,
  track TEXT,
  issued_at DATE NOT NULL,
  valid_until DATE,
  is_valid BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now()
);
```

### 3.6 Row Level Security (All Tables)

```sql
-- Profiles
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users read own profile" ON profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users update own profile" ON profiles FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Admin read all profiles" ON profiles FOR SELECT USING (
  EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role IN ('admin', 'super_admin'))
);

-- Experts: public read, admin write
ALTER TABLE experts ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public read active experts" ON experts FOR SELECT USING (is_active = true);
CREATE POLICY "Admin manage experts" ON experts FOR ALL USING (
  EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role IN ('admin', 'super_admin'))
);

-- Reviews: public insert (auth required), public read approved, admin full
ALTER TABLE expert_reviews ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Auth users insert reviews" ON expert_reviews FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "Public read approved reviews" ON expert_reviews FOR SELECT USING (is_approved = true);
CREATE POLICY "Admin manage reviews" ON expert_reviews FOR ALL USING (
  EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role IN ('admin', 'super_admin'))
);

-- Bookings: student sees own, expert sees own, admin sees all
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Student reads own bookings" ON bookings FOR SELECT USING (student_id = auth.uid());
CREATE POLICY "Expert reads own bookings" ON bookings FOR SELECT USING (
  expert_id IN (SELECT id FROM experts WHERE user_id = auth.uid())
);
CREATE POLICY "Auth users create bookings" ON bookings FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "Admin manage bookings" ON bookings FOR ALL USING (
  EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role IN ('admin', 'super_admin'))
);

-- Applications: public insert, admin read/update
ALTER TABLE applications ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public insert applications" ON applications FOR INSERT WITH CHECK (true);
CREATE POLICY "Admin manage applications" ON applications FOR ALL USING (
  EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role IN ('admin', 'super_admin'))
);

-- Waitlist: public insert, admin read
ALTER TABLE selfos_waitlist ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public insert waitlist" ON selfos_waitlist FOR INSERT WITH CHECK (true);
CREATE POLICY "Admin read waitlist" ON selfos_waitlist FOR ALL USING (
  EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role IN ('admin', 'super_admin'))
);

-- Events: public read, admin write
ALTER TABLE events ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public read events" ON events FOR SELECT USING (true);
CREATE POLICY "Admin manage events" ON events FOR ALL USING (
  EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role IN ('admin', 'super_admin'))
);

-- Event Registrations: public insert, user reads own, admin reads all
ALTER TABLE event_registrations ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public insert registrations" ON event_registrations FOR INSERT WITH CHECK (true);
CREATE POLICY "Admin read registrations" ON event_registrations FOR ALL USING (
  EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role IN ('admin', 'super_admin'))
);

-- Tracks, Modules, Articles, Glossary, Certificates: public read, admin write
-- (same pattern applied to all content tables)
```

---

## 4. Feature Specifications (Detailed)

### 4.1 Expert Booking + Cashfree Payment Flow

```
Student browses /launchpad/experts
    → Clicks expert card
    → /launchpad/experts/[slug] — sees profile, reviews, hourly rate
    → Clicks "Book a Session"
    → Scheduling modal opens:
        1. Select date (from expert's availability)
        2. Select time slot (30 min or 60 min)
        3. Enter topic/question (textarea)
        4. Click "Proceed to Payment"
    → API creates booking record (status: 'pending')
    → API creates Cashfree payment link (amount = hourly_rate × duration)
    → Student is redirected to Cashfree payment page
    → On payment success:
        - Cashfree webhook hits /api/webhooks/cashfree
        - Booking status → 'paid'
        - Email sent to student (confirmation + meeting link)
        - Email sent to expert (new booking notification)
    → On payment failure/cancel:
        - Booking status → 'cancelled'
        - Student shown error message
```

**Cashfree Integration Points:**
- `POST /api/bookings/create` — creates Cashfree order + payment link
- `POST /api/webhooks/cashfree` — handles payment confirmation webhook
- Environment variables: `CASHFREE_APP_ID`, `CASHFREE_SECRET_KEY`, `CASHFREE_ENV` (sandbox/production)

### 4.2 InnerCircle Application + Interview Booking Flow

```
Student visits /innercircle
    → Reads about the community
    → Clicks "Apply Now" → /innercircle/apply
    → Multi-step form:
        Step 1: Name, Email, Phone, College, Year
        Step 2: "What are you building or working on?" (min 100 chars)
        Step 3: "Why do you want to join InnerCircle?" (min 100 chars)
        Step 4: "What's one thing you'd bring to the community?"
    → Submit
    → Data saved to Supabase `applications` table
    → Email to admin with full application details
    → Confirmation page: "We'll review within 72 hours"
    
Admin reviews (via /admin/applications):
    → Reads application
    → Status: pending → shortlisted
    → System sends email to applicant: "You're shortlisted! Book your interview."
    → Email contains link to interview booking page
    
Applicant books interview:
    → Clicks booking link
    → Sees available interview slots (from `interview_slots` table)
    → Selects slot → confirmed
    → Both parties get email with meeting link
    
Post-interview:
    → Admin marks as accepted/rejected
    → If accepted: welcome email with Discord invite link
    → If rejected: graceful rejection email
```

### 4.3 SelfOS Waitlist Flow

```
Visitor lands on /selfos
    → Sees feature preview cards, privacy messaging
    → Waitlist form: Name, Goal ("What's your main goal?"), Why ("Why SelfOS?")
    → Submit
    → If email already exists → "You're already on the waitlist!"
    → Otherwise:
        - Saved to `selfos_waitlist` with auto-incremented position
        - If position ≤ 100 → beta_eligible = true
        - Confirmation email:
            Position ≤ 100: "You're in the first 100! Beta access coming."
            Position > 100: "You're on the waitlist. We'll notify you."
        - Admin notification email
```

### 4.4 Authentication System

```
Three user types:
├── Student
│   - Signs up via /signup (email + password, or Google OAuth)
│   - Profile: name, email, phone, institution, year
│   - Can: browse content, book experts, register for events, leave reviews
│   - Dashboard at /dashboard
│
├── Expert (no self-signup)
│   - Account created by admin at /admin/experts/new
│   - Admin creates Supabase auth user + expert profile
│   - Can: view their bookings, manage availability
│   - (Future: expert dashboard)
│
└── Admin
    - Manually set role in profiles table
    - Full access to /admin/*
    - Can: CRUD experts, events, review applications, manage waitlist
```

### 4.5 Content Migration Map

| Source File | Records | Target Table | Migration Strategy |
|-------------|---------|-------------|-------------------|
| `src/lib/content/launchpad-data.ts` | 6 tracks | `tracks` | Parse TS → insert SQL seed |
| `src/lib/content/modules.ts` | 54+ modules | `modules` | Parse TS → insert SQL seed |
| `src/lib/content/events.ts` | 18 events | `events` | Parse TS → insert SQL seed |
| `src/lib/content/events-data.ts` | 6 events | `events` | Merge with above |
| `src/lib/content/articles.ts` | 3 articles | `articles` | Parse TS → insert SQL seed |
| `src/data/glossary.json` | 21 terms | `glossary` | Direct JSON → SQL |
| `src/lib/content/workshops.ts` | ~10 | `events` (type: workshop) | Parse TS → insert SQL seed |
| `src/lib/content/certificates-data.ts` | 3 | `certificates` | Parse TS → insert SQL seed |
| `src/lib/content/games-catalog.ts` | games | Static in code (for now) | Keep as TS data file |
| `src/lib/content/jobs.ts` | large | Static in code | Keep as TS data file |

**Migration script**: A one-time Node.js script that reads the existing TS/JSON files and generates a `seed.sql` file for Supabase.

---

## 5. Component Inventory

### 5.1 Design System (ui/)

```
components/ui/
├── Button/
│   ├── Button.tsx                     # variant: primary|secondary|ghost|outline|text|danger
│   └── Button.module.css             # size: sm|md|lg, loading state, icon support
├── Card/
│   ├── Card.tsx                       # variant: surface|elevated|outlined|glass
│   └── Card.module.css               # hover effects, padding variants
├── Input/
│   ├── Input.tsx                      # label, error, icon, type
│   └── Input.module.css
├── Textarea/
│   ├── Textarea.tsx                   # label, charCount, min/maxLength
│   └── Textarea.module.css
├── Select/
│   ├── Select.tsx                     # options, placeholder, searchable
│   └── Select.module.css
├── Modal/
│   ├── Modal.tsx                      # isOpen, onClose, title, size
│   └── Modal.module.css              # Focus trap, backdrop blur
├── Tag/
│   ├── Tag.tsx                        # variant, color, removable
│   └── Tag.module.css
├── Badge/
│   ├── Badge.tsx                      # variant: live|pending|closed|beta
│   └── Badge.module.css
├── Toast/
│   ├── Toast.tsx                      # type: success|error|info|warning
│   ├── ToastProvider.tsx              # Context provider
│   └── Toast.module.css
├── Avatar/
│   ├── Avatar.tsx                     # src, name (fallback initials), size
│   └── Avatar.module.css
├── StarRating/
│   ├── StarRating.tsx                 # value, editable, onChange, size
│   └── StarRating.module.css
├── Counter/
│   ├── Counter.tsx                    # target, duration, prefix, suffix
│   └── Counter.module.css
├── Countdown/
│   ├── Countdown.tsx                  # targetDate, onExpire
│   └── Countdown.module.css
├── ProgressBar/
│   ├── ProgressBar.tsx                # currentStep, totalSteps, labels
│   └── ProgressBar.module.css
├── Skeleton/
│   ├── Skeleton.tsx                   # variant: text|card|avatar|table-row
│   └── Skeleton.module.css
├── Tabs/
│   ├── Tabs.tsx                       # tabs array, activeTab, onChange
│   └── Tabs.module.css
└── EmptyState/
    ├── EmptyState.tsx                 # icon, title, description, action
    └── EmptyState.module.css
```

### 5.2 Site Components (site/)

```
components/site/
├── SiteNav/
│   ├── SiteNav.tsx                    # Desktop: floating dock. Mobile: bottom bar
│   ├── NavLink.tsx
│   ├── MegaMenu.tsx                   # Dropdown for each pillar
│   └── SiteNav.module.css
├── MobileDrawer/
│   ├── MobileDrawer.tsx               # Full-screen hamburger menu
│   └── MobileDrawer.module.css
├── SiteFooter/
│   ├── SiteFooter.tsx
│   └── SiteFooter.module.css
├── LoadingScreen/
│   ├── LoadingScreen.tsx              # Boot animation (session-aware)
│   └── LoadingScreen.module.css
├── GlobalSearch/
│   ├── GlobalSearch.tsx               # Ctrl+K command palette
│   └── GlobalSearch.module.css
├── BrandMark/
│   ├── BrandMark.tsx                  # Logo + "PROGETA Technologies"
│   └── BrandMark.module.css
├── CursorGlow/
│   ├── CursorGlow.tsx                 # Ring + dot (desktop only)
│   └── CursorGlow.module.css
├── Breadcrumb/
│   ├── Breadcrumb.tsx
│   └── Breadcrumb.module.css
└── SEOHead/
    └── SEOHead.tsx                    # Per-page metadata generator
```

### 5.3 Feature Components

```
components/launchpad/
├── ExpertCard/                        # Grid card: photo, name, expertise, rate, rating
├── ExpertProfile/                     # Full profile layout
├── ReviewCard/                        # Single review display
├── ReviewForm/                        # Star rating + text input
├── BookingModal/                      # Date/time picker + Cashfree redirect
├── BookingCard/                       # Booking in dashboard/admin
├── EventCard/                         # Event listing card with status
├── EventRegistration/                 # Inline registration form
├── TrackCard/                         # Career track card
├── ModuleCard/                        # Module list item
├── CompetitionCard/                   # Competition listing card
└── FilterBar/                         # Type/status filter pills

components/innercircle/
├── ApplicationForm/                   # Multi-step form (4 steps)
├── ApplicationStep/                   # Individual step wrapper
├── InterviewBooking/                  # Slot selection for shortlisted applicants
└── ApplicationStatus/                 # Status display for applicants

components/selfos/
├── WaitlistForm/                      # Name, Goal, Why form
├── FeaturePreview/                    # Feature showcase cards
└── PrivacyBadge/                      # "Local-first" "E2E Encrypted" badges

components/shared/
├── FilterBar/                         # Reusable filter pills
├── SearchInput/                       # Debounced search
├── Pagination/                        # Page navigation
└── ScrollReveal/                      # Intersection observer wrapper
```

---

## 6. Email Templates

| Trigger | Recipient | Subject | Content |
|---------|-----------|---------|---------|
| Application submitted | Admin | "New InnerCircle Application: {name}" | Full application details |
| Application submitted | Applicant | "We received your application" | Confirmation + 72h timeline |
| Shortlisted | Applicant | "You're shortlisted — book your interview" | Interview booking link |
| Accepted | Applicant | "Welcome to InnerCircle" | Discord invite link |
| Rejected | Applicant | "Update on your application" | Graceful message |
| Waitlist signup | Admin | "New SelfOS waitlist: {name} (#{position})" | Details |
| Waitlist signup (≤100) | Subscriber | "You're in the first 100!" | Beta access coming |
| Waitlist signup (>100) | Subscriber | "You're on the SelfOS waitlist" | Position + updates |
| Expert booking confirmed | Student | "Booking confirmed with {expert}" | Date, time, meeting link |
| Expert booking confirmed | Expert | "New booking from {student}" | Date, time, topic |
| Event registration | Registrant | "You're registered for {event}" | Event details |
| Contact form | Admin | "New contact: {subject}" | Message details |

---

## 7. Design System Tokens

```css
/* ═══ COLORS ═══ */
--ground:             #000000;        /* Pure black background */
--surface-1:          #0A0A0A;        /* Cards, panels */
--surface-2:          #111111;        /* Hover, elevated */
--surface-3:          #1A1A1A;        /* Active, pressed */
--border-1:           #161616;        /* Subtle borders */
--border-2:           #242424;        /* Standard borders */
--border-3:           #333333;        /* Prominent borders */
--ink-1:              #FFFFFF;        /* Primary text */
--ink-2:              #B3B3B3;        /* Secondary/body text */
--ink-3:              #808080;        /* Tertiary text */
--ink-4:              #4D4D4D;        /* Muted labels, metadata */

/* Pillar Accents */
--accent-launchpad:   #00D4AA;        /* Teal — growth, skill */
--accent-innercircle: #8B5CF6;        /* Violet — community, prestige */
--accent-selfos:      #F59E0B;        /* Amber — personal, warmth */
--accent-current:     var(--ink-1);   /* Overridden per pillar layout */

/* Status Colors */
--status-success:     #22C55E;
--status-warning:     #F59E0B;
--status-error:       #EF4444;
--status-info:        #3B82F6;

/* ═══ TYPOGRAPHY ═══ */
--font-display:       'Inter', system-ui, -apple-system, sans-serif;
--font-mono:          'DM Mono', 'Fira Code', monospace;
--font-serif:         'Cormorant Garamond', Georgia, serif;

--text-xs:            clamp(11px, 1vw,   12px);
--text-sm:            clamp(12px, 1.2vw, 14px);
--text-base:          clamp(14px, 1.5vw, 16px);
--text-lg:            clamp(16px, 1.8vw, 18px);
--text-xl:            clamp(18px, 2vw,   20px);
--text-2xl:           clamp(24px, 3vw,   30px);
--text-3xl:           clamp(30px, 4vw,   48px);
--text-4xl:           clamp(48px, 6vw,   72px);
--text-5xl:           clamp(64px, 8vw,   120px);

/* ═══ SPACING ═══ */
--sp-1:               4px;
--sp-2:               8px;
--sp-3:               12px;
--sp-4:               16px;
--sp-5:               20px;
--sp-6:               24px;
--sp-8:               32px;
--sp-10:              40px;
--sp-12:              48px;
--sp-16:              64px;
--sp-20:              80px;
--sp-24:              96px;
--section-pad:        clamp(96px, 15vw, 200px);

/* ═══ RADII ═══ */
--radius-sm:          4px;
--radius-md:          6px;
--radius-lg:          8px;
--radius-xl:          12px;
--radius-2xl:         16px;
--radius-pill:        99px;

/* ═══ MOTION ═══ */
--ease-standard:      cubic-bezier(0.16, 1, 0.3, 1);
--ease-out:           cubic-bezier(0, 0, 0.2, 1);
--ease-in:            cubic-bezier(0.4, 0, 1, 1);
--dur-instant:        100ms;
--dur-fast:           150ms;
--dur-short:          250ms;
--dur-medium:         400ms;
--dur-long:           800ms;
--dur-cinematic:      2000ms;

/* ═══ SHADOWS ═══ */
--shadow-sm:          0 1px 2px rgba(0,0,0,0.4);
--shadow-md:          0 4px 12px rgba(0,0,0,0.5);
--shadow-lg:          0 8px 32px rgba(0,0,0,0.6);
--shadow-glow:        0 0 20px rgba(var(--accent-current-rgb), 0.15);

/* ═══ LAYOUT ═══ */
--max-width:          1400px;
--nav-height:         64px;
--dock-height:        56px;
```

---

## 8. Execution Phases (Detailed)

### Phase 1: Foundation — Project Setup + Design System (Days 1-4)

```
Tasks:
├── Back up current repo to `legacy` branch
├── Init Next.js 15 project (App Router, TypeScript, ESLint)
├── Install dependencies:
│   ├── @supabase/supabase-js @supabase/ssr
│   ├── lucide-react
│   └── (no GSAP in initial — use CSS animations + requestAnimationFrame)
├── Set up globals.css with full design token system
├── Build all UI primitives:
│   ├── Button, Card, Input, Textarea, Select
│   ├── Modal, Tag, Badge, Toast/ToastProvider
│   ├── Avatar, StarRating, Counter, Countdown
│   ├── ProgressBar, Skeleton, Tabs, EmptyState
│   └── Each with .module.css
├── Build site components:
│   ├── BrandMark, SiteNav (desktop dock + mobile bar)
│   ├── SiteFooter, MobileDrawer
│   ├── LoadingScreen (session-aware boot sequence)
│   ├── GlobalSearch (Ctrl+K command palette)
│   ├── CursorGlow, Breadcrumb, SEOHead
│   └── ScrollReveal (IntersectionObserver hook)
├── Root layout: fonts, metadata, nav, footer
├── Set up Supabase project (cloud or local dev)
├── Write + run database migration SQL
├── Set up Supabase client libs (browser + server + admin)
├── Create .env.local with all keys
├── Configure next.config.ts (images, redirects)
├── Deploy skeleton to Vercel (CI/CD pipeline)
```

### Phase 2: Landing Page + Auth (Days 5-7)

```
Tasks:
├── Build Landing Page:
│   ├── Hero section (editorial typography, "Apply Now" CTA)
│   ├── Manifesto quote section
│   ├── Three Pillars interactive cards
│   ├── Stats row (animated counters — static numbers)
│   ├── Featured Experts carousel (from Supabase)
│   ├── Upcoming Events scroll (from Supabase)
│   ├── SelfOS teaser banner
│   ├── Final CTA → Apply to InnerCircle
│   └── All scroll-reveal animations
├── Build Auth system:
│   ├── Login page (email/password + Google OAuth)
│   ├── Signup page (student registration)
│   ├── Forgot password flow
│   ├── Auth callback handler
│   ├── Auth context provider (React Context)
│   ├── Route protection middleware
│   └── Profile auto-creation trigger (SQL)
```

### Phase 3: InnerCircle — Core CTA (Days 8-12)

```
Tasks:
├── InnerCircle landing page:
│   ├── Hero — "The Circle" editorial
│   ├── Philosophy / what it is
│   ├── Benefits section
│   ├── How it works (3-step visual)
│   ├── "Apply Now" primary CTA
│   └── Discord community mention
├── Application system:
│   ├── ApplicationForm (4-step with progress bar)
│   ├── Server Action: submit application
│   ├── Supabase Edge Function: email to admin
│   ├── Supabase Edge Function: confirmation to applicant
│   ├── Confirmation page / success state
│   └── Duplicate detection (email check)
├── Interview booking:
│   ├── InterviewBooking component
│   ├── Admin: create interview slots
│   ├── Applicant: select slot from link
│   └── Email notifications on booking
├── Admin: Applications page
│   ├── List all applications (filterable by status)
│   ├── Status update (pending → shortlisted → accepted/rejected)
│   ├── Admin notes field
│   └── Trigger status emails
```

### Phase 4: LaunchPad — Tracks, Experts, Events (Days 13-22)

```
Tasks:
├── LaunchPad hub page (overview of all sections)
├── Tracks:
│   ├── Tracks listing (grid, filterable by difficulty)
│   ├── Track detail (curriculum, modules, outcomes)
│   ├── Migrate 6 tracks from existing data
│   └── Link to related modules
├── Modules:
│   ├── Module catalog (searchable, filterable)
│   ├── Module detail page
│   └── Migrate 54+ modules from existing data
├── Expert Marketplace:
│   ├── ExpertCard component
│   ├── Experts directory page (grid with filters)
│   ├── Expert profile page:
│   │   ├── Bio, expertise, rate display
│   │   ├── Reviews list (from Supabase, approved only)
│   │   ├── ReviewForm (auth required)
│   │   └── BookingModal (scheduling + Cashfree payment)
│   ├── Booking flow:
│   │   ├── Expert availability system
│   │   ├── Time slot selection
│   │   ├── Cashfree payment link creation
│   │   ├── Cashfree webhook handler
│   │   └── Booking confirmation emails
│   └── Admin: expert CRUD
│       ├── Add new expert (form + photo upload)
│       ├── Edit expert
│       ├── Deactivate expert
│       └── Manage expert availability
├── Events:
│   ├── EventCard component
│   ├── Events listing (filterable by type, status)
│   ├── Event detail + registration form
│   ├── Registration → Supabase + email
│   ├── Migrate existing events
│   └── Admin: event CRUD
├── Competitions:
│   ├── CompetitionCard component
│   ├── Competitions listing
│   ├── Competition detail (rules, prizes, timeline)
│   └── Registration flow
```

### Phase 5: SelfOS + Student Dashboard (Days 23-27)

```
Tasks:
├── SelfOS landing page:
│   ├── Cinematic hero
│   ├── Feature preview cards
│   ├── Privacy-first messaging badges
│   ├── WaitlistForm (Name, Goal, Why)
│   ├── Server Action: waitlist submission
│   ├── Email: beta confirmation / waitlist position
│   └── Duplicate email handling
├── Student Dashboard:
│   ├── Dashboard home (overview)
│   ├── My Bookings (expert sessions)
│   ├── My Registrations (events)
│   ├── Profile edit
│   └── Application status (if applied to InnerCircle)
├── Admin extras:
│   ├── Waitlist management page
│   ├── User management page
│   └── Dashboard overview (stats)
```

### Phase 6: Content Pages + Migration + Polish (Days 28-35)

```
Tasks:
├── Marketing pages:
│   ├── About page (mission, philosophy, team)
│   ├── Contact page (form → Supabase + email)
│   ├── Pricing page
│   └── Legal pages (privacy, terms, cookies, disclaimer)
├── Resources:
│   ├── Articles listing + detail (migrated)
│   ├── Glossary page (migrated)
│   ├── Simulations page (migrated/rebuilt)
│   └── Certificate verification
├── Content migration:
│   ├── Write migration script (TS → SQL seed)
│   ├── Run migration for all content tables
│   └── Verify all content renders correctly
├── Polish:
│   ├── Mobile optimization (all pages at 375px, 768px)
│   ├── Loading states (skeletons for all data-fetching pages)
│   ├── Error states (empty states, 404, error boundaries)
│   ├── SEO: metadata, OG tags, structured data (all pages)
│   ├── Performance: image optimization, lazy loading, bundle analysis
│   ├── Accessibility: focus management, ARIA labels, keyboard nav
│   ├── Cross-browser testing
│   └── Lighthouse audit (target: 90+ performance, 95+ a11y, 95+ SEO)
```

---

## 9. Environment Variables

```bash
# .env.local

# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGc...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGc...     # Server-only, never exposed

# Cashfree
CASHFREE_APP_ID=xxxxx
CASHFREE_SECRET_KEY=xxxxx
CASHFREE_ENV=sandbox                      # 'sandbox' | 'production'
NEXT_PUBLIC_CASHFREE_ENV=sandbox

# Resend (Email)
RESEND_API_KEY=re_xxxxx
EMAIL_FROM=hello@progeta.in
ADMIN_EMAIL=admin@progeta.in             # Where application notifications go

# App
NEXT_PUBLIC_SITE_URL=https://progeta.in
NEXT_PUBLIC_DISCORD_INVITE=https://discord.gg/progeta
```

---

## 10. Verification Checklist

### Build & Type Safety
- [ ] `npx tsc --noEmit` passes with zero errors
- [ ] `npm run build` completes successfully
- [ ] `npm run lint` passes

### Core Flows (Manual)
- [ ] Student signup → login → profile creation works
- [ ] InnerCircle application form submits → data in Supabase → email received
- [ ] Admin can review application → change status → email sent
- [ ] Interview slot creation + booking works
- [ ] Expert profile renders with reviews
- [ ] Expert booking → Cashfree payment → confirmation email
- [ ] SelfOS waitlist signup → position assigned → email sent
- [ ] Event registration works → confirmation email
- [ ] Contact form submits → email received
- [ ] Certificate verification works

### Navigation & UX
- [ ] All pillar pages apply correct accent color
- [ ] Loading screen plays once per session only
- [ ] Ctrl+K search indexes all pages
- [ ] Mobile nav (bottom bar + drawer) works on all pages
- [ ] All CTAs route to correct destinations
- [ ] Breadcrumbs display correctly on deep pages

### Performance
- [ ] Lighthouse Performance ≥ 90
- [ ] Lighthouse Accessibility ≥ 95
- [ ] Lighthouse SEO ≥ 95
- [ ] LCP < 2.5s
- [ ] CLS < 0.1

### Cross-Browser
- [ ] Chrome, Firefox, Safari, Edge (desktop)
- [ ] iOS Safari, Android Chrome (mobile)
- [ ] Responsive: 375px, 768px, 1024px, 1440px

---

*This plan.md is the complete execution blueprint. Every route, table, component, and flow is specified. Ready to build.*
