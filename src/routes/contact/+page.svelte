<script lang="ts">
  import SEO from "$lib/components/seo/SEO.svelte";
  import Icon from "$lib/components/ui/Icon.svelte";
  import { onMount } from "svelte";

  const GOOGLE_SCRIPT_URL =
    "https://script.google.com/macros/s/AKfycbxqh1zkmUbgAB_GGkj3M2xxMfCMnJ_qaFGXe_WveQe3_rpH_08bh2BaqEuorXfVNLOp/exec";

  let name = $state("");
  let email = $state("");
  let category = $state("campus");
  let organization = $state("");
  let message = $state("");
  let isSubmitting = $state(false);
  let submitted = $state(false);
  let formError = $state("");

  const categories = [
    { id: "dpdp", label: "DPDP Sessions for Corporate Offices", code: "CORPORATE · 01" },
    { id: "ai-college", label: "AI Cybersecurity for Colleges", code: "COLLEGES · 02" },
    { id: "campus", label: "Campus Chapter / Partner", code: "ACADEMICS · 03" },
    { id: "tracks", label: "LaunchPad Certification Track", code: "TRACKS · 04" },
    { id: "innercircle", label: "InnerCircle Guild Access", code: "NETWORK · 05" },
    { id: "enterprise", label: "Enterprise Training / CTI", code: "SECURITY · 06" },
    { id: "general", label: "General Institutional Inquiry", code: "GENERAL · 07" }
  ];

  onMount(() => {
    try {
      if (typeof window !== "undefined") {
        const urlParams = new URLSearchParams(window.location.search);
        const subject = urlParams.get("subject");
        const scope = urlParams.get("scope");
        if (scope && !message.trim()) {
          message = `Requested Costing Scope:\n${scope}\n\nPreferred dates / additional context: `;
        }
        if (subject) {
          const s = subject.toLowerCase();
          if (s.includes("dpdp") || s.includes("corporate") || s.includes("office")) {
            category = "dpdp";
          } else if (s.includes("ai-cyber") || s.includes("ai-college") || s === "ai") {
            category = "ai-college";
          } else if (s.includes("campus") || s.includes("chapter") || s.includes("college")) {
            category = "campus";
          } else if (
            s.includes("track") ||
            s.includes("soc") ||
            s.includes("offensive") ||
            s.includes("cloud") ||
            s.includes("workshop")
          ) {
            category = "tracks";
          } else if (s.includes("innercircle")) {
            category = "innercircle";
          } else if (s.includes("enterprise") || s.includes("cti")) {
            category = "enterprise";
          } else {
            category = "general";
          }
        }
      }
    } catch {
      // Graceful fallback
    }
  });

  async function handleSubmit(e: SubmitEvent) {
    e.preventDefault();
    formError = "";

    if (!name.trim()) {
      formError = "Please provide your full name.";
      return;
    }
    if (!email.trim() || !email.includes("@")) {
      formError = "Please provide a valid institutional or personal email address.";
      return;
    }
    if (!message.trim() || message.trim().length < 15) {
      formError = "Please provide a message with at least 15 characters of context.";
      return;
    }

    isSubmitting = true;
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000);

    try {
      const selectedCategoryObj = categories.find((c) => c.id === category);
      const subjectLabel = selectedCategoryObj ? selectedCategoryObj.label : category;

      const formData = new FormData();
      formData.append("name", name.trim());
      formData.append("email", email.trim());
      formData.append("subject", subjectLabel);
      formData.append("organization", organization.trim() || "Independent");
      formData.append("message", message.trim());

      await fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        body: formData,
        mode: "no-cors",
        signal: controller.signal
      });

      submitted = true;
    } catch (err: unknown) {
      if (err instanceof Error && err.name === "AbortError") {
        formError = "Network timeout: The intake gateway is experiencing high latency. Please retry or contact hello@progeta.in directly.";
      } else {
        // Fallback: If network failed, show friendly error
        formError = "Submission encountered a transmission issue. Please reach us at hello@progeta.in.";
      }
    } finally {
      clearTimeout(timeoutId);
      isSubmitting = false;
    }
  }

  function resetForm() {
    name = "";
    email = "";
    category = "campus";
    organization = "";
    message = "";
    submitted = false;
    formError = "";
  }
</script>

<SEO
  title="Institutional Intake & Contact — Progeta Technologies"
  description="Connect with the Progeta Technologies leadership team for campus chapters, operational certification tracks, InnerCircle applications, and sovereign infrastructure inquiries."
  canonical="https://www.progeta.in/contact"
/>

<div class="contact-root" data-theme="light">
  <div class="container">
    <!-- Header Rule -->
    <div class="contact-ribbon">
      <span class="telemetry-label">INSTITUTIONAL INTAKE · 2026</span>
      <span class="telemetry-coords">Bangalore, India</span>
    </div>

    <div class="contact-layout">
      <!-- ─── LEFT: DIRECTORY & INSTITUTIONAL CONTEXT ─── -->
      <aside class="contact-sidebar">
        <div class="sidebar-block">
          <span class="eyebrow">COMMUNICATION POLICY</span>
          <h1 class="sidebar-title">Direct, purposeful engagement.</h1>
          <p class="sidebar-lead">
            Every inquiry is evaluated by our core team. We do not employ automated marketing triage or sales gatekeepers.
          </p>
        </div>

        <div class="directory-list">
          <div class="directory-item">
            <div class="dir-icon"><Icon name="corporate_fare" size={16} /></div>
            <div class="dir-content">
              <span class="dir-label">CAMPUS CHAPTERS & ACADEMICS</span>
              <span class="dir-value">For universities, colleges, and student chapters looking to deploy LaunchPad sandboxes or AI Cybersecurity sessions.</span>
            </div>
          </div>

          <div class="directory-item">
            <div class="dir-icon"><Icon name="explore" size={16} /></div>
            <div class="dir-content">
              <span class="dir-label">DPDP CORPORATE & TRACKS</span>
              <span class="dir-value">For corporate offices scheduling DPDP compliance sessions and practitioners enrolling in LaunchPad tracks.</span>
            </div>
          </div>

          <div class="directory-item">
            <div class="dir-icon"><Icon name="mail" size={16} /></div>
            <div class="dir-content">
              <span class="dir-label">DIRECT EMAIL CHANNELS</span>
              <a href="mailto:hello@progeta.in" class="dir-link">hello@progeta.in</a>
              <span class="dir-sub">Institutional Inquiries: partners@progeta.in</span>
            </div>
          </div>
        </div>

        <div class="response-commitment">
          <span class="commitment-title">RESPONSE SLA</span>
          <p class="commitment-desc">
            Verified submissions receive a formal response within <strong>48 operational hours</strong>. All communications are cryptographically protected.
          </p>
        </div>
      </aside>

      <!-- ─── RIGHT: INSTITUTIONAL INTAKE FORM ─────────── -->
      <section class="contact-form-card" aria-labelledby="form-heading">
        {#if submitted}
          <div class="success-state" role="status" aria-live="polite">
            <div class="success-icon-box">
              <Icon name="check_circle" size={44} fill={true} />
            </div>
            <span class="success-eyebrow">TRANSMISSION CONFIRMED</span>
            <h2 class="success-title">Inquiry Received.</h2>
            <p class="success-desc">
              Your inquiry has been logged in the Progeta intake system. A member of the core architecture team will review your submission and reply to <strong>{email}</strong> within 48 hours.
            </p>
            <div class="success-meta">
              <span>REFERENCE: PGT-IN-{Date.now().toString().slice(-6)}</span>
            </div>
            <button type="button" class="btn-secondary" onclick={resetForm}>
              Submit Another Inquiry
            </button>
          </div>
        {:else}
          <div class="form-header">
            <h2 id="form-heading" class="form-title">Institutional Intake</h2>
            <p class="form-sub">Select your intent and provide operational details.</p>
          </div>

          {#if formError}
            <div class="error-alert" role="alert">
              <Icon name="error" size={16} />
              <span>{formError}</span>
            </div>
          {/if}

          <form onsubmit={handleSubmit} class="form-body" novalidate>
            <!-- Intent Selection -->
            <div class="field-group">
              <span id="intent-group-label" class="field-label">
                <span>SELECT INITIATIVE INTENT</span>
                <span class="field-required">*</span>
              </span>
              <div class="category-grid" role="radiogroup" aria-labelledby="intent-group-label">
                {#each categories as cat}
                  <button
                    type="button"
                    role="radio"
                    aria-checked={category === cat.id}
                    class="category-option {category === cat.id ? 'selected' : ''}"
                    onclick={() => { category = cat.id; }}
                  >
                    <span class="cat-code">{cat.code}</span>
                    <span class="cat-label">{cat.label}</span>
                  </button>
                {/each}
              </div>
            </div>

            <!-- Identity Fields -->
            <div class="fields-row">
              <div class="field-group">
                <label for="name" class="field-label">
                  <span>FULL NAME</span>
                  <span class="field-required">*</span>
                </label>
                <input
                  id="name"
                  type="text"
                  bind:value={name}
                  placeholder="e.g. Dr. A. Sharma / Alex Chen"
                  class="input-control"
                  required
                />
              </div>

              <div class="field-group">
                <label for="email" class="field-label">
                  <span>EMAIL ADDRESS</span>
                  <span class="field-required">*</span>
                </label>
                <input
                  id="email"
                  type="email"
                  bind:value={email}
                  placeholder="name@institution.edu / name@domain.com"
                  class="input-control"
                  required
                />
              </div>
            </div>

            <!-- Organization / Institution Field -->
            <div class="field-group">
              <label for="organization" class="field-label">
                <span>COLLEGE, UNIVERSITY OR INSTITUTION</span>
                <span class="field-optional">(OPTIONAL)</span>
              </label>
              <input
                id="organization"
                type="text"
                bind:value={organization}
                placeholder="e.g. RVCE Bangalore / National Cyber Institute / Independent"
                class="input-control"
              />
            </div>

            <!-- Message Field -->
            <div class="field-group">
              <label for="message" class="field-label">
                <span>MESSAGE & CONTEXT</span>
                <span class="field-required">*</span>
              </label>
              <textarea
                id="message"
                bind:value={message}
                rows={5}
                placeholder="Briefly describe your objectives, student cohort size, or specific track requirements..."
                class="textarea-control"
                required
              ></textarea>
              <div class="char-count">
                <span>{message.trim().length} characters (minimum 15)</span>
              </div>
            </div>

            <!-- Submit Action -->
            <div class="form-actions">
              <button
                type="submit"
                class="btn-submit"
                disabled={isSubmitting}
              >
                {#if isSubmitting}
                  <span class="spinner"><Icon name="progress_activity" size={16} /></span>
                  <span>Transmitting Payload...</span>
                {:else}
                  <span>Transmit Inquiry</span>
                  <Icon name="arrow_forward" size={16} />
                {/if}
              </button>
              <span class="privacy-note">Zero trackers. Transmitted securely.</span>
            </div>
          </form>
        {/if}
      </section>
    </div>
  </div>
</div>

<style>
  .contact-root {
    background-color: var(--ground, #ffffff);
    min-height: calc(100vh - 64px);
    padding: 96px 0 96px;
  }

  .container {
    max-width: var(--w-wide, 1140px);
    margin: 0 auto;
    padding: 0 24px;
  }

  /* ── Ribbon ──────────────────────────────────────── */
  .contact-ribbon {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-bottom: 24px;
    margin-bottom: 40px;
    border-bottom: 1px solid var(--border-subtle, rgba(0, 0, 0, 0.12));
    flex-wrap: wrap;
    gap: 12px;
  }

  .telemetry-label {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    font-family: var(--font-mono, 'DM Mono', monospace);
    font-size: 11px;
    letter-spacing: 0.1em;
    color: var(--ink-2, #1e293b);
    font-weight: 500;
  }

  .telemetry-coords {
    font-family: var(--font-mono, 'DM Mono', monospace);
    font-size: 11px;
    letter-spacing: 0.08em;
    color: var(--ink-4, #64748b);
  }

  /* ── 2-Column Layout ─────────────────────────────── */
  .contact-layout {
    display: grid;
    grid-template-columns: 1fr 1.35fr;
    gap: 56px;
    align-items: start;
  }

  @media (max-width: 960px) {
    .contact-layout {
      grid-template-columns: 1fr;
      gap: 40px;
    }
  }

  /* ── Sidebar ─────────────────────────────────────── */
  .sidebar-block {
    margin-bottom: 32px;
  }

  .eyebrow {
    font-family: var(--font-mono, 'DM Mono', monospace);
    font-size: 11px;
    letter-spacing: 0.15em;
    color: var(--ink-4, #64748b);
    display: block;
    margin-bottom: 12px;
  }

  .sidebar-title {
    font-family: var(--font-display, 'Outfit', sans-serif);
    font-size: clamp(32px, 3.5vw, 44px);
    font-weight: 700;
    line-height: 1.15;
    letter-spacing: -0.02em;
    color: var(--ink-1, #09090b);
    margin: 0 0 16px 0;
  }

  .sidebar-lead {
    font-family: var(--font-body, 'Inter', sans-serif);
    font-size: 15px;
    line-height: 1.6;
    color: var(--ink-3, #475569);
    margin: 0;
  }

  .directory-list {
    display: flex;
    flex-direction: column;
    gap: 20px;
    padding: 24px 0;
    border-top: 1px solid var(--border-hairline, rgba(0, 0, 0, 0.08));
    border-bottom: 1px solid var(--border-hairline, rgba(0, 0, 0, 0.08));
    margin-bottom: 28px;
  }

  .directory-item {
    display: flex;
    gap: 14px;
    align-items: flex-start;
  }

  .dir-icon {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 32px;
    height: 32px;
    border-radius: var(--radius-xs, 2px);
    background: var(--surface-1, #f8fafc);
    border: 1px solid var(--border-hairline, rgba(0, 0, 0, 0.08));
    color: var(--ink-2, #1e293b);
    flex-shrink: 0;
    margin-top: 2px;
  }

  .dir-content {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .dir-label {
    font-family: var(--font-mono, 'DM Mono', monospace);
    font-size: 10px;
    letter-spacing: 0.12em;
    color: var(--ink-4, #64748b);
    font-weight: 600;
  }

  .dir-value {
    font-size: 13px;
    color: var(--ink-3, #475569);
    line-height: 1.5;
  }

  .dir-link {
    font-size: 14px;
    font-weight: 600;
    color: var(--ink-1, #09090b);
    text-decoration: underline;
    text-underline-offset: 3px;
  }

  .dir-sub {
    font-size: 12px;
    color: var(--ink-4, #64748b);
  }

  .response-commitment {
    padding: 16px;
    background: var(--surface-1, #f8fafc);
    border: 1px solid var(--border-hairline, rgba(0, 0, 0, 0.08));
    border-radius: var(--radius-sm, 4px);
  }

  .commitment-title {
    font-family: var(--font-mono, 'DM Mono', monospace);
    font-size: 10px;
    letter-spacing: 0.12em;
    color: var(--ink-2, #1e293b);
    font-weight: 600;
    display: block;
    margin-bottom: 6px;
  }

  .commitment-desc {
    font-size: 12.5px;
    line-height: 1.5;
    color: var(--ink-3, #475569);
    margin: 0;
  }

  /* ── Form Card ───────────────────────────────────── */
  .contact-form-card {
    background: var(--ground, #ffffff);
    border: 1px solid var(--border-subtle, rgba(0, 0, 0, 0.12));
    border-radius: var(--radius-md, 6px);
    padding: 36px 32px;
    box-shadow: var(--shadow-sm, 0 1px 2px rgba(0, 0, 0, 0.04));
  }

  @media (max-width: 640px) {
    .contact-form-card {
      padding: 24px 18px;
    }
  }

  .form-header {
    margin-bottom: 28px;
  }

  .form-title {
    font-family: var(--font-display, 'Outfit', sans-serif);
    font-size: 24px;
    font-weight: 700;
    letter-spacing: -0.02em;
    color: var(--ink-1, #09090b);
    margin: 0 0 6px 0;
  }

  .form-sub {
    font-size: 13.5px;
    color: var(--ink-4, #64748b);
    margin: 0;
  }

  .error-alert {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 12px 16px;
    background: #fef2f2;
    border: 1px solid #fecaca;
    border-radius: var(--radius-sm, 4px);
    color: var(--color-error, #dc2626);
    font-size: 13px;
    margin-bottom: 24px;
  }

  .form-body {
    display: flex;
    flex-direction: column;
    gap: 22px;
  }

  .field-group {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .fields-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 16px;
  }

  @media (max-width: 640px) {
    .fields-row {
      grid-template-columns: 1fr;
    }
  }

  .field-label {
    display: flex;
    align-items: center;
    gap: 6px;
    font-family: var(--font-mono, 'DM Mono', monospace);
    font-size: 10.5px;
    letter-spacing: 0.1em;
    color: var(--ink-2, #1e293b);
    font-weight: 600;
  }

  .field-required {
    color: var(--color-error, #dc2626);
  }

  .field-optional {
    color: var(--ink-5, #94a3b8);
    font-weight: 400;
  }

  .category-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
    gap: 8px;
  }

  .category-option {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    padding: 10px 12px;
    background: var(--surface-1, #f8fafc);
    border: 1px solid var(--border-hairline, rgba(0, 0, 0, 0.08));
    border-radius: var(--radius-xs, 2px);
    cursor: pointer;
    text-align: left;
    transition: all var(--dur-short, 180ms) ease;
  }

  .category-option:hover {
    border-color: var(--border-active, rgba(0, 0, 0, 0.35));
    background: var(--surface-3, #f1f5f9);
  }

  .category-option.selected {
    background: var(--ink-1, #09090b);
    border-color: var(--ink-1, #09090b);
    color: #ffffff;
  }

  .cat-code {
    font-family: var(--font-mono, 'DM Mono', monospace);
    font-size: 8.5px;
    letter-spacing: 0.1em;
    color: var(--ink-4, #64748b);
    margin-bottom: 2px;
  }

  .category-option.selected .cat-code {
    color: var(--mono-400, #cbd5e1);
  }

  .cat-label {
    font-family: var(--font-body, 'Inter', sans-serif);
    font-size: 12px;
    font-weight: 500;
    color: var(--ink-1, #09090b);
  }

  .category-option.selected .cat-label {
    color: #ffffff;
  }

  .input-control,
  .textarea-control {
    width: 100%;
    padding: 10px 14px;
    background: var(--ground, #ffffff);
    border: 1px solid var(--border-subtle, rgba(0, 0, 0, 0.15));
    border-radius: var(--radius-xs, 2px);
    font-family: var(--font-body, 'Inter', sans-serif);
    font-size: 14px;
    color: var(--ink-1, #09090b);
    transition: border-color var(--dur-short, 180ms) ease, box-shadow var(--dur-short, 180ms) ease;
    box-sizing: border-box;
  }

  .input-control:focus,
  .textarea-control:focus {
    outline: none;
    border-color: var(--ink-1, #09090b);
    box-shadow: 0 0 0 2px rgba(9, 9, 11, 0.08);
  }

  .textarea-control {
    resize: vertical;
    line-height: 1.5;
  }

  .char-count {
    font-family: var(--font-mono, 'DM Mono', monospace);
    font-size: 10px;
    color: var(--ink-5, #94a3b8);
    text-align: right;
  }

  .form-actions {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-top: 8px;
    flex-wrap: wrap;
    gap: 14px;
  }

  .btn-submit {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 10px 22px;
    background: var(--ink-1, #09090b);
    color: #ffffff;
    font-family: var(--font-body, 'Inter', sans-serif);
    font-size: 14px;
    font-weight: 500;
    border: 1px solid var(--ink-1, #09090b);
    border-radius: var(--radius-xs, 2px);
    cursor: pointer;
    transition: all var(--dur-short, 180ms) ease;
  }

  .btn-submit:hover:not(:disabled) {
    background: #27272a;
    transform: translateY(-1px);
  }

  .btn-submit:disabled {
    opacity: 0.65;
    cursor: not-allowed;
  }

  .spinner {
    animation: spin 1s linear infinite;
  }

  @keyframes spin {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }

  .privacy-note {
    font-family: var(--font-mono, 'DM Mono', monospace);
    font-size: 10.5px;
    color: var(--ink-4, #64748b);
  }

  /* ── Success State ───────────────────────────────── */
  .success-state {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    padding: 48px 24px;
  }

  .success-icon-box {
    margin-bottom: 16px;
    color: var(--color-success, #059669);
  }

  .success-eyebrow {
    font-family: var(--font-mono, 'DM Mono', monospace);
    font-size: 10px;
    letter-spacing: 0.15em;
    color: var(--color-success, #059669);
    margin-bottom: 8px;
    font-weight: 600;
  }

  .success-title {
    font-family: var(--font-display, 'Outfit', sans-serif);
    font-size: 28px;
    font-weight: 700;
    color: var(--ink-1, #09090b);
    margin: 0 0 12px 0;
  }

  .success-desc {
    font-size: 14px;
    line-height: 1.6;
    color: var(--ink-3, #475569);
    max-width: 440px;
    margin: 0 0 20px 0;
  }

  .success-meta {
    font-family: var(--font-mono, 'DM Mono', monospace);
    font-size: 11px;
    color: var(--ink-4, #64748b);
    padding: 6px 12px;
    background: var(--surface-1, #f8fafc);
    border: 1px solid var(--border-hairline, rgba(0, 0, 0, 0.08));
    border-radius: var(--radius-xs, 2px);
    margin-bottom: 24px;
  }

  .btn-secondary {
    padding: 8px 18px;
    background: var(--surface-1, #f8fafc);
    border: 1px solid var(--border-subtle, rgba(0, 0, 0, 0.12));
    border-radius: var(--radius-xs, 2px);
    font-family: var(--font-body, 'Inter', sans-serif);
    font-size: 13px;
    font-weight: 500;
    color: var(--ink-1, #09090b);
    cursor: pointer;
    transition: all 150ms ease;
  }

  .btn-secondary:hover {
    background: var(--surface-3, #f1f5f9);
    border-color: var(--border-active, rgba(0, 0, 0, 0.35));
  }
</style>
