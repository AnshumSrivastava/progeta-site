<script lang="ts">
  import SEO from "$lib/components/seo/SEO.svelte";
  import Icon from "$lib/components/ui/Icon.svelte";
  import { workshops } from "$lib/content/workshops";

  let searchTerm = $state("");

  function formatMission(mission: string): string {
    return mission.replace(
      "Get hired. (This is a non-technical, pure career-focused workshop).",
      "Structured career-architecture and interview-readiness workshop for final-year cohorts."
    );
  }

  let filteredWorkshops = $derived(
    workshops.filter((workshop) => {
      const term = searchTerm.toLowerCase();
      const techStack = workshop.tech_mods
        ? workshop.tech_mods.map((t) => t.title.toLowerCase()).join(" ")
        : "";

      return (
        workshop.title.toLowerCase().includes(term) ||
        workshop.role.toLowerCase().includes(term) ||
        formatMission(workshop.mission).toLowerCase().includes(term) ||
        workshop.outcome.toLowerCase().includes(term) ||
        techStack.includes(term)
      );
    })
  );
</script>

<SEO 
  title="Operational Workshops — Progeta Technologies"
  description="Live-fire simulation environments designed to test capability under pressure. Real banking targets, SIEM war rooms, and cloud defense."
/>

<div class="workshops-page" data-theme="light">
  <!-- ─── HERO ─── -->
  <section class="workshops-hero" data-theme="light">
    <div class="content-container">
      <div class="hero-split">
        <div class="hero-copy">
          <span class="meta-tag">STAGE 02 · SIMULATION LABS</span>

          <h1 class="hero-title">Operational Workshops.</h1>

          <p class="hero-lead">
            Live-fire simulation environments designed to test your capability under pressure.
            No slides. No theoretical lectures. Theory ends here.
          </p>

          <div class="search-box">
            <Icon name="search" size={18} />
            <input
              type="text"
              bind:value={searchTerm}
              aria-label="Search workshops by role, target, or technical stack"
              placeholder="Search workshops by role, target, or technical stack..."
              class="search-input"
            />
          </div>
        </div>

        <figure class="editorial-frame">
          <img
            src="/images/editorial/progeta-events.jpg"
            alt="Progeta Technologies live operational workshop and architecture briefing"
            width="1200"
            height="800"
            loading="eager"
          />
          <figcaption class="mono">STAGE 02 · LIVE-FIRE SIMULATION LABS</figcaption>
        </figure>
      </div>
    </div>
  </section>

  <!-- ─── INSTITUTIONAL SESSIONS (DPDP & AI CYBERSECURITY) ─── -->
  <section class="institutional-banner" data-theme="light">
    <div class="content-container">
      <div class="inst-grid">
        <div class="inst-card" data-theme="dark">
          <span class="inst-tag">CORPORATE OFFICES · DIRECT INQUIRY</span>
          <h2 class="inst-title">DPDP Sessions for Corporate Offices</h2>
          <p class="inst-desc">
            Practical Digital Personal Data Protection (DPDP) Act readiness for legal, engineering, and leadership teams — covering consent flows, data fiduciary obligations, and incident response.
          </p>
          <a href="mailto:support@progeta.in?subject=DPDP%20Corporate%20Session%20Inquiry" class="inst-cta">
            <span>Email support@progeta.in</span>
            <Icon name="mail" size={16} />
          </a>
        </div>

        <div class="inst-card" data-theme="dark">
          <span class="inst-tag">COLLEGES & UNIVERSITIES · DIRECT INQUIRY</span>
          <h2 class="inst-title">AI Cybersecurity for Colleges</h2>
          <p class="inst-desc">
            Hands-on campus intensives on securing AI systems: prompt injection defense, LLM threat modelling, adversarial robustness, and AI-driven security operations.
          </p>
          <a href="mailto:support@progeta.in?subject=AI%20Cybersecurity%20Campus%20Inquiry" class="inst-cta">
            <span>Email support@progeta.in</span>
            <Icon name="mail" size={16} />
          </a>
        </div>
      </div>
    </div>
  </section>

  <!-- ─── WORKSHOPS GRID ─── -->
  <section class="workshops-content" data-theme="light">
    <div class="content-container">
      {#if filteredWorkshops.length === 0}
        <div class="empty-state">
          <p>No operational workshops match your search query "{searchTerm}".</p>
        </div>
      {:else}
        <div class="workshops-grid">
          {#each filteredWorkshops as ws}
            <div class="workshop-card">
              <div class="card-meta">
                <span class="role-badge">{ws.role}</span>
              </div>

              <h2 class="workshop-title">{ws.title}</h2>

              <div class="section-block">
                <span class="block-label">MISSION PARAMETERS:</span>
                <p class="block-text">{formatMission(ws.mission)}</p>
              </div>

              <div class="section-block">
                <span class="block-label">EXPECTED DELIVERABLE:</span>
                <p class="block-text">{ws.outcome}</p>
              </div>

              {#if ws.tech_mods && ws.tech_mods.length > 0}
                <div class="tech-stack-row">
                  <span class="tech-label">LAB ENVIRONMENT:</span>
                  <div class="tags-row">
                    {#each ws.tech_mods as mod}
                      <span class="tech-tag">{mod.title}</span>
                    {/each}
                  </div>
                </div>
              {/if}

              <div class="card-footer">
                <a href="/contact?subject=Workshop%20Inquiry%20{encodeURIComponent(ws.title)}" class="btn-inquire">
                  <span>Inquire / Register</span>
                  <Icon name="arrow_forward" size={16} />
                </a>
              </div>
            </div>
          {/each}
        </div>
      {/if}
    </div>
  </section>
</div>

<style>
  .workshops-page {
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

  /* ─── HERO ─── */
  .workshops-hero {
    padding: clamp(6.5rem, 10vw, 8.5rem) 0 3.5rem;
    border-bottom: 1px solid rgba(0, 0, 0, 0.07);
    background: #ffffff;
  }

  .hero-split {
    display: grid;
    grid-template-columns: minmax(0, 1.2fr) minmax(0, 0.9fr);
    gap: clamp(2rem, 4vw, 3.5rem);
    align-items: center;
  }

  .editorial-frame {
    margin: 0;
    border: 1px solid rgba(0, 0, 0, 0.08);
    border-radius: 12px;
    overflow: hidden;
    background: #f8fafc;
  }

  .editorial-frame img {
    display: block;
    width: 100%;
    aspect-ratio: 4 / 3;
    object-fit: cover;
    filter: grayscale(100%) contrast(1.04);
  }

  .editorial-frame figcaption {
    padding: 0.7rem 1rem;
    font-size: 0.7rem;
    letter-spacing: 0.1em;
    color: #64748b;
    border-top: 1px solid rgba(0, 0, 0, 0.07);
    font-family: var(--font-mono, 'DM Mono', monospace);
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

  .search-box {
    position: relative;
    max-width: 640px;
  }

  .search-box :global(.search-icon) {
    position: absolute;
    left: 1rem;
    top: 50%;
    transform: translateY(-50%);
    color: #64748b;
  }

  .search-input {
    width: 100%;
    height: 52px;
    padding: 0 1rem 0 3rem;
    font-size: 1rem;
    border: 1px solid rgba(0, 0, 0, 0.12);
    border-radius: 8px;
    background: #fbfcfd;
    color: #09090b;
    outline: none;
    transition: border-color 0.2s ease, background 0.2s ease;
    box-sizing: border-box;
  }

  .search-input:focus {
    border-color: #09090b;
    background: #ffffff;
  }

  /* ─── GRID ─── */
  .workshops-content {
    padding: clamp(4rem, 7vw, 6rem) 0;
    background: #fbfcfd;
  }

  .workshops-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(500px, 1fr));
    gap: 2rem;
  }

  .workshop-card {
    background: #ffffff;
    border: 1px solid rgba(0, 0, 0, 0.08);
    border-radius: 8px;
    padding: 2.5rem;
    display: flex;
    flex-direction: column;
    transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
  }

  .workshop-card:hover {
    transform: translateY(-2px);
    box-shadow: 0 12px 24px rgba(0, 0, 0, 0.04);
    border-color: rgba(0, 0, 0, 0.2);
  }

  .card-meta {
    margin-bottom: 1rem;
  }

  .role-badge {
    font-size: 0.75rem;
    font-weight: 700;
    letter-spacing: 0.08em;
    color: #475569;
    background: #f1f5f9;
    padding: 0.25rem 0.6rem;
    border-radius: 4px;
    display: inline-block;
  }

  .workshop-title {
    font-size: 1.6rem;
    font-weight: 700;
    color: #09090b;
    margin: 0 0 1.5rem;
    letter-spacing: -0.02em;
  }

  .section-block {
    margin-bottom: 1.25rem;
  }

  .block-label {
    display: block;
    font-size: 0.75rem;
    font-weight: 700;
    letter-spacing: 0.06em;
    color: #64748b;
    margin-bottom: 0.35rem;
  }

  .block-text {
    font-size: 0.95rem;
    line-height: 1.6;
    color: #1e293b;
    margin: 0;
  }

  .tech-stack-row {
    padding-top: 1.25rem;
    border-top: 1px solid rgba(0, 0, 0, 0.06);
    margin-top: auto;
    margin-bottom: 1.5rem;
  }

  .tech-label {
    display: block;
    font-size: 0.75rem;
    font-weight: 700;
    letter-spacing: 0.06em;
    color: #94a3b8;
    margin-bottom: 0.65rem;
  }

  .tags-row {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
  }

  .tech-tag {
    font-size: 0.8rem;
    background: #f8fafc;
    border: 1px solid rgba(0, 0, 0, 0.08);
    color: #475569;
    padding: 0.25rem 0.55rem;
    border-radius: 4px;
  }

  .card-footer {
    display: flex;
    justify-content: flex-end;
    padding-top: 1.25rem;
    border-top: 1px solid rgba(0, 0, 0, 0.06);
  }

  .btn-inquire {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    background: #09090b;
    color: #ffffff;
    font-weight: 600;
    font-size: 0.85rem;
    padding: 0.65rem 1.25rem;
    border-radius: 6px;
    text-decoration: none;
    transition: background 0.2s ease;
  }

  .btn-inquire:hover {
    background: #27272a;
  }

  .empty-state {
    text-align: center;
    padding: 4rem 1rem;
    color: #64748b;
    font-size: 1.1rem;
  }

  /* ─── INSTITUTIONAL BANNER (DPDP & AI CYBERSECURITY) ─── */
  .institutional-banner {
    padding: 3rem 0 1rem;
  }

  .inst-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1.5rem;
  }

  .inst-card {
    background: #09090b;
    color: #f8fafc;
    border-radius: 14px;
    padding: 2rem;
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
    border: 1px solid rgba(255, 255, 255, 0.1);
  }

  .inst-tag {
    font-family: var(--font-mono, 'DM Mono', monospace);
    font-size: 0.72rem;
    letter-spacing: 0.08em;
    color: #94a3b8;
  }

  .inst-title {
    font-family: var(--font-display, 'Outfit', sans-serif);
    font-size: 1.35rem;
    font-weight: 600;
    color: #ffffff;
    margin: 0;
  }

  .inst-desc {
    font-size: 0.92rem;
    line-height: 1.6;
    color: #cbd5e1;
    margin: 0 0 0.75rem;
    flex: 1;
  }

  .inst-cta {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    width: fit-content;
    padding: 0.6rem 1.15rem;
    border-radius: 9999px;
    background: #ffffff;
    color: #09090b;
    font-size: 0.85rem;
    font-weight: 600;
    text-decoration: none;
    transition: transform 0.18s ease, background-color 0.18s ease;
  }

  .inst-cta:hover {
    background: #e2e8f0;
    transform: translateY(-1px);
  }

  /* ─── RESPONSIVE ─── */
  @media (max-width: 900px) {
    .hero-split {
      grid-template-columns: 1fr;
    }
  }

  @media (max-width: 860px) {
    .workshops-grid,
    .inst-grid {
      grid-template-columns: 1fr;
    }
  }

  @media (max-width: 600px) {
    .content-container {
      padding: 0 1.25rem;
    }
  }
</style>
