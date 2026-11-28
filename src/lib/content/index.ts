/**
 * PROGETA TECHNOLOGIES — Content System v2.0
 * ============================================
 * Single entry point for all site content.
 * 
 * To add a new subject:
 *   1. Create src/lib/content/subjects/<id>.json
 *   2. Add entry to src/lib/content/subjects/index.json
 *   3. Done — the site auto-renders it.
 * 
 * To edit events, community data, or site config:
 *   - events.json, community.json, site.json
 */

// ─── JSON Imports ────────────────────────────────────
import subjectsIndex from './subjects/index.json';
import cybersecurityData from './subjects/cybersecurity.json';
import financeData from './subjects/finance.json';
import dsaData from './subjects/dsa.json';
import psychologyData from './subjects/psychology.json';
import businessData from './subjects/business.json';
import eventsData from './events.json';
import communityData from './community.json';
import siteData from './site.json';

// ─── Types ───────────────────────────────────────────

export interface SubjectSummary {
  id: string;
  name: string;
  slug: string;
  tagline: string;
  description: string;
  icon: string;
  status: 'active' | 'coming-soon';
  accentColor: string;
  trackCount: number;
  order: number;
}

export interface TrackCompetency {
  title: string;
  body: string;
}

export interface Track {
  id: string;
  num: string;
  name: string;
  credential: string;
  tagline: string;
  description: string;
  level: 'entry' | 'mid' | 'specialised';
  status: 'enrolling' | 'coming-soon';
  tags: string[];
  moduleCount: { tech: number; professional: number };
  competencies: TrackCompetency[];
  prerequisites: string[];
  whoFor: string[];
}

export interface Subject extends SubjectSummary {
  tracks: Track[];
}

export interface Event {
  id: string;
  date: string;
  name: string;
  type: 'workshop' | 'campus-drive' | 'chapter-event' | 'mixer' | 'online';
  typeLabel: string;
  subjectId: string | null;
  location: string;
  status: 'open' | 'confirmed' | 'soon' | 'invite-only' | 'announcing';
  statusLabel: string;
  description?: string;
  action: string;
  actionLink: string;
}

export interface Chapter {
  id: string;
  institution: string;
  location: string;
  memberCount: number;
  status: 'active' | 'forming' | 'invite-only';
  statusLabel: string;
}

export interface CommunityData {
  metrics: {
    totalMembers: number;
    activeChapters: number;
    upcomingEvents: number;
    countries: number;
  };
  chapters: Chapter[];
}

export interface Stat {
  value: string;
  label: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
}

export interface Belief {
  num: string;
  statement: string;
  support: string;
}

export interface SiteData {
  name: string;
  tagline: string;
  mission: string;
  domain: string;
  email: string;
  founded: number;
  stats: Stat[];
  testimonials: Testimonial[];
  beliefs: Belief[];
  seo: {
    defaultTitle: string;
    defaultDescription: string;
    twitterHandle: string;
    ogImage: string;
  };
}

// ─── Subject Data Map ─────────────────────────────────
// Map of subject slug → full subject JSON. Add new subjects here.
const SUBJECT_DATA_MAP: Record<string, Subject> = {
  cybersecurity: cybersecurityData as unknown as Subject,
  finance: financeData as unknown as Subject,
  dsa: dsaData as unknown as Subject,
  psychology: psychologyData as unknown as Subject,
  business: businessData as unknown as Subject,
};

// ─── Exports ──────────────────────────────────────────

/** All subjects in order (for grids and listings) */
export const allSubjects: SubjectSummary[] = (subjectsIndex.subjects as SubjectSummary[])
  .sort((a, b) => a.order - b.order);

/** Active subjects only */
export const activeSubjects: SubjectSummary[] = allSubjects.filter(
  (s) => s.status === 'active'
);

/** Coming-soon subjects */
export const upcomingSubjects: SubjectSummary[] = allSubjects.filter(
  (s) => s.status === 'coming-soon'
);

/** Get full subject data (with tracks) by slug */
export function getSubject(slug: string): Subject | null {
  return SUBJECT_DATA_MAP[slug] ?? null;
}

/** Get a specific track within a subject */
export function getTrack(subjectSlug: string, trackId: string): Track | null {
  const subject = getSubject(subjectSlug);
  return subject?.tracks.find((t) => t.id === trackId) ?? null;
}

/** All events */
export const allEvents: Event[] = eventsData.events as Event[];

/** Upcoming events (not already ended) */
export const upcomingEvents: Event[] = allEvents;

/** Events by subject */
export function getEventsBySubject(subjectId: string): Event[] {
  return allEvents.filter((e) => e.subjectId === subjectId);
}

/** Community data */
export const community: CommunityData = communityData as CommunityData;

/** Site-wide config */
export const site: SiteData = siteData as SiteData;
