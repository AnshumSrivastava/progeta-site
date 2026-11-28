<script lang="ts">
  import SEO from "$lib/components/seo/SEO.svelte";
  import ScrollReveal from "$lib/components/animations/ScrollReveal.svelte";
  import Icon from "$lib/components/ui/Icon.svelte";
  import type { PageData } from "./$types";

  let { data }: { data: PageData } = $props();
  let subject = $derived(data.subject);

  const iconMap: Record<string, string> = {
    Shield: "shield",
    TrendingUp: "trending_up",
    GitBranch: "account_tree",
    Brain: "psychology",
    Briefcase: "work",
    BookOpen: "menu_book",
  };

  const levelLabels: Record<string, { label: string; color: string }> = {
    entry: { label: "Entry Level", color: "var(--accent-innercircle)" },
    mid: { label: "Mid Level", color: "var(--accent-launchpad)" },
    specialised: { label: "Advanced", color: "var(--accent-selfos)" },
  };

  let subjectIconName = $derived(iconMap[subject.icon] ?? "menu_book");
</script>

<SEO
  title={`${subject.name} Tracks — LaunchPad · Progeta Technologies`}
  description={subject.description}
/>

<!-- ─── HEADER ───────────────────────────────────────── -->
<section class="subject-header">
  <div class="container">
    <a href="/launchpad" class="back-link mono">
      <Icon name="arrow_back" size={14} />
      <span>LaunchPad</span>
    </a>
    <div class="subject-hero">
      <div class="subject-icon-lg" style="--accent: {subject.accentColor}">
        <Icon name={subjectIconName} size={28} />
      </div>
      <div>
        <span class="eyebrow" style="color: {subject.accentColor}"
          >LaunchPad Subject</span
        >
        <h1 class="subject-title">{subject.name}</h1>
        <p class="lead subject-tagline">{subject.tagline}</p>
      </div>
    </div>
    <p class="subject-desc">{subject.description}</p>

    <div class="subject-meta">
      <span class="mono meta-chip">{subject.trackCount} tracks</span>
      <span class="status-chip status-active mono">Live</span>
    </div>
  </div>
</section>

<!-- ─── TRACKS ───────────────────────────────────────── -->
<section class="tracks-section">
  <div class="container">
    <ScrollReveal>
      <h2 class="tracks-heading">Choose your track.</h2>
      <p class="tracks-sub">
        Each track is a complete learning path with technical modules,
        professional development, and a Progeta certification.
      </p>
    </ScrollReveal>

    <div class="tracks-list">
      {#each subject.tracks as track, i}
        <ScrollReveal delay={i * 70}>
          <div
            class="track-card"
            style="--track-level-color: {levelLabels[track.level]?.color}"
          >
            <div class="track-header">
              <div class="track-meta">
                <span class="mono track-num">{track.num}</span>
                <span
                  class="mono level-badge"
                  style="color: {levelLabels[track.level]?.color}"
                >
                  {levelLabels[track.level]?.label}
                </span>
              </div>
              <span
                class="mono enrolling-badge"
                class:enrolling={track.status === "enrolling"}
              >
                {track.status === "enrolling" ? "Enrolling" : "Coming Soon"}
              </span>
            </div>

            <h3 class="track-name">{track.name}</h3>
            <p class="track-tagline">{track.tagline}</p>
            <p class="track-desc">{track.description}</p>

            <div class="track-tags">
              {#each track.tags as tag}
                <span class="tag mono">{tag}</span>
              {/each}
            </div>

            <details class="track-details">
              <summary class="track-details-toggle mono">
                <span>Competencies ({track.competencies.length})</span>
                <Icon name="arrow_forward" size={14} />
              </summary>
              <div class="competencies-grid">
                {#each track.competencies as comp}
                  <div class="comp-item">
                    <h5 class="comp-title">{comp.title}</h5>
                    <p class="comp-body">{comp.body}</p>
                  </div>
                {/each}
              </div>
            </details>

            <div class="track-footer">
              <div class="track-info">
                <span class="mono info-item"
                  >{track.moduleCount.tech} tech modules</span
                >
                <span class="mono info-item"
                  >{track.moduleCount.professional} professional modules</span
                >
              </div>
              {#if track.status === "enrolling"}
                <a href="/contact?subject=tracks" class="track-cta">
                  <span>Enroll</span>
                  <Icon name="arrow_forward" size={14} />
                </a>
              {/if}
            </div>
          </div>
        </ScrollReveal>
      {/each}
    </div>
  </div>
</section>

<!-- ─── WHO IS THIS FOR ───────────────────────────────── -->
<section class="prereqs-section">
  <div class="container">
    <div class="prereqs-grid">
      <ScrollReveal>
        <div class="prereqs-block">
          <h3 class="prereqs-heading">Who this is for.</h3>
          <ul class="prereqs-list">
            {#each subject.tracks[0]?.whoFor ?? [] as item}
              <li class="prereq-item">{item}</li>
            {/each}
          </ul>
        </div>
      </ScrollReveal>
      <ScrollReveal delay={120}>
        <div class="prereqs-block">
          <h3 class="prereqs-heading">What we expect.</h3>
          <ul class="prereqs-list">
            {#each subject.tracks[0]?.prerequisites ?? [] as item}
              <li class="prereq-item">{item}</li>
            {/each}
          </ul>
        </div>
      </ScrollReveal>
    </div>
  </div>
</section>

<!-- ─── CTA ──────────────────────────────────────────── -->
<section class="subject-cta-section">
  <div class="container">
    <ScrollReveal>
      <div class="subject-cta-inner">
        <div>
          <h2 class="cta-h">Ready to start?</h2>
          <p>Reach out and we'll help you find the right track.</p>
        </div>
        <div class="cta-actions">
          <a href="/contact?subject=tracks" class="btn-primary">
            <span>Get in touch</span>
            <Icon name="arrow_forward" size={14} />
          </a>
          <a href="/contact" class="btn-outline">Contact us</a>
        </div>
      </div>
    </ScrollReveal>
  </div>
</section>

<style>
  /* ── HEADER ─────────────────────────────────────────── */
  .subject-header {
    padding-top: clamp(80px, 12vh, 140px);
    padding-bottom: clamp(60px, 8vh, 100px);
    border-bottom: 1px solid var(--border-1);
  }

  .back-link {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-size: 11px;
    color: var(--ink-4);
    text-decoration: none;
    margin-bottom: var(--sp-7);
    transition: color var(--dur-short) ease;
  }

  .back-link:hover {
    color: var(--ink-1);
  }

  .subject-hero {
    display: flex;
    align-items: flex-start;
    gap: var(--sp-5);
    margin-bottom: var(--sp-5);
  }

  .subject-icon-lg {
    width: 64px;
    height: 64px;
    border-radius: var(--radius-lg);
    background: color-mix(in srgb, var(--accent) 12%, transparent);
    border: 1px solid color-mix(in srgb, var(--accent) 25%, transparent);
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--accent);
    flex-shrink: 0;
    margin-top: var(--sp-2);
  }

  .subject-title {
    font-size: clamp(36px, 6vw, 76px);
    font-weight: 700;
    letter-spacing: -0.03em;
    margin-top: var(--sp-2);
    margin-bottom: var(--sp-3);
  }

  .subject-tagline {
    color: var(--ink-2);
    margin: 0;
    max-width: 540px;
  }

  .subject-desc {
    max-width: 680px;
    color: var(--ink-3);
    line-height: var(--leading-relaxed);
    margin-bottom: var(--sp-5);
  }

  .subject-meta {
    display: flex;
    gap: var(--sp-3);
    align-items: center;
  }

  .meta-chip {
    font-size: 10px;
    padding: 4px 10px;
    background: var(--surface-2);
    border: 1px solid var(--border-1);
    border-radius: var(--radius-pill);
    color: var(--ink-4);
  }

  .status-chip {
    font-size: 9px;
    padding: 4px 10px;
    border-radius: var(--radius-pill);
    border: 1px solid transparent;
  }

  .status-active {
    background: var(--accent-innercircle-dim);
    color: var(--accent-innercircle);
    border-color: rgba(52, 211, 153, 0.25);
  }

  /* ── TRACKS ─────────────────────────────────────────── */
  .tracks-section {
    padding-block: var(--section-pad);
  }

  .tracks-heading {
    font-size: clamp(28px, 4vw, 48px);
    font-weight: 700;
    color: var(--ink-1);
    letter-spacing: -0.025em;
    margin-top: var(--sp-3);
    margin-bottom: var(--sp-3);
  }

  .tracks-sub {
    color: var(--ink-3);
    max-width: 520px;
    margin-bottom: var(--sp-8);
  }

  .tracks-list {
    display: flex;
    flex-direction: column;
    gap: var(--sp-4);
  }

  .track-card {
    padding: var(--sp-6);
    background: var(--surface-1);
    border: 1px solid var(--border-1);
    border-radius: var(--radius-lg);
    transition: border-color var(--dur-short) ease;
    border-left: 3px solid var(--track-level-color, var(--border-2));
  }

  .track-card:hover {
    border-color: var(--track-level-color, var(--border-2));
  }

  .track-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: var(--sp-4);
  }

  .track-meta {
    display: flex;
    align-items: center;
    gap: var(--sp-3);
  }

  .track-num {
    font-size: 10px;
    color: var(--ink-4);
  }

  .level-badge {
    font-size: 10px;
    padding: 2px 8px;
    border-radius: var(--radius-pill);
    background: color-mix(in srgb, currentColor 10%, transparent);
    border: 1px solid color-mix(in srgb, currentColor 25%, transparent);
  }

  .enrolling-badge {
    font-size: 9px;
    padding: 3px 8px;
    border-radius: var(--radius-pill);
    color: var(--ink-4);
    border: 1px solid var(--border-1);
  }

  .enrolling-badge.enrolling {
    color: var(--accent-innercircle);
    border-color: rgba(52, 211, 153, 0.25);
    background: var(--accent-innercircle-dim);
  }

  .track-name {
    font-size: clamp(20px, 2.5vw, 26px);
    font-weight: 600;
    color: var(--ink-1);
    margin: 0 0 var(--sp-2) 0;
  }

  .track-tagline {
    font-size: 15px;
    font-weight: 500;
    color: var(--ink-2);
    margin: 0 0 var(--sp-3) 0;
    max-width: none;
  }

  .track-desc {
    font-size: 14px;
    color: var(--ink-3);
    line-height: 1.7;
    margin: 0 0 var(--sp-4) 0;
    max-width: 700px;
  }

  .track-tags {
    display: flex;
    gap: var(--sp-2);
    flex-wrap: wrap;
    margin-bottom: var(--sp-5);
  }

  .tag {
    font-size: 10px;
    padding: 3px 8px;
    background: var(--surface-2);
    border: 1px solid var(--border-1);
    border-radius: 4px;
    color: var(--ink-4);
  }

  /* Details/Summary */
  .track-details {
    margin-bottom: var(--sp-5);
    border-top: 1px solid var(--border-1);
    padding-top: var(--sp-4);
  }

  .track-details-toggle {
    font-size: 11px;
    color: var(--ink-3);
    cursor: pointer;
    transition: color var(--dur-short) ease;
    list-style: none;
  }

  .track-details-toggle:hover {
    color: var(--ink-1);
  }
  .track-details[open] .track-details-toggle {
    color: var(--ink-1);
  }

  .competencies-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    gap: var(--sp-4);
    margin-top: var(--sp-4);
  }

  .comp-item {
    padding: var(--sp-4);
    background: var(--surface-2);
    border-radius: var(--radius-md);
    border: 1px solid var(--border-1);
  }

  .comp-title {
    font-size: 14px;
    font-weight: 600;
    color: var(--ink-1);
    margin: 0 0 var(--sp-2) 0;
  }

  .comp-body {
    font-size: 13px;
    color: var(--ink-3);
    line-height: 1.6;
    margin: 0;
    max-width: none;
  }

  .track-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: var(--sp-3);
    padding-top: var(--sp-4);
    border-top: 1px solid var(--border-1);
  }

  .track-info {
    display: flex;
    gap: var(--sp-4);
  }

  .info-item {
    font-size: 10px;
    color: var(--ink-4);
  }

  .track-cta {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-size: 13px;
    font-weight: 500;
    padding: 8px 16px;
    background: var(--accent-innercircle);
    color: var(--accent-innercircle-text);
    border-radius: var(--radius-pill);
    text-decoration: none;
    transition: opacity var(--dur-short) ease;
  }

  .track-cta:hover {
    opacity: 0.9;
  }

  /* ── PREREQS ──────────────────────────────────────── */
  .prereqs-section {
    padding-block: var(--section-pad);
    background: var(--surface-1);
    border-top: 1px solid var(--border-1);
  }

  .prereqs-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: var(--sp-10);
  }

  .prereqs-heading {
    font-size: 22px;
    font-weight: 600;
    color: var(--ink-1);
    margin-bottom: var(--sp-5);
  }

  .prereqs-list {
    display: flex;
    flex-direction: column;
    gap: var(--sp-3);
    list-style: none;
  }

  .prereq-item {
    font-size: 14px;
    color: var(--ink-3);
    line-height: 1.6;
    padding-left: var(--sp-4);
    border-left: 2px solid var(--border-2);
  }

  /* ── CTA ──────────────────────────────────────────── */
  .subject-cta-section {
    padding-block: var(--section-pad);
    border-top: 1px solid var(--border-1);
  }

  .subject-cta-inner {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: var(--sp-7);
  }

  .cta-h {
    font-size: clamp(28px, 4vw, 44px);
    font-weight: 700;
    color: var(--ink-1);
    letter-spacing: -0.025em;
    margin-bottom: var(--sp-3);
  }

  .subject-cta-inner p {
    color: var(--ink-3);
    max-width: 400px;
  }

  .cta-actions {
    display: flex;
    gap: var(--sp-3);
    flex-shrink: 0;
    flex-wrap: wrap;
  }

  .btn-primary {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    font-size: 14px;
    font-weight: 500;
    padding: 11px 22px;
    background: var(--accent-innercircle);
    color: var(--accent-innercircle-text);
    border-radius: var(--radius-pill);
    text-decoration: none;
    transition: opacity var(--dur-short) ease;
  }

  .btn-primary:hover {
    opacity: 0.9;
  }

  .btn-outline {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    font-size: 14px;
    font-weight: 500;
    padding: 10px 20px;
    border: 1px solid var(--border-2);
    border-radius: var(--radius-pill);
    color: var(--ink-1);
    text-decoration: none;
    transition: all var(--dur-short) ease;
  }

  .btn-outline:hover {
    background: var(--surface-2);
    border-color: var(--border-3);
  }

  /* ── RESPONSIVE ──────────────────────────────────── */
  @media (max-width: 768px) {
    .subject-hero {
      flex-direction: column;
    }
    .prereqs-grid {
      grid-template-columns: 1fr;
    }
    .subject-cta-inner {
      flex-direction: column;
      align-items: flex-start;
    }
    .competencies-grid {
      grid-template-columns: 1fr;
    }
    .track-info {
      flex-direction: column;
      gap: var(--sp-1);
    }
  }
</style>
