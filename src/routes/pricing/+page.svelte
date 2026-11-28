<script lang="ts">
  import SEO from "$lib/components/seo/SEO.svelte";
  import Icon from "$lib/components/ui/Icon.svelte";
  import { reveal } from "$lib/actions/reveal";
</script>

<SEO
  title="Pricing & Institutional Offerings — Progeta Technologies"
  description="Transparent investment for LaunchPad individual tracks, live-fire workshops, DPDP corporate sessions, and AI cybersecurity for colleges."
  canonical="https://www.progeta.in/pricing"
/>

<div class="pricing-page" data-theme="light">
  <section class="pricing-hero" data-theme="light">
    <div class="pricing-container">
      <span class="eyebrow mono">INVESTMENT PROTOCOL</span>
      <h1 class="pricing-title">Transparent Offerings.</h1>
      <p class="pricing-lead">
        Clear pricing for individual practitioners, and tailored scopes for corporate offices and universities.
      </p>
    </div>
  </section>

  <!-- INDIVIDUAL -->
  <section class="pricing-section" data-theme="light">
    <div class="pricing-container">
      <h2 class="section-heading" use:reveal>Individual Pathways</h2>

      <div class="pricing-grid-3">
        <div class="price-card" use:reveal={{ delay: 0 }}>
          <span class="tier-pill mono">ACCESS</span>
          <h3>Community Events</h3>
          <div class="price-figure">₹2,000</div>
          <p class="price-desc">Networking summits and introductory technical sessions.</p>
          <ul class="feature-list">
            <li><Icon name="check" size={16} /><span>Keynote Sessions</span></li>
            <li><Icon name="check" size={16} /><span>Practitioner Networking</span></li>
            <li><Icon name="check" size={16} /><span>Attendance Record</span></li>
          </ul>
          <a href="/events" class="btn-outline">View Calendar</a>
        </div>

        <div class="price-card featured" use:reveal={{ delay: 80 }}>
          <span class="tier-pill solid mono">RECOMMENDED</span>
          <h3>Live Simulation Workshops</h3>
          <div class="price-figure">₹10,000</div>
          <p class="price-desc">2–3 day intensive hands-on operational simulations.</p>
          <ul class="feature-list">
            <li><Icon name="check" size={16} /><span>Real-World Target Sandboxes</span></li>
            <li><Icon name="check" size={16} /><span>Red & Blue Team Operations</span></li>
            <li><Icon name="check" size={16} /><span>Post-Mortem Review</span></li>
          </ul>
          <a href="/workshops" class="btn-solid">Explore Workshops</a>
        </div>

        <div class="price-card" use:reveal={{ delay: 160 }}>
          <span class="tier-pill mono">TRACK</span>
          <h3>24-Week Career Tracks</h3>
          <div class="price-figure">₹30,000</div>
          <p class="price-desc">Six-month specialised operational certification programmes.</p>
          <ul class="feature-list">
            <li><Icon name="check" size={16} /><span>Full Technical Curriculum</span></li>
            <li><Icon name="check" size={16} /><span>Practitioner Mentorship</span></li>
            <li><Icon name="check" size={16} /><span>Verifiable Credential (PGT-ID)</span></li>
          </ul>
          <a href="/launchpad#tracks" class="btn-outline">Explore Tracks</a>
        </div>
      </div>
    </div>
  </section>

  <!-- INSTITUTIONAL -->
  <section class="pricing-section alt-bg" data-theme="light">
    <div class="pricing-container">
      <div class="inst-header" use:reveal>
        <span class="eyebrow mono">OFFICES & CAMPUSES</span>
        <h2 class="section-heading">Institutional Programmes</h2>
        <p class="inst-sub">Scoped to cohort size, technical depth, and delivery format.</p>
      </div>

      <div class="pricing-grid-2">
        <div class="price-card" use:reveal={{ delay: 0 }}>
          <span class="tier-pill mono">COLLEGES & UNIVERSITIES</span>
          <h3>AI Cybersecurity for Colleges</h3>
          <div class="costing-label">Direct Campus Inquiry</div>
          <p class="price-desc">
            Hands-on campus sessions covering LLM security, prompt injection defense, adversarial ML, and AI-assisted threat detection.
          </p>
          <a href="mailto:support@progeta.in?subject=AI%20Cybersecurity%20Campus%20Inquiry" class="btn-solid">Email support@progeta.in</a>
        </div>

        <div class="price-card" use:reveal={{ delay: 80 }}>
          <span class="tier-pill mono">CORPORATE OFFICES</span>
          <h3>DPDP Sessions for Corporate Offices</h3>
          <div class="costing-label">Direct Corporate Inquiry</div>
          <p class="price-desc">
            Executive and engineering briefings on India's Digital Personal Data Protection (DPDP) Act: consent architecture, data fiduciary duties, and breach response.
          </p>
          <a href="mailto:support@progeta.in?subject=DPDP%20Corporate%20Session%20Inquiry" class="btn-solid">Email support@progeta.in</a>
        </div>
      </div>
    </div>
  </section>
</div>

<style>
  .pricing-page {
    background: var(--ground, #ffffff);
    color: var(--ink-1, #09090b);
  }

  .pricing-container {
    max-width: 1160px;
    margin: 0 auto;
    padding: 0 1.5rem;
  }

  .pricing-hero {
    padding: clamp(6.5rem, 10vw, 8.5rem) 0 3.5rem;
    text-align: center;
  }

  .pricing-title {
    margin: 0.75rem 0 1rem;
    font-size: clamp(2.4rem, 5vw, 4rem);
  }

  .pricing-lead {
    max-width: 600px;
    margin: 0 auto;
    font-size: 1.1rem;
    color: var(--ink-3);
  }

  .pricing-section {
    padding: clamp(3rem, 6vw, 5rem) 0;
  }

  .alt-bg {
    background: var(--surface-1, #f8fafc);
    border-top: 1px solid var(--border-hairline);
  }

  .section-heading {
    font-size: clamp(1.75rem, 3vw, 2.35rem);
    margin: 0.5rem 0 2.5rem;
  }

  .inst-header {
    margin-bottom: 2.5rem;
  }

  .inst-header .section-heading {
    margin-bottom: 0.5rem;
  }

  .inst-sub {
    color: var(--ink-3);
    margin: 0;
  }

  .pricing-grid-3 {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr));
    gap: 1.5rem;
  }

  .pricing-grid-2 {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 320px), 1fr));
    gap: 1.5rem;
  }

  .price-card {
    background: var(--ground, #ffffff);
    border: 1px solid var(--border-subtle, rgba(0, 0, 0, 0.12));
    border-radius: 16px;
    padding: 2rem;
    display: flex;
    flex-direction: column;
  }

  .price-card.featured {
    border-color: var(--ink-1, #09090b);
    box-shadow: var(--shadow-lg);
  }

  .tier-pill {
    width: fit-content;
    font-size: 10.5px;
    padding: 0.25rem 0.65rem;
    border-radius: 9999px;
    background: var(--surface-1, #f8fafc);
    border: 1px solid var(--border-hairline);
    color: var(--ink-3);
    margin-bottom: 1rem;
  }

  .tier-pill.solid {
    background: var(--ink-1);
    color: var(--ground);
    border-color: var(--ink-1);
  }

  .price-card h3 {
    font-size: 1.35rem;
    margin: 0 0 0.75rem;
  }

  .price-figure {
    font-family: var(--font-display);
    font-size: 2.35rem;
    font-weight: 700;
    margin-bottom: 0.75rem;
  }

  .costing-label {
    font-family: var(--font-display);
    font-size: 1.45rem;
    font-weight: 600;
    margin-bottom: 0.75rem;
  }

  .price-desc {
    color: var(--ink-3);
    font-size: 0.95rem;
    line-height: 1.6;
    margin: 0 0 1.5rem;
  }

  .feature-list {
    list-style: none;
    padding: 0;
    margin: 0 0 2rem;
    display: flex;
    flex-direction: column;
    gap: 0.6rem;
    flex: 1;
  }

  .feature-list li {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-size: 0.92rem;
    color: var(--ink-2);
  }

  .btn-solid,
  .btn-outline {
    margin-top: auto;
    min-height: 44px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 0.75rem 1.35rem;
    border-radius: 9999px;
    font-size: 13.5px;
    font-weight: 600;
    text-decoration: none;
    transition: transform 0.18s ease, background-color 0.18s ease;
  }

  .btn-solid {
    background: var(--ink-1, #09090b);
    color: var(--ground, #ffffff);
  }

  .btn-outline {
    border: 1px solid var(--border-subtle);
    color: var(--ink-1);
  }

  .btn-solid:hover,
  .btn-outline:hover {
    transform: translateY(-1px);
  }
</style>
