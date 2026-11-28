<script lang="ts">
  import SEO from "$lib/components/seo/SEO.svelte";
  import Icon from "$lib/components/ui/Icon.svelte";
  import CountUp from "$lib/components/animations/CountUp.svelte";
  import PillarCard from "$lib/components/community/PillarCard.svelte";
  import EventCard from "$lib/components/community/EventCard.svelte";
  import { chapters, communityMetrics } from "$lib/content/community-data";
  import { launchpadEvents } from "$lib/content/events-data";

  let activeChapterId = $state(chapters[0].id);
  let activeChapter = $derived(chapters.find((c) => c.id === activeChapterId) ?? chapters[0]);
</script>

<SEO
  title="Community & Chapters — Progeta Technologies"
  description="The Spatial Collective: InnerCircle vetted guild, autonomous campus chapters, and live technical briefings across India."
  canonical="https://www.progeta.in/community"
/>

<div class="community-page">
  <!-- ─── HERO ─────────────────────────────────────────── -->
  <section class="comm-hero" data-theme="light">
    <div class="comm-container">
      <span class="eyebrow mono">PROGETA COMMUNITY</span>
      <h1 class="comm-title">
        Built by people who<br />
        <span class="accent">show up and build.</span>
      </h1>
      <p class="comm-lead">
        From autonomous university chapters to vetted peer fellowships and live operational sessions, our community exists to replace passive networking with real execution.
      </p>

      <div class="metrics-strip">
        <div class="metric-cell">
          <span class="metric-val"><CountUp target={communityMetrics.totalMembers} duration={1.4} suffix="+" /></span>
          <span class="metric-label mono">ACTIVE PRACTITIONERS</span>
        </div>
        <div class="metric-cell">
          <span class="metric-val"><CountUp target={communityMetrics.activeChapters} duration={1.2} /></span>
          <span class="metric-label mono">CAMPUS CHAPTERS</span>
        </div>
        <div class="metric-cell">
          <span class="metric-val"><CountUp target={communityMetrics.upcomingEvents} duration={1.2} /></span>
          <span class="metric-label mono">ANNUAL BRIEFINGS</span>
        </div>
        <div class="metric-cell">
          <span class="metric-val"><CountUp target={communityMetrics.countries} duration={1.0} /></span>
          <span class="metric-label mono">REGIONAL NODES</span>
        </div>
      </div>
    </div>
  </section>

  <!-- ─── THREE PILLARS ────────────────────────────────── -->
  <section class="pillars-band" data-theme="light">
    <div class="comm-container">
      <div class="band-header">
        <span class="eyebrow mono">STRUCTURE</span>
        <h2>Three ways to participate.</h2>
      </div>
      <div class="pillars-grid">
        <PillarCard
          icon="shield"
          meta="STAGE 01 · GUILD"
          title="InnerCircle"
          description="A small, vetted collective of founders and researchers held to continuous output and honest peer review."
          actionText="Explore InnerCircle"
          actionHref="/innercircle"
        />
        <PillarCard
          icon="school"
          meta="STAGE 02 · CAMPUSES"
          title="Student Chapters"
          description="Autonomous university chapters powered by Progeta labs, live-fire challenges, and AI cybersecurity intensives."
          actionText="Start a Chapter"
          actionHref="/contact?subject=campus"
        />
        <PillarCard
          icon="calendar_today"
          meta="STAGE 03 · LIVE"
          title="Briefings & Labs"
          description="Half-day to full-day operational workshops, campus drives, and quarterly chapter summits."
          actionText="View Calendar"
          actionHref="/events"
        />
      </div>
    </div>
  </section>

  <!-- ─── CHAPTER NODE LEDGER (DARK) ───────────────────── -->
  <section class="chapters-band" data-theme="dark">
    <div class="comm-container">
      <div class="band-header">
        <span class="eyebrow mono">CAMPUS NETWORK</span>
        <h2>Active Chapter Ledger</h2>
      </div>

      <div class="chapters-split">
        <div class="chapter-rows" role="tablist" aria-label="Campus chapters">
          {#each chapters as ch}
            <button
              type="button"
              role="tab"
              aria-selected={activeChapter.id === ch.id}
              class="chapter-row"
              class:active={activeChapter.id === ch.id}
              onclick={() => (activeChapterId = ch.id)}
            >
              <span class="ch-inst">{ch.institution}</span>
              <span class="ch-status mono">{ch.statusLabel}</span>
            </button>
          {/each}
        </div>

        <div class="chapter-detail-card">
          <div class="detail-top mono">
            <span>{activeChapter.statusLabel}</span>
            <span class="loc-inline">
              <Icon name="location_on" size={14} grade={-25} />
              <span>{activeChapter.location}</span>
            </span>
          </div>
          <h3>{activeChapter.institution}</h3>
          <p class="member-stat mono">
            {activeChapter.memberCount > 0 ? `${activeChapter.memberCount} Active Chapter Members` : "Founding Cohort Forming"}
          </p>
          <a href="/contact?subject=campus" class="btn-chapter-cta">
            <span>Connect with Chapter Ops</span>
            <Icon name="arrow_forward" size={16} />
          </a>
        </div>
      </div>
    </div>
  </section>

  <!-- ─── UPCOMING EVENTS ──────────────────────────────── -->
  <section class="events-band" data-theme="light">
    <div class="comm-container">
      <div class="band-header-row">
        <div>
          <span class="eyebrow mono">CALENDAR</span>
          <h2>Upcoming Operations</h2>
        </div>
        <a href="/events" class="view-all-link mono">
          <span>Full Calendar</span>
          <Icon name="arrow_forward" size={15} />
        </a>
      </div>

      <div class="events-grid">
        {#each launchpadEvents.slice(0, 3) as evt}
          <EventCard event={evt} />
        {/each}
      </div>
    </div>
  </section>
</div>

<style>
  .community-page {
    width: 100%;
    overflow-x: clip;
  }

  .comm-container {
    max-width: 1160px;
    margin: 0 auto;
    padding: 0 1.5rem;
  }

  .comm-hero {
    background: var(--ground, #ffffff);
    padding: clamp(7rem, 12vw, 9.5rem) 0 4.5rem;
    border-bottom: 1px solid var(--border-hairline, rgba(0, 0, 0, 0.08));
  }

  .comm-title {
    font-size: clamp(2.4rem, 5.5vw, 4.4rem);
    line-height: 1.08;
    letter-spacing: -0.035em;
    margin: 1rem 0 1.5rem;
  }

  .comm-title .accent {
    color: var(--ink-4, #64748b);
  }

  .comm-lead {
    font-size: 1.12rem;
    line-height: 1.65;
    color: var(--ink-3);
    max-width: 640px;
    margin-bottom: 3rem;
  }

  .metrics-strip {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
    gap: 1.5rem;
    padding-top: 2rem;
    border-top: 1px solid var(--border-hairline);
  }

  .metric-val {
    display: block;
    font-size: 2.25rem;
    font-weight: 700;
    color: var(--ink-1);
    line-height: 1.1;
    margin-bottom: 0.35rem;
  }

  .metric-label {
    font-size: 11px;
    color: var(--ink-4);
  }

  .pillars-band {
    background: var(--surface-1, #f8fafc);
    padding: clamp(4rem, 7vw, 6rem) 0;
  }

  .band-header {
    margin-bottom: 2.5rem;
  }

  .band-header h2,
  .band-header-row h2 {
    font-size: clamp(1.75rem, 3vw, 2.5rem);
    margin: 0.5rem 0 0;
  }

  .pillars-grid,
  .events-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr));
    gap: 1.5rem;
  }

  .chapters-band {
    background: #09090b;
    color: #ffffff;
    padding: clamp(4.5rem, 8vw, 6.5rem) 0;
  }

  .chapters-band h2 {
    color: #ffffff;
  }

  .chapters-split {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 3rem;
    align-items: start;
  }

  .chapter-rows {
    display: flex;
    flex-direction: column;
    border-top: 1px solid rgba(255, 255, 255, 0.12);
  }

  .chapter-row {
    min-height: 52px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0.9rem 0.5rem;
    background: transparent;
    border: none;
    border-bottom: 1px solid rgba(255, 255, 255, 0.12);
    color: #94a3b8;
    cursor: pointer;
    text-align: left;
    transition: color 0.18s ease, transform 0.18s ease;
  }

  .chapter-row:hover,
  .chapter-row.active {
    color: #ffffff;
    transform: translateX(6px);
  }

  .ch-inst {
    font-family: var(--font-display);
    font-size: 1.15rem;
    font-weight: 500;
  }

  .ch-status {
    font-size: 11px;
  }

  .chapter-detail-card {
    background: rgba(255, 255, 255, 0.04);
    border: 1px solid rgba(255, 255, 255, 0.12);
    border-radius: 16px;
    padding: 2rem;
  }

  .detail-top {
    display: flex;
    justify-content: space-between;
    font-size: 11px;
    color: #94a3b8;
    margin-bottom: 1rem;
    flex-wrap: wrap;
    gap: 0.5rem;
  }

  .loc-inline {
    display: inline-flex;
    align-items: center;
    gap: 0.3rem;
  }

  .chapter-detail-card h3 {
    color: #ffffff;
    font-size: 1.65rem;
    margin: 0 0 0.75rem;
  }

  .member-stat {
    font-size: 12px;
    color: #cbd5e1;
    margin-bottom: 1.75rem;
  }

  .btn-chapter-cta {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.75rem 1.35rem;
    border-radius: 9999px;
    background: #ffffff;
    color: #09090b;
    font-size: 13.5px;
    font-weight: 600;
    text-decoration: none;
  }

  .events-band {
    background: var(--ground, #ffffff);
    padding: clamp(4rem, 7vw, 6rem) 0;
  }

  .band-header-row {
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    margin-bottom: 2.5rem;
    gap: 1rem;
    flex-wrap: wrap;
  }

  .view-all-link {
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
    font-size: 12px;
    color: var(--ink-1);
    text-decoration: none;
  }

  @media (max-width: 820px) {
    .chapters-split {
      grid-template-columns: 1fr;
      gap: 2rem;
    }
  }
</style>
