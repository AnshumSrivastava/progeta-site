<script lang="ts">
  import SEO from "$lib/components/seo/SEO.svelte";
  import Icon from "$lib/components/ui/Icon.svelte";

  const AI_MAILTO =
    "mailto:support@progeta.in?subject=AI%20Cybersecurity%20Campus%20Inquiry";

  const whyColleges = [
    {
      num: "01",
      title: "Placement Differentiation",
      detail:
        "Hiring panels increasingly test applied defensive proof over attendance certificates. Students graduate with documented red-team harnesses, guardrail specifications, and SOC triage dossiers ready for technical interviews.",
    },
    {
      num: "02",
      title: "Real Sandbox Exposure vs Theory",
      detail:
        "Traditional networking and SQLi labs do not cover non-deterministic AI failures. Students execute live-fire exercises against provisioned inference sandboxes—no campus GPU clusters or paid student API keys required.",
    },
    {
      num: "03",
      title: "Department & Chapter Readiness",
      detail:
        "Structured for CSE, IT, AI/ML, and ECE departments as well as IEEE, ACM, and cybersecurity student chapters to run as a 1-day intensive or 2-day bootcamp without multi-semester syllabus overhauls.",
    },
  ];

  const labs = [
    {
      code: "LAB 01",
      title: "LLM Threat Modelling & Prompt Security",
      focus: "OWASP LLM Top 10 & Guardrail Architecture",
      detail:
        "Students dissect indirect prompt injection, tool-call hijacking, and sensitive data exfiltration against live inference sandboxes.",
    },
    {
      code: "LAB 02",
      title: "Adversarial ML & Model Hardening",
      focus: "Evasion, Poisoning & Telemetry",
      detail:
        "Hands-on exercises evaluating input sanitization, embedding boundary controls, and automated red-teaming harnesses.",
    },
    {
      code: "LAB 03",
      title: "AI-Augmented SOC Triage",
      focus: "Placement & Industry Readiness",
      detail:
        "Combine structured log correlation with defensive AI triage playbooks to produce verifiable incident portfolios.",
    },
  ];
</script>

<SEO
  title="AI Cybersecurity for Colleges — Progeta Technologies"
  description="Hands-on AI Cybersecurity intensives and lab bootcamps for engineering colleges and campuses. Reach out at support@progeta.in."
  canonical="https://www.progeta.in/ai-cybersecurity"
/>

<section class="campus-hero" data-theme="light">
  <div class="campus-container campus-hero-grid">
    <div class="campus-hero-copy">
      <span class="campus-kicker mono">CAMPUS OFFERING · APPLIED SECURITY LABS</span>
      <h1 class="campus-title">AI Cybersecurity for Colleges.</h1>
      <p class="campus-lead">
        Replace passive slide decks with live-fire defensive engineering. Students
        secure real LLM pipelines, audit adversarial failure modes, and graduate
        with verifiable operational readiness.
      </p>

      <div class="campus-actions">
        <a href={AI_MAILTO} class="btn-solid-dark">
          <Icon name="mail" size={18} />
          <span>Email support@progeta.in</span>
        </a>
        <a href="#campus-labs" class="btn-outline-dark">
          <span>Explore Lab Syllabus</span>
          <Icon name="arrow_downward" size={18} />
        </a>
      </div>
    </div>

    <figure class="campus-media-frame">
      <img
        src="/images/editorial/ai-campus-lab.jpg"
        alt="Students collaborating at minimalist workstations inside an AI cybersecurity campus lab"
        width="1200"
        height="800"
        loading="eager"
      />
      <figcaption class="mono">CAMPUS DELIVERY · LIVE-FIRE DEFENSIVE ENGINEERING LABS</figcaption>
    </figure>
  </div>
</section>

<section class="campus-why" data-theme="dark">
  <div class="campus-container">
    <div class="section-head">
      <span class="section-kicker mono">WHY COLLEGES NEED APPLIED AI SECURITY</span>
      <h2 class="section-title">Bridge the gap between academic theory and AI-native defense.</h2>
    </div>

    <div class="why-grid">
      {#each whyColleges as item}
        <article class="why-card">
          <span class="why-num mono">{item.num}</span>
          <h3>{item.title}</h3>
          <p>{item.detail}</p>
        </article>
      {/each}
    </div>
  </div>
</section>

<section id="campus-labs" class="campus-labs" data-theme="light">
  <div class="campus-container">
    <div class="section-head">
      <span class="section-kicker-light mono">HANDS-ON LAB SYLLABUS</span>
      <h2 class="section-title-light">Built for Deans, Placement Cells, and Technical Chapters.</h2>
    </div>

    <div class="labs-grid">
      {#each labs as lab}
        <article class="lab-card">
          <div class="lab-top mono">
            <span>{lab.code}</span>
            <span>{lab.focus}</span>
          </div>
          <h3>{lab.title}</h3>
          <p>{lab.detail}</p>
        </article>
      {/each}
    </div>

    <div class="logistics-strip" aria-label="Delivery and Lab Logistics">
      <span class="logistics-kicker mono">DELIVERY &amp; LAB LOGISTICS</span>
      <div class="logistics-grid">
        <div class="logistics-item">
          <span class="logistics-label mono">COHORT SIZE</span>
          <span class="logistics-value">60–240 Students</span>
        </div>
        <div class="logistics-item">
          <span class="logistics-label mono">DURATION</span>
          <span class="logistics-value">1–3 Day Intensives</span>
        </div>
        <div class="logistics-item">
          <span class="logistics-label mono">INFRASTRUCTURE</span>
          <span class="logistics-value">Browser-Accessible Sandboxes, Zero Local GPU Required</span>
        </div>
      </div>
    </div>

    <div class="direct-mail-banner">
      <div>
        <span class="mono banner-kicker">BOOK A CAMPUS INTENSIVE</span>
        <h3>Write directly to support@progeta.in for college workshops &amp; cohort labs.</h3>
      </div>
      <a href={AI_MAILTO} class="btn-solid-dark">
        <Icon name="mail" size={18} />
        <span>support@progeta.in</span>
      </a>
    </div>
  </div>
</section>

<style>
  .campus-hero {
    background: #ffffff;
    color: #09090b;
    padding: 9rem 1.5rem 5.5rem;
    border-bottom: 1px solid #e4e4e7;
  }

  .campus-container {
    max-width: 1120px;
    margin: 0 auto;
  }

  .campus-kicker {
    display: inline-block;
    font-size: 0.75rem;
    letter-spacing: 0.12em;
    color: #52525b;
    margin-bottom: 1.25rem;
  }

  .campus-title {
    font-family: var(--font-display, "Outfit", sans-serif);
    font-size: clamp(2.5rem, 5vw, 4.5rem);
    font-weight: 700;
    line-height: 1.04;
    letter-spacing: -0.03em;
    margin: 0 0 1.5rem;
    max-width: 16ch;
  }

  .campus-lead {
    font-size: 1.125rem;
    line-height: 1.65;
    color: #3f3f46;
    max-width: 62ch;
    margin: 0 0 2.25rem;
  }

  .campus-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 1rem;
  }

  .btn-solid-dark,
  .btn-outline-dark {
    min-height: 44px;
    padding: 0.8rem 1.45rem;
    border-radius: 9999px;
    font-weight: 600;
    font-size: 0.95rem;
    display: inline-flex;
    align-items: center;
    gap: 0.55rem;
    text-decoration: none;
    cursor: pointer;
    transition: transform 0.2s ease, opacity 0.2s ease;
  }

  .btn-solid-dark {
    background: #09090b;
    color: #ffffff;
    border: 1px solid #09090b;
  }

  .btn-outline-dark {
    background: transparent;
    color: #09090b;
    border: 1px solid #d4d4d8;
  }

  .btn-solid-dark:hover,
  .btn-outline-dark:hover {
    transform: translateY(-2px);
  }

  @media (prefers-reduced-motion: reduce) {
    .btn-solid-dark,
    .btn-outline-dark {
      transition: none;
    }

    .btn-solid-dark:hover,
    .btn-outline-dark:hover {
      transform: none;
    }
  }

  .campus-why {
    background: #09090b;
    color: #ffffff;
    padding: 5.5rem 1.5rem;
    border-bottom: 1px solid #27272a;
  }

  .why-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 1.5rem;
  }

  .why-card {
    border: 1px solid #27272a;
    border-radius: 14px;
    padding: 1.75rem;
    background: #111114;
  }

  .why-num {
    display: inline-block;
    font-size: 0.75rem;
    color: #a1a1aa;
    margin-bottom: 0.75rem;
  }

  .why-card h3 {
    font-family: var(--font-display, "Outfit", sans-serif);
    font-size: 1.25rem;
    margin: 0 0 0.7rem;
    color: #ffffff;
  }

  .why-card p {
    margin: 0;
    font-size: 0.95rem;
    line-height: 1.6;
    color: #d4d4d8;
  }

  .campus-labs {
    background: #ffffff;
    color: #09090b;
    padding: 5.5rem 1.5rem;
  }

  .section-head {
    margin-bottom: 3rem;
  }

  .section-kicker {
    display: block;
    font-size: 0.75rem;
    letter-spacing: 0.1em;
    color: #a1a1aa;
    margin-bottom: 0.75rem;
  }

  .section-kicker-light {
    display: block;
    font-size: 0.75rem;
    letter-spacing: 0.1em;
    color: #52525b;
    margin-bottom: 0.75rem;
  }

  .section-title {
    font-family: var(--font-display, "Outfit", sans-serif);
    font-size: clamp(1.75rem, 3vw, 2.75rem);
    font-weight: 700;
    letter-spacing: -0.02em;
    margin: 0;
    color: #ffffff;
  }

  .section-title-light {
    font-family: var(--font-display, "Outfit", sans-serif);
    font-size: clamp(1.75rem, 3vw, 2.75rem);
    font-weight: 700;
    letter-spacing: -0.02em;
    margin: 0;
    color: #09090b;
  }

  .labs-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 1.5rem;
    margin-bottom: 3.5rem;
  }

  .lab-card {
    border: 1px solid #e4e4e7;
    border-radius: 12px;
    padding: 1.75rem;
    background: #fafafa;
  }

  .lab-top {
    display: flex;
    justify-content: space-between;
    gap: 0.75rem;
    font-size: 0.75rem;
    color: #52525b;
    margin-bottom: 1rem;
    flex-wrap: wrap;
  }

  .lab-card h3 {
    font-family: var(--font-display, "Outfit", sans-serif);
    font-size: 1.3rem;
    margin: 0 0 0.75rem;
    color: #09090b;
  }

  .lab-card p {
    margin: 0;
    color: #3f3f46;
    line-height: 1.6;
  }

  .logistics-strip {
    border: 1px solid #e4e4e7;
    border-radius: 12px;
    padding: 1.5rem 1.75rem;
    background: #fafafa;
    margin-bottom: 2rem;
  }

  .logistics-kicker {
    display: block;
    font-size: 0.75rem;
    letter-spacing: 0.1em;
    color: #52525b;
    margin-bottom: 1rem;
  }

  .logistics-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 1.5rem;
  }

  .logistics-item {
    display: flex;
    flex-direction: column;
    gap: 0.3rem;
  }

  .logistics-label {
    font-size: 0.75rem;
    letter-spacing: 0.08em;
    color: #52525b;
  }

  .logistics-value {
    font-family: var(--font-display, "Outfit", sans-serif);
    font-size: 1.05rem;
    font-weight: 600;
    color: #09090b;
    line-height: 1.35;
  }

  .direct-mail-banner {
    border: 1px solid #e4e4e7;
    border-radius: 14px;
    padding: 2rem;
    background: #f8fafc;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1.5rem;
    flex-wrap: wrap;
  }

  .banner-kicker {
    display: block;
    font-size: 0.75rem;
    letter-spacing: 0.1em;
    color: #52525b;
    margin-bottom: 0.4rem;
  }

  .direct-mail-banner h3 {
    margin: 0;
    font-family: var(--font-display, "Outfit", sans-serif);
    font-size: 1.35rem;
    color: #09090b;
  }

  .campus-hero-grid {
    display: grid;
    grid-template-columns: 1.15fr 0.85fr;
    gap: 3rem;
    align-items: center;
  }

  .campus-media-frame {
    margin: 0;
    border: 1px solid #e4e4e7;
    border-radius: 14px;
    overflow: hidden;
    background: #f8fafc;
  }

  .campus-media-frame img {
    display: block;
    width: 100%;
    aspect-ratio: 4 / 3;
    object-fit: cover;
  }

  .campus-media-frame figcaption {
    padding: 0.75rem 1rem;
    font-size: 0.75rem;
    letter-spacing: 0.1em;
    color: #52525b;
    border-top: 1px solid #e4e4e7;
  }

  @media (max-width: 900px) {
    .campus-hero-grid,
    .why-grid,
    .logistics-grid {
      grid-template-columns: 1fr;
    }
  }
</style>
