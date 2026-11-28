<script lang="ts">
  import SEO from "$lib/components/seo/SEO.svelte";
  import Icon from "$lib/components/ui/Icon.svelte";
  import {
    launchpadEvents,
    operationalMilestones,
    LINKEDIN_COMPANY_URL,
  } from "$lib/content/events-data";

  let selectedFilter = $state("all");

  const filterTabs = [
    { id: "all", label: "All Events" },
    { id: "workshop", label: "Workshops" },
    { id: "campus-drive", label: "Campus Drives" },
    { id: "mixer", label: "Founders Mixers" }
  ];

  let filteredEvents = $derived(
    selectedFilter === "all"
      ? launchpadEvents
      : launchpadEvents.filter((e) => e.type === selectedFilter)
  );
</script>

<SEO 
  title="Events & Operational Drives — Progeta Technologies"
  description="Technical workshops, campus drives, and practitioner mixers. Knowledge transfer under live conditions."
/>

<div class="events-page" data-theme="light">
  <!-- ─── HERO ─── -->
  <section class="events-hero">
    <div class="content-container events-hero-grid">
      <div>
        <span class="meta-tag">CALENDAR · LIVE BRIEFINGS</span>

        <h1 class="hero-title">Events &amp; Operational Drives.</h1>

        <p class="hero-lead">
          Engage with the collective. Real-time knowledge transfer, campus drives,
          corporate DPDP sessions, and high-trust working sessions.
        </p>

        <div class="filter-bar">
          {#each filterTabs as tab}
            <button
              type="button"
              class="filter-btn {selectedFilter === tab.id ? 'active' : ''}"
              onclick={() => (selectedFilter = tab.id)}
            >
              {tab.label}
            </button>
          {/each}
        </div>
      </div>

      <figure class="events-media-frame">
        <img
          src="/images/editorial/progeta-events.jpg"
          alt="Progeta Technologies technical roundtable and architecture briefing"
          width="1200"
          height="800"
          loading="eager"
        />
        <figcaption class="mono">ROUNDTABLE · LIVE SYSTEMS &amp; CAMPUS BRIEFINGS</figcaption>
      </figure>
    </div>
  </section>

  <!-- ─── EVENTS LIST ─── -->
  <section class="events-content">
    <div class="content-container">
      {#if filteredEvents.length === 0}
        <div class="empty-state">
          <p>No scheduled events match the selected category.</p>
        </div>
      {:else}
        <div class="events-list">
          {#each filteredEvents as evt}
            <div class="event-row">
              <div class="date-col">
                <span class="event-date">{evt.date}</span>
                <span class="event-type-label">{evt.typeLabel}</span>
              </div>

              <div class="details-col">
                <h2 class="event-name">{evt.name}</h2>
                {#if evt.description}
                  <p class="event-desc">{evt.description}</p>
                {/if}
                <div class="meta-row">
                  <span class="location-tag">
                    <Icon name="location_on" size={14} />
                    <span>{evt.location}</span>
                  </span>
                  <span class="status-tag {evt.status}">
                    {evt.statusLabel}
                  </span>
                </div>
              </div>

              <div class="action-col">
                <a href={evt.actionLink} class="btn-register">
                  <span>{evt.action}</span>
                  <Icon name="arrow_forward" size={16} />
                </a>
              </div>
            </div>
          {/each}
        </div>
      {/if}
    </div>
  </section>

  <!-- ─── TRACK RECORD & LINKEDIN DISPATCHES (DARK BAND) ─── -->
  <section class="track-record-section" data-theme="dark">
    <div class="content-container">
      <div class="track-record-head">
        <div>
          <span class="meta-tag-dark mono">WHAT WE HAVE DONE SO FAR · TRACK RECORD</span>
          <h2 class="track-record-title">Verified milestones across campuses &amp; teams.</h2>
        </div>
        <a
          href={LINKEDIN_COMPANY_URL}
          target="_blank"
          rel="noopener noreferrer"
          class="linkedin-pill-btn"
        >
          <span>Follow Dispatches on LinkedIn</span>
          <Icon name="arrow_outward" size={16} />
        </a>
      </div>

      <div class="milestones-grid">
        {#each operationalMilestones as m}
          <article class="milestone-card">
            <div class="milestone-top mono">
              <span>{m.period}</span>
              <span>{m.category}</span>
            </div>
            <h3>{m.title}</h3>
            <p>{m.detail}</p>
            <a href={m.href} class="milestone-link">
              <span>{m.ctaLabel}</span>
              <Icon name="arrow_forward" size={15} />
            </a>
          </article>
        {/each}
      </div>
    </div>
  </section>

  <!-- ─── CAMPUS INVITATION ─── -->
  <section class="campus-invite-section">
    <div class="content-container invite-box">
      <div class="invite-inner">
        <div>
          <span class="meta-tag">HOST ON YOUR CAMPUS</span>
          <h3 class="invite-title">Want to host a live simulation drive at your institution?</h3>
          <p class="invite-desc">
            We partner with college departments and student chapters to deliver full-day technical sessions,
            hands-on labs, and placement-ready cybersecurity workshops.
          </p>
        </div>
        <a href="/contact?subject=Campus%20Event%20Hosting" class="btn-primary">
          <span>Schedule Campus Drive</span>
          <Icon name="arrow_forward" size={16} />
        </a>
      </div>
    </div>
  </section>
</div>

<style>
  .events-page {
    background-color: var(--ground, #ffffff);
    color: var(--ink-1, #09090b);
    font-family: var(--font-sans, system-ui, -apple-system, sans-serif);
    min-height: 100vh;
  }

  .content-container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 2rem;
  }

  /* ─── TAGS & LABELS ─── */
  .header-tag {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.35rem 0.85rem;
    background: #f1f5f9;
    border: 1px solid rgba(0, 0, 0, 0.08);
    border-radius: 9999px;
    margin-bottom: 1.75rem;
  }

  .tag-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: #09090b;
  }

  .tag-label {
    font-size: 0.75rem;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: #475569;
  }

  .meta-tag {
    display: inline-block;
    font-size: 0.75rem;
    font-weight: 700;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: #64748b;
    margin-bottom: 0.75rem;
  }

  /* ─── HERO ─── */
  .events-hero {
    padding: clamp(4rem, 8vw, 7rem) 0 3.5rem;
    border-bottom: 1px solid rgba(0, 0, 0, 0.07);
    background: #ffffff;
  }

  .hero-title {
    font-size: clamp(2.5rem, 5vw, 4.25rem);
    font-weight: 700;
    letter-spacing: -0.035em;
    line-height: 1.1;
    color: #09090b;
    margin: 0 0 1.25rem;
  }

  .hero-lead {
    font-size: clamp(1.15rem, 2vw, 1.35rem);
    line-height: 1.6;
    color: #475569;
    max-width: 820px;
    margin: 0 0 2.5rem;
  }

  .filter-bar {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
  }

  .filter-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-height: 44px;
    background: #f8fafc;
    border: 1px solid rgba(0, 0, 0, 0.08);
    color: #64748b;
    font-size: 0.85rem;
    font-weight: 600;
    padding: 0.5rem 1rem;
    border-radius: 6px;
    cursor: pointer;
    transition: all 0.2s ease;
  }

  .filter-btn:hover {
    background: #f1f5f9;
    color: #09090b;
  }

  .filter-btn.active {
    background: #09090b;
    border-color: #09090b;
    color: #ffffff;
  }

  /* ─── EVENTS LIST ─── */
  .events-content {
    padding: clamp(4rem, 7vw, 6rem) 0;
    background: #fbfcfd;
    border-bottom: 1px solid rgba(0, 0, 0, 0.07);
  }

  .events-list {
    display: flex;
    flex-direction: column;
    gap: 1.25rem;
  }

  .event-row {
    background: #ffffff;
    border: 1px solid rgba(0, 0, 0, 0.08);
    border-radius: 8px;
    padding: 2rem 2.5rem;
    display: grid;
    grid-template-columns: 140px 1fr auto;
    gap: 2rem;
    align-items: center;
    transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
  }

  .event-row:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 20px rgba(0, 0, 0, 0.03);
    border-color: rgba(0, 0, 0, 0.18);
  }

  .date-col {
    display: flex;
    flex-direction: column;
    gap: 0.35rem;
  }

  .event-date {
    font-size: 1.35rem;
    font-weight: 800;
    color: #09090b;
    letter-spacing: -0.02em;
    font-feature-settings: "tnum" 1;
  }

  .event-type-label {
    font-size: 0.7rem;
    font-weight: 700;
    letter-spacing: 0.08em;
    color: #64748b;
    text-transform: uppercase;
  }

  .details-col {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }

  .event-name {
    font-size: 1.25rem;
    font-weight: 700;
    color: #09090b;
    margin: 0;
    letter-spacing: -0.015em;
  }

  .event-desc {
    font-size: 0.95rem;
    line-height: 1.55;
    color: #64748b;
    margin: 0;
  }

  .meta-row {
    display: flex;
    align-items: center;
    gap: 1.25rem;
    margin-top: 0.25rem;
  }

  .location-tag {
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
    font-size: 0.8rem;
    color: #64748b;
  }

  .status-tag {
    font-size: 0.75rem;
    font-weight: 600;
    color: #16a34a;
  }

  .status-tag.confirmed {
    color: #2563eb;
  }

  .status-tag.soon {
    color: #d97706;
  }

  .btn-register {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
    gap: 0.5rem;
    background: #09090b;
    color: #ffffff;
    font-weight: 600;
    font-size: 0.85rem;
    padding: 0.65rem 1.25rem;
    border-radius: 6px;
    text-decoration: none;
    transition: background 0.2s ease;
    white-space: nowrap;
  }

  .btn-register:hover {
    background: #27272a;
  }

  /* ─── INVITE ─── */
  .campus-invite-section {
    padding: clamp(4rem, 7vw, 6rem) 0;
    background: #ffffff;
  }

  .invite-box {
    background: #f8fafc;
    border: 1px solid rgba(0, 0, 0, 0.08);
    border-radius: 10px;
    padding: 3rem;
  }

  .invite-inner {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 2.5rem;
    flex-wrap: wrap;
  }

  .invite-title {
    font-size: 1.5rem;
    font-weight: 700;
    color: #09090b;
    margin: 0 0 0.5rem;
    letter-spacing: -0.02em;
  }

  .invite-desc {
    font-size: 1rem;
    line-height: 1.6;
    color: #64748b;
    max-width: 650px;
    margin: 0;
  }

  .btn-primary {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    background: #09090b;
    color: #ffffff;
    font-weight: 600;
    font-size: 0.95rem;
    padding: 0.85rem 1.75rem;
    border-radius: 6px;
    text-decoration: none;
    transition: background 0.2s ease;
    white-space: nowrap;
  }

  .btn-primary:hover {
    background: #27272a;
  }

  .empty-state {
    text-align: center;
    padding: 4rem 1rem;
    color: #64748b;
    font-size: 1.1rem;
  }

  /* ─── RESPONSIVE ─── */
  @media (max-width: 860px) {
    .event-row {
      grid-template-columns: 1fr;
      gap: 1.25rem;
    }

    .action-col {
      justify-self: start;
    }
  }

  @media (max-width: 600px) {
    .content-container {
      padding: 0 1.25rem;
    }

    .invite-box {
      padding: 2rem 1.5rem;
    }
  }

  .events-hero-grid {
    display: grid;
    grid-template-columns: 1.1fr 0.9fr;
    gap: 3rem;
    align-items: center;
  }

  .events-media-frame {
    margin: 0;
    border: 1px solid #e4e4e7;
    border-radius: 14px;
    overflow: hidden;
    background: #f8fafc;
  }

  .events-media-frame img {
    display: block;
    width: 100%;
    aspect-ratio: 4 / 3;
    object-fit: cover;
  }

  .events-media-frame figcaption {
    padding: 0.75rem 1rem;
    font-size: 0.75rem;
    letter-spacing: 0.1em;
    color: #52525b;
    border-top: 1px solid #e4e4e7;
  }

  .track-record-section {
    background: #09090b;
    color: #ffffff;
    padding: 5.5rem 0;
    border-top: 1px solid #27272a;
    border-bottom: 1px solid #27272a;
  }

  .track-record-head {
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    gap: 1.5rem;
    flex-wrap: wrap;
    margin-bottom: 2.5rem;
  }

  .meta-tag-dark {
    display: inline-block;
    font-size: 0.75rem;
    letter-spacing: 0.12em;
    color: #a1a1aa;
    margin-bottom: 0.75rem;
  }

  .track-record-title {
    font-family: var(--font-display, "Outfit", sans-serif);
    font-size: clamp(1.75rem, 3vw, 2.5rem);
    font-weight: 700;
    margin: 0;
    color: #ffffff;
  }

  .linkedin-pill-btn {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    min-height: 44px;
    padding: 0.65rem 1.25rem;
    border-radius: 9999px;
    background: #ffffff;
    color: #09090b;
    font-size: 0.875rem;
    font-weight: 600;
    text-decoration: none;
  }

  .milestones-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1.5rem;
  }

  .milestone-card {
    background: #111114;
    border: 1px solid #27272a;
    border-radius: 14px;
    padding: 1.75rem;
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
  }

  .milestone-top {
    display: flex;
    justify-content: space-between;
    font-size: 0.75rem;
    letter-spacing: 0.08em;
    color: #a1a1aa;
  }

  .milestone-card h3 {
    margin: 0;
    font-family: var(--font-display, "Outfit", sans-serif);
    font-size: 1.2rem;
    color: #ffffff;
  }

  .milestone-card p {
    margin: 0;
    color: #d4d4d8;
    font-size: 0.94rem;
    line-height: 1.6;
  }

  .milestone-link {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
    gap: 0.4rem;
    margin-top: auto;
    padding-top: 0.5rem;
    color: #ffffff;
    font-size: 0.85rem;
    font-weight: 600;
    text-decoration: none;
  }

  @media (max-width: 900px) {
    .events-hero-grid,
    .milestones-grid {
      grid-template-columns: 1fr;
    }
  }
</style>
