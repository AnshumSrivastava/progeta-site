<script lang="ts">
  import SEO from "$lib/components/seo/SEO.svelte";
  import Icon from "$lib/components/ui/Icon.svelte";

  const DPDP_MAILTO =
    "mailto:support@progeta.in?subject=DPDP%20Corporate%20Session%20Inquiry";

  type ReadinessId = "consent" | "retention" | "vendors" | "breach";

  const readinessItems: {
    id: ReadinessId;
    code: string;
    title: string;
    detail: string;
  }[] = [
    {
      id: "consent",
      code: "CTRL 01",
      title: "Verifiable Consent & Notice",
      detail: "Granular notice & withdrawal receipts across onboarding/CRM.",
    },
    {
      id: "retention",
      code: "CTRL 02",
      title: "Purpose Limitation & TTL",
      detail: "Automated retention expiry & cryptographic erasure in DBs.",
    },
    {
      id: "vendors",
      code: "CTRL 03",
      title: "Processor & Vendor Boundaries",
      detail: "Audited payroll, HR, and SaaS sub-processor DPAs.",
    },
    {
      id: "breach",
      code: "CTRL 04",
      title: "Breach Tabletop & SLAs",
      detail: "Rehearsed statutory escalation & evidence preservation.",
    },
  ];

  let readinessChecks = $state<Record<ReadinessId, boolean>>({
    consent: false,
    retention: false,
    vendors: false,
    breach: false,
  });

  let readinessScore = $derived(
    readinessItems.filter((item) => readinessChecks[item.id]).length
  );

  let readinessStatus = $derived(
    readinessScore <= 1
      ? "EXPOSURE: HIGH"
      : readinessScore <= 3
        ? "READINESS: PARTIAL"
        : "STATUS: AUDIT-READY"
  );

  let uncheckedGaps = $derived(
    readinessItems.filter((item) => !readinessChecks[item.id])
  );

  let readinessMailto = $derived.by(() => {
    const subject = `DPDP Readiness Check (${readinessScore}/4)`;
    const gapLines =
      uncheckedGaps.length > 0
        ? `Identified Gaps (${uncheckedGaps.length}):\n${uncheckedGaps
            .map((g) => `- ${g.title}: ${g.detail}`)
            .join("\n")}`
        : "All 4 baseline controls are checked. We would like an independent architecture review and tabletop drill.";
    const body = `Hello Progeta Team,\n\nWe completed the DPDP Readiness Self-Check (${readinessScore}/4 — ${readinessStatus}).\n\n${gapLines}\n\nOffice Location:\nTeam Size:`;
    return `mailto:support@progeta.in?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });

  function toggleReadiness(id: ReadinessId) {
    readinessChecks[id] = !readinessChecks[id];
  }

  const whyNeeded = [
    {
      num: "01",
      title: "Statutory Exposure & Fiduciary Liability",
      detail:
        "India's Digital Personal Data Protection (DPDP) Act, 2023 establishes strict Data Fiduciary duties and significant financial penalties (up to ₹250 Cr tier) for security failures, unverified consent, and delayed breach reporting.",
    },
    {
      num: "02",
      title: "Policy Documents Do Not Equal System Compliance",
      detail:
        "A static privacy policy on your footer does not protect production systems. Onboarding forms, CRM databases, analytics pipelines, and HR archives must enforce purpose limitation, granular notice, and verifiable consent withdrawal.",
    },
    {
      num: "03",
      title: "Third-Party Vendor & Processor Risk",
      detail:
        "Your organization remains legally accountable for personal data shared with payroll SaaS tools, background-verification vendors, cloud providers, and external agencies. Contracts and technical boundaries must match.",
    },
    {
      num: "04",
      title: "Mandatory Breach Readiness & Erasure SLAs",
      detail:
        "When an incident occurs or a Data Principal requests erasure, ad-hoc spreadsheets fail. Engineering, security, and legal teams need rehearsed tabletop escalation and automated retention expiry.",
    },
  ];

  const attendeeTracks = [
    {
      role: "EXECUTIVE & LEGAL",
      focus: "Governance, Fiduciary Risk & Statutory Notice",
      outcomes:
        "Board-level penalty exposure mapping, Data Fiduciary vs. Processor boundaries, and compliant consent notice wording.",
    },
    {
      role: "HR, PRODUCT & OPERATIONS",
      focus: "Employee Data, Onboarding & Vendor Audits",
      outcomes:
        "Audit of employee records, applicant tracking flows, customer consent journeys, and third-party processor checklists.",
    },
    {
      role: "BACKEND & SECURITY ENGINEERING",
      focus: "Privacy-by-Design & Retention Architecture",
      outcomes:
        "Verifiable consent logs, data minimization schemas, cryptographic erasure workflows, and breach evidence preservation.",
    },
  ];

  const modules = [
    {
      code: "MODULE 01",
      title: "Data Fiduciary & Consent Architecture",
      audience: "Legal, Compliance & Product Leadership",
      detail:
        "Map personal data flows across customer onboarding, HR records, and third-party processors against India's DPDP Act obligations.",
    },
    {
      code: "MODULE 02",
      title: "Engineering Privacy-by-Design",
      audience: "Backend, Platform & Data Engineering",
      detail:
        "Implement verifiable consent logs, purpose limitation, automated retention expiry, and cryptographic erasure in production databases.",
    },
    {
      code: "MODULE 03",
      title: "Breach Notification & Tabletop Drills",
      audience: "Executive, Security & Operations",
      detail:
        "Simulated incident escalation rehearsing statutory notification timelines, evidence preservation, and board-level communication.",
    },
  ];

  const faqs = [
    {
      question: "How long are the corporate DPDP sessions?",
      answer:
        "We offer half-day (3-hour) executive and legal briefings, full-day cross-functional workshops for Legal, HR, and Product, and 2-day technical deep-dives for backend and security engineering.",
    },
    {
      question: "How technical is the delivery for legal, HR, and engineering teams?",
      answer:
        "Teams can attend a unified alignment session or split into role-specific tracks. Legal and HR focus on statutory notice, vendor boundaries, and employee data workflows, while engineering works on consent-receipt schemas, TTL retention, and cryptographic erasure—without sharing live PII.",
    },
    {
      question: "Are sessions conducted on-site or in a hybrid format?",
      answer:
        "Both formats are supported. We deliver on-site briefings at your corporate offices as well as structured hybrid sessions for distributed legal, HR, and engineering teams.",
    },
    {
      question: "What post-session artifacts does our team receive?",
      answer:
        "Teams walk away with a Data Flow & Processing Inventory Matrix, Consent Notice & Withdrawal Specification, Third-Party Processor Audit Checklist, Retention & Erasure Blueprint, and a tabletop-tested Breach Escalation Runbook.",
    },
  ];
</script>

<SEO
  title="DPDP Compliance Sessions for Corporate Offices — Progeta Technologies"
  description="Practical Digital Personal Data Protection (DPDP) Act readiness sessions for corporate leadership, legal, HR, and engineering teams. Reach out at support@progeta.in."
  canonical="https://www.progeta.in/dpdp"
/>

<section class="flagship-hero" data-theme="dark">
  <div class="flagship-container flagship-hero-grid">
    <div class="flagship-hero-copy">
      <span class="flagship-kicker mono">CORPORATE OFFERING · DPDP ACT READINESS</span>
      <h1 class="flagship-title">DPDP Sessions for Corporate Offices.</h1>
      <p class="flagship-lead">
        Move beyond static policy templates. We align your executive, legal, HR,
        and engineering teams on India's Digital Personal Data Protection Act
        with practical data-flow audits, privacy-by-design engineering, and live
        breach tabletop drills.
      </p>

      <div class="flagship-actions">
        <a href={DPDP_MAILTO} class="btn-solid-light">
          <Icon name="mail" size={18} />
          <span>Email support@progeta.in</span>
        </a>
        <a href="#why-dpdp" class="btn-outline-light">
          <span>Why Teams Need DPDP</span>
          <Icon name="arrow_downward" size={18} />
        </a>
      </div>
    </div>

    <figure class="flagship-media-frame">
      <img
        src="/images/editorial/dpdp-briefing.jpg"
        alt="Executive boardroom table prepared for a DPDP compliance architecture briefing"
        width="1200"
        height="800"
        loading="eager"
      />
      <figcaption class="mono">BRIEFING ENVIRONMENT · EXECUTIVE &amp; ENGINEERING ALIGNMENT</figcaption>
    </figure>
  </div>
</section>

<section id="why-dpdp" class="flagship-why" data-theme="light">
  <div class="flagship-container">
    <div class="section-head">
      <span class="section-kicker mono">WHY ORGANIZATIONS NEED THIS</span>
      <h2 class="section-title">Why your office cannot treat DPDP as a legal-only checkbox.</h2>
      <p class="section-sublead">
        Most organizations underestimate how deeply personal data touches live
        engineering, HR workflows, and external SaaS vendors. Compliance breaks
        when legal policy and production architecture operate in separate silos.
      </p>
    </div>

    <div class="why-grid">
      {#each whyNeeded as item}
        <article class="why-card">
          <span class="why-num mono">{item.num}</span>
          <h3>{item.title}</h3>
          <p>{item.detail}</p>
        </article>
      {/each}
    </div>

    <div class="readiness-widget" aria-labelledby="readiness-heading">
      <div class="readiness-header">
        <div>
          <span class="section-kicker mono">INTERACTIVE DIAGNOSTIC · SELF-CHECK</span>
          <h3 id="readiness-heading" class="readiness-title">
            DPDP Readiness Self-Check
          </h3>
          <p class="readiness-sub">
            Toggle the controls your production systems enforce today. Your
            unchecked gaps automatically populate the briefing request.
          </p>
        </div>

        <div class="readiness-telemetry" aria-live="polite">
          <span class="readiness-score mono">{readinessScore}/4</span>
          <span
            class="readiness-status mono"
            class:status-high={readinessScore <= 1}
            class:status-partial={readinessScore >= 2 && readinessScore <= 3}
            class:status-ready={readinessScore === 4}
          >
            {readinessStatus}
          </span>
        </div>
      </div>

      <div class="readiness-grid" role="group" aria-label="DPDP baseline readiness controls">
        {#each readinessItems as item}
          {@const checked = readinessChecks[item.id]}
          <button
            type="button"
            role="checkbox"
            aria-checked={checked}
            class="readiness-toggle"
            class:is-checked={checked}
            onclick={() => toggleReadiness(item.id)}
          >
            <span class="readiness-checkbox" aria-hidden="true">
              {#if checked}
                <Icon name="check" size={16} />
              {/if}
            </span>
            <span class="readiness-copy">
              <span class="readiness-code mono">{item.code}</span>
              <span class="readiness-item-title">{item.title}</span>
              <span class="readiness-item-detail">{item.detail}</span>
            </span>
          </button>
        {/each}
      </div>

      <div class="readiness-footer">
        <p class="readiness-gap-summary mono">
          {#if uncheckedGaps.length === 0}
            0 GAPS FLAGGED · READY FOR TABLETOP VALIDATION
          {:else}
            {uncheckedGaps.length} {uncheckedGaps.length === 1 ? "GAP" : "GAPS"} FLAGGED FOR BRIEFING
          {/if}
        </p>
        <a href={readinessMailto} class="btn-solid-dark">
          <Icon name="mail" size={18} />
          <span>
            {uncheckedGaps.length === 0
              ? "Schedule Readiness Validation (4/4)"
              : `Email Gap Briefing (${readinessScore}/4)`}
          </span>
        </a>
      </div>
    </div>
  </div>
</section>

<section class="flagship-audience" data-theme="dark">
  <div class="flagship-container">
    <div class="section-head">
      <span class="section-kicker-dark mono">CROSS-FUNCTIONAL ALIGNMENT</span>
      <h2 class="section-title-dark">Built for the three teams that actually hold data risk.</h2>
    </div>

    <div class="audience-grid">
      {#each attendeeTracks as track}
        <article class="audience-card">
          <span class="audience-role mono">{track.role}</span>
          <h3>{track.focus}</h3>
          <p>{track.outcomes}</p>
        </article>
      {/each}
    </div>
  </div>
</section>

<section class="flagship-modules" data-theme="light">
  <div class="flagship-container">
    <div class="section-head">
      <span class="section-kicker mono">CURRICULUM ARCHITECTURE</span>
      <h2 class="section-title">Three operational pillars of corporate readiness.</h2>
    </div>

    <div class="modules-grid">
      {#each modules as mod}
        <article class="module-card">
          <div class="module-top mono">
            <span>{mod.code}</span>
            <span>{mod.audience}</span>
          </div>
          <h3>{mod.title}</h3>
          <p>{mod.detail}</p>
        </article>
      {/each}
    </div>

    <div class="faq-block">
      <div class="section-head">
        <span class="section-kicker mono">FREQUENTLY ASKED QUESTIONS</span>
        <h2 class="section-title">Practical answers for legal, HR, and engineering teams.</h2>
      </div>

      <div class="faq-list">
        {#each faqs as faq}
          <details class="faq-item">
            <summary class="faq-summary">
              <span>{faq.question}</span>
              <span class="faq-icon mono" aria-hidden="true"></span>
            </summary>
            <div class="faq-body">
              <p>{faq.answer}</p>
            </div>
          </details>
        {/each}
      </div>
    </div>

    <div class="direct-mail-banner">
      <div>
        <span class="mono banner-kicker">BOOK A CORPORATE SESSION</span>
        <h3>Write directly to our team at support@progeta.in to schedule a briefing.</h3>
        <p class="banner-sub">
          Share your office location, team size, and whether you need executive,
          HR, or engineering-focused delivery.
        </p>
      </div>
      <div class="banner-cta">
        <a href={DPDP_MAILTO} class="btn-solid-dark">
          <Icon name="mail" size={18} />
          <span>support@progeta.in</span>
        </a>
      </div>
    </div>
  </div>
</section>

<style>
  .flagship-hero {
    background: #09090b;
    color: #ffffff;
    padding: 9rem 1.5rem 5.5rem;
    border-bottom: 1px solid #27272a;
  }

  .flagship-container {
    max-width: 1120px;
    margin: 0 auto;
  }

  .flagship-hero-grid {
    display: grid;
    grid-template-columns: 1.15fr 0.85fr;
    gap: 3rem;
    align-items: center;
  }

  .flagship-kicker {
    display: inline-block;
    font-size: 0.75rem;
    letter-spacing: 0.12em;
    color: #a1a1aa;
    margin-bottom: 1.25rem;
  }

  .flagship-title {
    font-family: var(--font-display, "Outfit", sans-serif);
    font-size: clamp(2.5rem, 5vw, 4.25rem);
    font-weight: 700;
    line-height: 1.04;
    letter-spacing: -0.03em;
    margin: 0 0 1.5rem;
    max-width: 16ch;
  }

  .flagship-lead {
    font-size: 1.125rem;
    line-height: 1.65;
    color: #d4d4d8;
    max-width: 60ch;
    margin: 0 0 2.25rem;
  }

  .flagship-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 1rem;
  }

  .flagship-media-frame {
    margin: 0;
    border: 1px solid #27272a;
    border-radius: 14px;
    overflow: hidden;
    background: #141418;
  }

  .flagship-media-frame img {
    display: block;
    width: 100%;
    aspect-ratio: 4 / 3;
    object-fit: cover;
  }

  .flagship-media-frame figcaption {
    padding: 0.75rem 1rem;
    font-size: 0.75rem;
    letter-spacing: 0.1em;
    color: #a1a1aa;
    border-top: 1px solid #27272a;
  }

  .btn-solid-light,
  .btn-outline-light,
  .btn-solid-dark {
    display: inline-flex;
    align-items: center;
    gap: 0.6rem;
    min-height: 44px;
    padding: 0.8rem 1.5rem;
    border-radius: 9999px;
    font-size: 0.92rem;
    font-weight: 600;
    text-decoration: none;
    cursor: pointer;
    border: 1px solid transparent;
    transition: opacity 0.2s ease, transform 0.2s ease;
  }

  .btn-solid-light {
    background: #ffffff;
    color: #09090b;
  }

  .btn-outline-light {
    background: transparent;
    color: #ffffff;
    border-color: #3f3f46;
  }

  .btn-solid-dark {
    background: #09090b;
    color: #ffffff;
  }

  .btn-solid-light:hover,
  .btn-outline-light:hover,
  .btn-solid-dark:hover {
    opacity: 0.9;
  }

  .flagship-why,
  .flagship-modules {
    background: #ffffff;
    color: #09090b;
    padding: 5.5rem 1.5rem;
  }

  .flagship-audience {
    background: #09090b;
    color: #ffffff;
    padding: 5.5rem 1.5rem;
    border-top: 1px solid #27272a;
    border-bottom: 1px solid #27272a;
  }

  .section-head {
    margin-bottom: 2.5rem;
  }

  .section-kicker {
    display: block;
    font-size: 0.75rem;
    letter-spacing: 0.12em;
    color: #52525b;
    margin-bottom: 0.75rem;
  }

  .section-kicker-dark {
    display: block;
    font-size: 0.75rem;
    letter-spacing: 0.12em;
    color: #a1a1aa;
    margin-bottom: 0.75rem;
  }

  .section-title {
    font-family: var(--font-display, "Outfit", sans-serif);
    font-size: clamp(1.85rem, 3.2vw, 2.75rem);
    margin: 0 0 0.9rem;
    color: #09090b;
  }

  .section-title-dark {
    font-family: var(--font-display, "Outfit", sans-serif);
    font-size: clamp(1.85rem, 3.2vw, 2.75rem);
    margin: 0;
    color: #ffffff;
  }

  .section-sublead {
    max-width: 66ch;
    margin: 0;
    font-size: 1rem;
    line-height: 1.65;
    color: #3f3f46;
  }

  .why-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1.5rem;
  }

  .why-card {
    border: 1px solid #e4e4e7;
    border-radius: 14px;
    padding: 1.75rem;
    background: #fafafa;
  }

  .why-num {
    display: inline-block;
    font-size: 0.75rem;
    color: #52525b;
    margin-bottom: 0.75rem;
  }

  .why-card h3 {
    font-family: var(--font-display, "Outfit", sans-serif);
    font-size: 1.25rem;
    margin: 0 0 0.7rem;
    color: #09090b;
  }

  .why-card p {
    margin: 0;
    font-size: 0.95rem;
    line-height: 1.6;
    color: #3f3f46;
  }

  /* ── DPDP READINESS SELF-CHECK WIDGET ───────────────── */
  .readiness-widget {
    margin-top: 2.5rem;
    border: 1px solid #e4e4e7;
    border-radius: 16px;
    padding: 2rem;
    background: #fafafa;
  }

  .readiness-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 1.5rem;
    flex-wrap: wrap;
    padding-bottom: 1.5rem;
    border-bottom: 1px solid #e4e4e7;
    margin-bottom: 1.5rem;
  }

  .readiness-title {
    font-family: var(--font-display, "Outfit", sans-serif);
    font-size: clamp(1.35rem, 2.4vw, 1.75rem);
    margin: 0 0 0.45rem;
    color: #09090b;
  }

  .readiness-sub {
    margin: 0;
    max-width: 58ch;
    font-size: 0.95rem;
    line-height: 1.55;
    color: #3f3f46;
  }

  .readiness-telemetry {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 0.35rem;
    flex-shrink: 0;
  }

  .readiness-score {
    font-size: 1.85rem;
    font-weight: 700;
    line-height: 1;
    font-variant-numeric: tabular-nums;
    color: #09090b;
  }

  .readiness-status {
    display: inline-flex;
    align-items: center;
    padding: 0.28rem 0.65rem;
    border-radius: 9999px;
    font-size: 0.72rem;
    letter-spacing: 0.08em;
    border: 1px solid #d4d4d8;
    background: #ffffff;
    color: #3f3f46;
  }

  .readiness-status.status-high {
    border-color: #d4d4d8;
    color: #09090b;
  }

  .readiness-status.status-partial {
    border-color: #71717a;
    color: #09090b;
  }

  .readiness-status.status-ready {
    background: #09090b;
    border-color: #09090b;
    color: #ffffff;
  }

  .readiness-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1rem;
  }

  .readiness-toggle {
    display: flex;
    align-items: flex-start;
    gap: 0.9rem;
    width: 100%;
    min-height: 44px;
    padding: 1.15rem 1.25rem;
    border: 1px solid #e4e4e7;
    border-radius: 12px;
    background: #ffffff;
    color: #09090b;
    text-align: left;
    cursor: pointer;
    transition: border-color 0.18s ease, background-color 0.18s ease, box-shadow 0.18s ease;
  }

  .readiness-toggle:hover {
    border-color: #a1a1aa;
  }

  .readiness-toggle:focus-visible {
    outline: 2px solid #09090b;
    outline-offset: 2px;
  }

  .readiness-toggle.is-checked {
    border-color: #09090b;
    background: #f4f4f5;
  }

  .readiness-checkbox {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 22px;
    height: 22px;
    margin-top: 0.15rem;
    flex-shrink: 0;
    border-radius: 6px;
    border: 1.5px solid #a1a1aa;
    background: #ffffff;
    color: #ffffff;
    transition: background-color 0.15s ease, border-color 0.15s ease;
  }

  .readiness-toggle.is-checked .readiness-checkbox {
    background: #09090b;
    border-color: #09090b;
  }

  .readiness-copy {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
  }

  .readiness-code {
    font-size: 0.72rem;
    letter-spacing: 0.08em;
    color: #52525b;
  }

  .readiness-item-title {
    font-family: var(--font-display, "Outfit", sans-serif);
    font-size: 1.05rem;
    font-weight: 600;
    color: #09090b;
  }

  .readiness-item-detail {
    font-size: 0.88rem;
    line-height: 1.5;
    color: #3f3f46;
  }

  .readiness-footer {
    margin-top: 1.5rem;
    padding-top: 1.25rem;
    border-top: 1px solid #e4e4e7;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    flex-wrap: wrap;
  }

  .readiness-gap-summary {
    margin: 0;
    font-size: 0.78rem;
    letter-spacing: 0.06em;
    color: #52525b;
  }

  .audience-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 1.5rem;
  }

  .audience-card {
    border: 1px solid #27272a;
    border-radius: 14px;
    padding: 1.75rem;
    background: #111114;
  }

  .audience-role {
    display: inline-block;
    font-size: 0.75rem;
    letter-spacing: 0.08em;
    color: #a1a1aa;
    margin-bottom: 0.85rem;
  }

  .audience-card h3 {
    font-family: var(--font-display, "Outfit", sans-serif);
    font-size: 1.2rem;
    margin: 0 0 0.7rem;
    color: #ffffff;
  }

  .audience-card p {
    margin: 0;
    font-size: 0.94rem;
    line-height: 1.6;
    color: #d4d4d8;
  }

  .modules-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 1.5rem;
    margin-bottom: 3rem;
  }

  .module-card {
    border: 1px solid #e4e4e7;
    border-radius: 14px;
    padding: 1.75rem;
    background: #fafafa;
  }

  .module-top {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
    font-size: 0.75rem;
    color: #52525b;
    margin-bottom: 1rem;
  }

  .module-card h3 {
    font-family: var(--font-display, "Outfit", sans-serif);
    font-size: 1.25rem;
    margin: 0 0 0.75rem;
    color: #09090b;
  }

  .module-card p {
    margin: 0;
    font-size: 0.95rem;
    color: #3f3f46;
    line-height: 1.6;
  }

  .faq-block {
    margin-bottom: 3rem;
  }

  .faq-list {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
  }

  .faq-item {
    border: 1px solid #e4e4e7;
    border-radius: 14px;
    background: #fafafa;
    overflow: hidden;
    transition: border-color 0.2s ease, background-color 0.2s ease;
  }

  .faq-item[open] {
    background: #ffffff;
    border-color: #d4d4d8;
  }

  .faq-summary {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    min-height: 44px;
    padding: 1.15rem 1.5rem;
    font-family: var(--font-display, "Outfit", sans-serif);
    font-size: 1.1rem;
    font-weight: 600;
    color: #09090b;
    cursor: pointer;
    list-style: none;
  }

  .faq-summary::-webkit-details-marker {
    display: none;
  }

  .faq-summary:focus-visible {
    outline: 2px solid #09090b;
    outline-offset: -2px;
    border-radius: 12px;
  }

  .faq-icon {
    flex-shrink: 0;
    font-size: 1.1rem;
    line-height: 1;
    color: #52525b;
  }

  .faq-icon::before {
    content: "+";
  }

  .faq-item[open] .faq-icon::before {
    content: "−";
  }

  .faq-body {
    padding: 0 1.5rem 1.35rem;
    border-top: 1px solid #f4f4f5;
  }

  .faq-body p {
    margin: 0.9rem 0 0;
    font-size: 0.95rem;
    line-height: 1.6;
    color: #3f3f46;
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
    margin: 0 0 0.4rem;
    font-family: var(--font-display, "Outfit", sans-serif);
    font-size: 1.35rem;
    color: #09090b;
  }

  .banner-sub {
    margin: 0;
    font-size: 0.92rem;
    color: #52525b;
  }

  @media (max-width: 900px) {
    .flagship-hero-grid,
    .why-grid,
    .readiness-grid,
    .audience-grid {
      grid-template-columns: 1fr;
    }

    .readiness-telemetry {
      align-items: flex-start;
    }
  }
</style>
