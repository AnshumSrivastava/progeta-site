<script lang="ts">
  import SEO from "$lib/components/seo/SEO.svelte";
  import Icon from "$lib/components/ui/Icon.svelte";
  import SovereignCore3D from "$lib/components/animations/SovereignCore3D.svelte";

  const GOOGLE_SCRIPT_URL =
    "https://script.google.com/macros/s/AKfycbxqh1zkmUbgAB_GGkj3M2xxMfCMnJ_qaFGXe_WveQe3_rpH_08bh2BaqEuorXfVNLOp/exec";

  let email = $state("");
  let platform = $state("macos");
  let submitted = $state(false);
  let submitting = $state(false);
  let errorMsg = $state("");

  async function handleSubmit(e: SubmitEvent) {
    e.preventDefault();
    if (!email || !email.includes("@")) {
      errorMsg = "Please provide a valid email address.";
      return;
    }
    errorMsg = "";
    submitting = true;
    try {
      const formData = new FormData();
      formData.append("name", "SelfOS Early Access");
      formData.append("email", email.trim());
      formData.append("subject", "SelfOS Waitlist");
      formData.append("organization", platform);
      formData.append("message", `Requested SelfOS private alpha build for platform: ${platform}`);
      await fetch(GOOGLE_SCRIPT_URL, { method: "POST", body: formData, mode: "no-cors" });
      submitted = true;
    } catch {
      errorMsg = "Submission interrupted. Please try again.";
    } finally {
      submitting = false;
    }
  }

  const pillars = [
    {
      icon: "hard_drive",
      title: "Local-First",
      subtitle: "Your hardware, your disk",
      description: "Data resides strictly on your local device using embedded SQLite. Operates seamlessly offline with zero latency, zero cloud pinging, and zero dependence on remote servers."
    },
    {
      icon: "lock",
      title: "End-to-End Encrypted",
      subtitle: "Zero-knowledge security",
      description: "All sensitive telemetry, personal journals, and trajectories are encrypted with client-derived keys. Even Progeta Technologies cannot inspect or access your personal system."
    },
    {
      icon: "shield",
      title: "Yours Forever",
      subtitle: "Sovereignty over attention",
      description: "No venture-backed engagement tricks, no streak gamification, and no behavioral ads. Designed to get you out of the software and back into your actual life."
    }
  ];

  const modules = [
    {
      id: "01",
      name: "Reflection Ledger",
      tag: "CORE MEMORY",
      description: "A cryptographically anchored daily log. Capture decisions, rationale, mistakes, and operational breakthroughs without friction."
    },
    {
      id: "02",
      name: "Execution Engine",
      tag: "TIME ALLOCATION",
      description: "Frictionless work blocking. Align your daily hours with long-horizon initiatives rather than reacting to incoming fire."
    },
    {
      id: "03",
      name: "Trajectory Delta",
      tag: "TRUTH MEASUREMENT",
      description: "Exposes the delta between what you intended to build and what you actually delivered over 30, 90, and 365 days."
    }
  ];
</script>

<SEO 
  title="SelfOS — The Personal Operating System · Progeta"
  description="Local-first, end-to-end encrypted personal operating system for individuals who take their life and intention seriously."
/>

<div class="selfos-page">
  <!-- ─── HERO SECTION ─────────────────────────────────── -->
  <section class="selfos-hero" data-theme="light">
    <div class="content-container">
      <div class="hero-split">
        <div class="hero-copy">
          <span class="meta-tag">SELFOS · INITIATIVE 02</span>

          <h1 class="hero-title">
            The personal operating system<br />
            <span class="emphasis">for your life.</span>
          </h1>

          <div class="hero-status-row">
            <span class="status-badge">LAUNCHING SOON</span>
            <span class="status-meta">PRIVATE ALPHA TARGET · Q4 2026</span>
          </div>

          <p class="hero-lead">
            SelfOS is currently in private development. We're building a local-first,
            end-to-end encrypted system that puts you back in control of your data,
            your focus, and your intention.
          </p>
        </div>

        <figure class="editorial-frame">
          <img
            src="/images/editorial/selfos-workspace.jpg"
            alt="Minimalist local-first hardware workspace running SelfOS"
            width="1200"
            height="900"
            loading="eager"
          />
          <figcaption class="mono">LOCAL-FIRST · ZERO CLOUD DEPENDENCE</figcaption>
        </figure>
      </div>

      <!-- Waitlist Box -->
      <div class="waitlist-card">
        {#if submitted}
          <div class="success-box">
            <Icon name="check_circle" size={24} fill={true} />
            <div>
              <h3 class="success-title">You are on the private alpha list.</h3>
              <p class="success-text">
                We will email <strong>{email}</strong> when the first local builds are available for testing.
              </p>
            </div>
          </div>
        {:else}
          <form onsubmit={handleSubmit} class="waitlist-form">
            <div class="form-row">
              <div class="input-wrap">
                <label for="waitlist-email" class="input-label">Work or Personal Email</label>
                <input 
                  id="waitlist-email"
                  type="email" 
                  bind:value={email} 
                  placeholder="name@domain.com"
                  class="email-input"
                  required
                />
              </div>
              <div class="platform-wrap">
                <label for="waitlist-platform" class="input-label">Primary OS</label>
                <select id="waitlist-platform" bind:value={platform} class="platform-select">
                  <option value="macos">macOS (Apple Silicon & Intel)</option>
                  <option value="linux">Linux (Debian / Arch / Fedora)</option>
                  <option value="windows">Windows 11 (Native)</option>
                  <option value="mobile">iOS / Android Companion</option>
                </select>
              </div>
              <button type="submit" class="btn-submit" disabled={submitting}>
                <span>{submitting ? "Submitting..." : "Request Early Access"}</span>
                <Icon name="arrow_forward" size={16} />
              </button>
            </div>
            {#if errorMsg}
              <p class="error-text">{errorMsg}</p>
            {/if}
            <span class="form-disclaimer">
              Zero marketing emails. Cryptographic verification keys sent at invite phase.
            </span>
          </form>
        {/if}
      </div>

      <div class="preview-link-row">
        <span class="preview-note">Want to inspect the interface now?</span>
        <a href="/selfos/app" class="preview-link">
          <span>Launch Browser Preview</span>
          <Icon name="arrow_forward" size={16} />
        </a>
      </div>
    </div>
  </section>

  <!-- ─── THREE PILLARS ────────────────────────────────── -->
  <section class="pillars-section" data-theme="light">
    <div class="content-container">
      <div class="section-header">
        <span class="meta-tag">CORE ARCHITECTURE</span>
        <h2 class="section-title">Built on three non-negotiables.</h2>
        <p class="section-subtext">
          Most productivity software is surveillance capitalism masquerading as utility.
          SelfOS is engineered with inverse incentives.
        </p>
      </div>

      <div class="pillars-grid">
        {#each pillars as p}
          <div class="pillar-card">
            <div class="pillar-icon-box">
              <Icon name={p.icon} size={24} />
            </div>
            <h3 class="pillar-title">{p.title}</h3>
            <span class="pillar-subtitle">{p.subtitle}</span>
            <p class="pillar-desc">{p.description}</p>
          </div>
        {/each}
      </div>
    </div>
  </section>

  <!-- ─── THE PHILOSOPHY / MANIFESTO ───────────────────── -->
  <section class="manifesto-section" data-theme="light">
    <div class="content-container manifesto-grid">
      <div class="manifesto-left">
        <span class="meta-tag">THE PROBLEM</span>
        <h2 class="section-title">The software you use should not extract your attention.</h2>
        <div class="sovereign-visual">
          <SovereignCore3D theme="light" size={240} />
          <span class="sovereign-caption mono">LOCAL NODE · CLIENT-DERIVED KEYS</span>
        </div>
      </div>
      <div class="manifesto-right">
        <p class="lead-text">
          Modern personal productivity software has become an extension of the ad-tech machine.
          Cloud dashboards log your keystrokes, track your idle time, and optimize for daily active users
          instead of your actual sovereignty.
        </p>
        <p class="body-text">
          When software depends on venture capital metrics, it is forced to invent fake urgency:
          notification badges, streak counters, and engagement loops. You end up managing the tool
          rather than doing the work.
        </p>
        <p class="body-text">
          SelfOS is built on a quiet, disciplined premise: software should be a fast, silent,
          durable tool that operates in the background of your life. It stores your records locally,
          refuses to siphon your data, and measures progress by the real capability you compound.
        </p>
      </div>
    </div>
  </section>

  <!-- ─── SYSTEM MODULES ───────────────────────────────── -->
  <section class="modules-section" data-theme="light">
    <div class="content-container">
      <div class="section-header">
        <span class="meta-tag">SYSTEM MODULES</span>
        <h2 class="section-title">A unified engine for life execution.</h2>
      </div>

      <div class="modules-grid">
        {#each modules as mod}
          <div class="module-card">
            <div class="mod-header">
              <span class="mod-num">{mod.id}</span>
              <span class="mod-tag">{mod.tag}</span>
            </div>
            <h3 class="mod-name">{mod.name}</h3>
            <p class="mod-desc">{mod.description}</p>
          </div>
        {/each}
      </div>
    </div>
  </section>

  <!-- ─── EARLY ACCESS NOTE ────────────────────────────── -->
  <section class="access-note-section" data-theme="light">
    <div class="content-container access-box" data-theme="dark">
      <div class="access-inner">
        <div>
          <span class="meta-tag">VETTED INTEGRATION</span>
          <h3 class="access-title">InnerCircle members receive priority alpha builds.</h3>
          <p class="access-desc">
            Active members of InnerCircle will receive pre-release binaries, developer documentation,
            and cryptographic keys for the private alpha in early Q4 2026.
          </p>
        </div>
        <a href="/innercircle" class="btn-secondary">
          <span>Explore InnerCircle</span>
          <Icon name="arrow_forward" size={16} />
        </a>
      </div>
    </div>
  </section>
</div>

<style>
  .selfos-page {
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
  .selfos-hero {
    padding: clamp(6.5rem, 10vw, 8.5rem) 0 4rem;
    border-bottom: 1px solid rgba(0, 0, 0, 0.07);
    background: #ffffff;
  }

  .hero-split {
    display: grid;
    grid-template-columns: minmax(0, 1.25fr) minmax(0, 0.9fr);
    gap: clamp(2rem, 4vw, 3.5rem);
    align-items: center;
    margin-bottom: 2.5rem;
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
    font-family: var(--font-mono, monospace);
  }

  .hero-title {
    font-size: clamp(2.5rem, 5vw, 4.5rem);
    font-weight: 700;
    letter-spacing: -0.035em;
    line-height: 1.1;
    color: #09090b;
    max-width: 900px;
    margin: 0 0 1.25rem;
  }

  .hero-title .emphasis {
    color: #475569;
    font-weight: 600;
  }

  .hero-status-row {
    display: flex;
    align-items: center;
    gap: 1rem;
    margin-bottom: 2rem;
  }

  .status-badge {
    font-size: 0.75rem;
    font-weight: 700;
    letter-spacing: 0.08em;
    background: #09090b;
    color: #ffffff;
    padding: 0.3rem 0.75rem;
    border-radius: 4px;
  }

  .status-meta {
    font-size: 0.8rem;
    font-weight: 600;
    letter-spacing: 0.06em;
    color: #64748b;
  }

  .hero-lead {
    font-size: clamp(1.15rem, 2vw, 1.35rem);
    line-height: 1.6;
    color: #475569;
    max-width: 820px;
    margin: 0;
  }

  /* ─── WAITLIST CARD ─── */
  .waitlist-card {
    background: #fbfcfd;
    border: 1px solid rgba(0, 0, 0, 0.09);
    border-radius: 10px;
    padding: 2.25rem;
    max-width: 840px;
  }

  .form-row {
    display: grid;
    grid-template-columns: 1.6fr 1.2fr auto;
    gap: 1rem;
    align-items: flex-end;
  }

  .input-wrap, .platform-wrap {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }

  .input-label {
    font-size: 0.8rem;
    font-weight: 600;
    color: #475569;
  }

  .email-input, .platform-select {
    height: 48px;
    padding: 0 1rem;
    font-size: 0.95rem;
    border: 1px solid rgba(0, 0, 0, 0.12);
    border-radius: 6px;
    background: #ffffff;
    color: #09090b;
    outline: none;
    transition: border-color 0.2s ease;
  }

  .email-input:focus, .platform-select:focus {
    border-color: #09090b;
  }

  .btn-submit {
    height: 48px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    background: #09090b;
    color: #ffffff;
    font-weight: 600;
    font-size: 0.95rem;
    padding: 0 1.5rem;
    border: none;
    border-radius: 6px;
    cursor: pointer;
    transition: background 0.2s ease;
    white-space: nowrap;
  }

  .btn-submit:hover {
    background: #27272a;
  }

  .form-disclaimer {
    display: block;
    margin-top: 1rem;
    font-size: 0.8rem;
    color: #94a3b8;
  }

  .error-text {
    color: #dc2626;
    font-size: 0.85rem;
    margin-top: 0.75rem;
  }

  .success-box {
    display: flex;
    align-items: flex-start;
    gap: 1rem;
  }

  .success-box :global(.success-icon) {
    color: #16a34a;
    flex-shrink: 0;
    margin-top: 2px;
  }

  .success-title {
    font-size: 1.15rem;
    font-weight: 700;
    color: #09090b;
    margin: 0 0 0.35rem;
  }

  .success-text {
    font-size: 0.95rem;
    color: #475569;
    margin: 0;
  }

  .preview-link-row {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 0.75rem 1.25rem;
    margin-top: 1.5rem;
  }

  .preview-note {
    font-size: 0.9rem;
    color: #64748b;
  }

  .preview-link {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    min-height: 44px;
    padding: 0 1rem;
    border: 1px solid rgba(0, 0, 0, 0.14);
    border-radius: 6px;
    background: #ffffff;
    color: #09090b;
    font-size: 0.9rem;
    font-weight: 600;
    text-decoration: none;
    transition: background 0.2s ease, border-color 0.2s ease;
  }

  .preview-link:hover {
    background: #f1f5f9;
    border-color: rgba(0, 0, 0, 0.28);
  }

  /* ─── PILLARS ─── */
  .pillars-section {
    padding: clamp(4rem, 7vw, 6rem) 0;
    border-bottom: 1px solid rgba(0, 0, 0, 0.07);
    background: #fbfcfd;
  }

  .section-header {
    max-width: 720px;
    margin-bottom: 3.5rem;
  }

  .section-title {
    font-size: clamp(2rem, 3.5vw, 2.75rem);
    font-weight: 700;
    letter-spacing: -0.03em;
    line-height: 1.15;
    color: #09090b;
    margin: 0 0 1rem;
  }

  .section-subtext {
    font-size: 1.1rem;
    line-height: 1.6;
    color: #64748b;
    margin: 0;
  }

  .pillars-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 2rem;
  }

  .pillar-card {
    background: #ffffff;
    border: 1px solid rgba(0, 0, 0, 0.08);
    border-radius: 8px;
    padding: 2.25rem;
    display: flex;
    flex-direction: column;
  }

  .pillar-icon-box {
    width: 44px;
    height: 44px;
    border-radius: 6px;
    background: #f1f5f9;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 1.5rem;
    color: #09090b;
  }

  .pillar-title {
    font-size: 1.4rem;
    font-weight: 700;
    color: #09090b;
    margin: 0 0 0.25rem;
    letter-spacing: -0.02em;
  }

  .pillar-subtitle {
    font-size: 0.85rem;
    font-weight: 600;
    color: #64748b;
    margin-bottom: 1rem;
    display: block;
  }

  .pillar-desc {
    font-size: 0.95rem;
    line-height: 1.6;
    color: #475569;
    margin: 0;
  }

  /* ─── MANIFESTO ─── */
  .manifesto-section {
    padding: clamp(4rem, 7vw, 6rem) 0;
    border-bottom: 1px solid rgba(0, 0, 0, 0.07);
    background: #ffffff;
  }

  .manifesto-grid {
    display: grid;
    grid-template-columns: 1fr 1.5fr;
    gap: 4rem;
    align-items: start;
  }

  .manifesto-left {
    position: sticky;
    top: 6.5rem;
  }

  .sovereign-visual {
    margin-top: 2rem;
    padding: 1.5rem;
    border: 1px solid rgba(0, 0, 0, 0.08);
    border-radius: 12px;
    background: #fbfcfd;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.75rem;
  }

  .sovereign-caption {
    font-size: 0.7rem;
    letter-spacing: 0.1em;
    color: #64748b;
    font-family: var(--font-mono, monospace);
  }

  .lead-text {
    font-size: 1.25rem;
    line-height: 1.6;
    font-weight: 500;
    color: #09090b;
    margin: 0 0 1.5rem;
  }

  .body-text {
    font-size: 1.05rem;
    line-height: 1.7;
    color: #475569;
    margin: 0 0 1.5rem;
  }

  /* ─── MODULES ─── */
  .modules-section {
    padding: clamp(4rem, 7vw, 6rem) 0;
    border-bottom: 1px solid rgba(0, 0, 0, 0.07);
    background: #fbfcfd;
  }

  .modules-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 1.5rem;
  }

  .module-card {
    background: #ffffff;
    border: 1px solid rgba(0, 0, 0, 0.08);
    border-radius: 8px;
    padding: 2.25rem;
  }

  .mod-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1.25rem;
  }

  .mod-num {
    font-size: 0.85rem;
    font-weight: 700;
    color: #94a3b8;
  }

  .mod-tag {
    font-size: 0.7rem;
    font-weight: 700;
    letter-spacing: 0.08em;
    color: #475569;
    background: #f1f5f9;
    padding: 0.2rem 0.5rem;
    border-radius: 4px;
  }

  .mod-name {
    font-size: 1.35rem;
    font-weight: 700;
    color: #09090b;
    margin: 0 0 0.75rem;
    letter-spacing: -0.02em;
  }

  .mod-desc {
    font-size: 0.95rem;
    line-height: 1.6;
    color: #64748b;
    margin: 0;
  }

  /* ─── ACCESS NOTE ─── */
  .access-note-section {
    padding: clamp(4rem, 7vw, 6rem) 0;
    background: #ffffff;
  }

  .access-box {
    background: #09090b;
    color: #ffffff;
    border-radius: 12px;
    padding: clamp(2.5rem, 5vw, 4rem);
  }

  .access-inner {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 2.5rem;
    flex-wrap: wrap;
  }

  .access-title {
    font-size: clamp(1.5rem, 3vw, 2.25rem);
    font-weight: 700;
    color: #ffffff;
    margin: 0 0 0.75rem;
    letter-spacing: -0.02em;
  }

  .access-desc {
    font-size: 1.05rem;
    line-height: 1.6;
    color: #cbd5e1;
    max-width: 650px;
    margin: 0;
  }

  .btn-secondary {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    background: #ffffff;
    color: #09090b;
    font-weight: 600;
    font-size: 0.95rem;
    padding: 0.85rem 1.75rem;
    border-radius: 6px;
    text-decoration: none;
    transition: background 0.2s ease;
    white-space: nowrap;
  }

  .btn-secondary:hover {
    background: #e2e8f0;
  }

  /* ─── RESPONSIVE ─── */
  @media (max-width: 860px) {
    .hero-split {
      grid-template-columns: 1fr;
    }

    .manifesto-grid {
      grid-template-columns: 1fr;
      gap: 2rem;
    }

    .manifesto-left {
      position: static;
    }

    .form-row {
      grid-template-columns: 1fr;
    }

    .btn-submit {
      width: 100%;
    }
  }

  @media (max-width: 600px) {
    .content-container {
      padding: 0 1.25rem;
    }
  }
</style>
