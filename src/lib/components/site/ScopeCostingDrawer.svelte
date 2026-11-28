<script lang="ts">
  import Icon from "$lib/components/ui/Icon.svelte";
  import { goto } from "$app/navigation";
  import { fade, fly } from "svelte/transition";
  import { cubicOut } from "svelte/easing";

  export type CostingTrack = "dpdp" | "ai-cybersecurity";

  let {
    open = $bindable(false),
    track = $bindable<CostingTrack>("dpdp"),
  }: {
    open: boolean;
    track: CostingTrack;
  } = $props();

  // DPDP Corporate state
  let dpdpScale = $state("30–100 Staff");
  let dpdpFormat = $state("Technical Workshop (1–2 Days)");
  let dpdpFocus = $state("Data Fiduciary & Consent Architecture");

  // AI Cybersecurity College state
  let collegeScale = $state("120–240 Students");
  let collegeFormat = $state("5-Day Lab Bootcamp");
  let collegeFocus = $state("LLM Threat Modelling & Prompt Security");

  const dpdpScales = ["Up to 30 Leads", "30–100 Staff", "100+ Enterprise"];
  const dpdpFormats = [
    "Executive Briefing (Half-Day)",
    "Technical Workshop (1–2 Days)",
    "Multi-Department Audit + Drills",
  ];
  const dpdpFocuses = [
    "Data Fiduciary & Consent Architecture",
    "Engineering Privacy-by-Design",
    "Breach Response Tabletop Drills",
  ];

  const collegeScales = [
    "60 Students (1 Batch)",
    "120–240 Students",
    "Campus-Wide (300+)",
  ];
  const collegeFormats = [
    "2-Day Campus Intensive",
    "5-Day Lab Bootcamp",
    "Semester-Aligned Readiness",
  ];
  const collegeFocuses = [
    "LLM Threat Modelling & Prompt Security",
    "Adversarial ML & Model Hardening",
    "AI-Augmented SOC Triage",
  ];

  let scopeSummary = $derived(
    track === "dpdp"
      ? `DPDP Corporate Session · Scale: ${dpdpScale} · Format: ${dpdpFormat} · Priority: ${dpdpFocus}`
      : `AI Cybersecurity for Colleges · Batch: ${collegeScale} · Format: ${collegeFormat} · Priority: ${collegeFocus}`,
  );

  let dialogEl = $state<HTMLElement | null>(null);
  let previousFocus: HTMLElement | null = null;
  let prefersReduced = $state(false);

  $effect(() => {
    if (typeof window !== "undefined") {
      prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    }
  });

  $effect(() => {
    if (typeof document === "undefined") return;
    if (open) {
      previousFocus = document.activeElement as HTMLElement | null;
      document.body.style.overflow = "hidden";
      requestAnimationFrame(() => dialogEl?.focus());
    } else {
      document.body.style.overflow = "";
      if (previousFocus) {
        requestAnimationFrame(() => previousFocus?.focus());
        previousFocus = null;
      }
    }
    return () => {
      document.body.style.overflow = "";
    };
  });

  function closeDrawer() {
    open = false;
  }

  function handleKeydown(e: KeyboardEvent) {
    if (!open) return;
    if (e.key === "Escape") {
      closeDrawer();
      return;
    }
    if (e.key === "Tab" && dialogEl) {
      const focusable = Array.from(
        dialogEl.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((el) => el.offsetParent !== null);

      if (focusable.length === 0) {
        e.preventDefault();
        dialogEl.focus();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;

      if (e.shiftKey) {
        if (active === first || active === dialogEl) {
          e.preventDefault();
          last.focus();
        }
      } else if (active === last) {
        e.preventDefault();
        first.focus();
      }
    }
  }

  function proceedToContact() {
    const encodedScope = encodeURIComponent(scopeSummary);
    const subject = track === "dpdp" ? "dpdp" : "ai-cybersecurity";
    open = false;
    goto(`/contact?subject=${subject}&scope=${encodedScope}`);
  }
</script>

<svelte:window onkeydown={handleKeydown} />

{#if open}
  <!-- svelte-ignore a11y_click_events_have_key_events -->
  <!-- svelte-ignore a11y_no_static_element_interactions -->
  <div
    class="scope-backdrop"
    transition:fade={{ duration: prefersReduced ? 0 : 180 }}
    onclick={closeDrawer}
  >
    <div
      bind:this={dialogEl}
      class="scope-dialog"
      role="dialog"
      aria-modal="true"
      aria-labelledby="scope-dialog-title"
      tabindex="-1"
      data-lenis-prevent
      transition:fly={{ y: prefersReduced ? 0 : 20, duration: prefersReduced ? 0 : 240, easing: cubicOut }}
      onclick={(e) => e.stopPropagation()}
    >
      <div class="scope-header">
        <div>
          <span class="scope-kicker mono">
            {track === "dpdp" ? "CORPORATE COMPLIANCE · SCOPE" : "CAMPUS INTENSIVE · SCOPE"}
          </span>
          <h2 id="scope-dialog-title" class="scope-title">
            {track === "dpdp"
              ? "DPDP Compliance Session Estimator"
              : "AI Cybersecurity Campus Estimator"}
          </h2>
        </div>
        <button
          type="button"
          class="scope-close-btn"
          onclick={closeDrawer}
          aria-label="Close scope estimator"
        >
          <Icon name="close" size={20} />
        </button>
      </div>

      <div class="scope-track-switch" role="tablist" aria-label="Select programme">
        <button
          type="button"
          role="tab"
          aria-selected={track === "dpdp"}
          class="track-switch-btn"
          class:active={track === "dpdp"}
          onclick={() => (track = "dpdp")}
        >
          <Icon name="verified_user" size={16} />
          <span>DPDP Corporate</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={track === "ai-cybersecurity"}
          class="track-switch-btn"
          class:active={track === "ai-cybersecurity"}
          onclick={() => (track = "ai-cybersecurity")}
        >
          <Icon name="school" size={16} />
          <span>AI Cybersecurity Colleges</span>
        </button>
      </div>

      {#if track === "dpdp"}
        <div class="scope-body">
          <div class="scope-group">
            <span class="group-label mono" id="dpdp-scale-lbl">01 · PARTICIPANT SCALE</span>
            <div class="option-grid" role="radiogroup" aria-labelledby="dpdp-scale-lbl">
              {#each dpdpScales as item}
                <button
                  type="button"
                  role="radio"
                  aria-checked={dpdpScale === item}
                  class="option-chip"
                  class:selected={dpdpScale === item}
                  onclick={() => (dpdpScale = item)}
                >
                  {item}
                </button>
              {/each}
            </div>
          </div>

          <div class="scope-group">
            <span class="group-label mono" id="dpdp-fmt-lbl">02 · SESSION FORMAT</span>
            <div class="option-grid" role="radiogroup" aria-labelledby="dpdp-fmt-lbl">
              {#each dpdpFormats as item}
                <button
                  type="button"
                  role="radio"
                  aria-checked={dpdpFormat === item}
                  class="option-chip"
                  class:selected={dpdpFormat === item}
                  onclick={() => (dpdpFormat = item)}
                >
                  {item}
                </button>
              {/each}
            </div>
          </div>

          <div class="scope-group">
            <span class="group-label mono" id="dpdp-focus-lbl">03 · PRIMARY FOCUS</span>
            <div class="option-grid" role="radiogroup" aria-labelledby="dpdp-focus-lbl">
              {#each dpdpFocuses as item}
                <button
                  type="button"
                  role="radio"
                  aria-checked={dpdpFocus === item}
                  class="option-chip"
                  class:selected={dpdpFocus === item}
                  onclick={() => (dpdpFocus = item)}
                >
                  {item}
                </button>
              {/each}
            </div>
          </div>
        </div>
      {:else}
        <div class="scope-body">
          <div class="scope-group">
            <span class="group-label mono" id="college-scale-lbl">01 · CAMPUS COHORT SIZE</span>
            <div class="option-grid" role="radiogroup" aria-labelledby="college-scale-lbl">
              {#each collegeScales as item}
                <button
                  type="button"
                  role="radio"
                  aria-checked={collegeScale === item}
                  class="option-chip"
                  class:selected={collegeScale === item}
                  onclick={() => (collegeScale = item)}
                >
                  {item}
                </button>
              {/each}
            </div>
          </div>

          <div class="scope-group">
            <span class="group-label mono" id="college-fmt-lbl">02 · DELIVERY FORMAT</span>
            <div class="option-grid" role="radiogroup" aria-labelledby="college-fmt-lbl">
              {#each collegeFormats as item}
                <button
                  type="button"
                  role="radio"
                  aria-checked={collegeFormat === item}
                  class="option-chip"
                  class:selected={collegeFormat === item}
                  onclick={() => (collegeFormat = item)}
                >
                  {item}
                </button>
              {/each}
            </div>
          </div>

          <div class="scope-group">
            <span class="group-label mono" id="college-focus-lbl">03 · LAB CONCENTRATION</span>
            <div class="option-grid" role="radiogroup" aria-labelledby="college-focus-lbl">
              {#each collegeFocuses as item}
                <button
                  type="button"
                  role="radio"
                  aria-checked={collegeFocus === item}
                  class="option-chip"
                  class:selected={collegeFocus === item}
                  onclick={() => (collegeFocus = item)}
                >
                  {item}
                </button>
              {/each}
            </div>
          </div>
        </div>
      {/if}

      <div class="scope-preview">
        <span class="preview-label mono">PRE-FILLED INQUIRY BRIEF</span>
        <p class="preview-text">{scopeSummary}</p>
      </div>

      <div class="scope-footer">
        <span class="costing-note mono">CUSTOM INSTITUTIONAL COSTING</span>
        <button type="button" class="proceed-btn" onclick={proceedToContact}>
          <span>Contact for Costing</span>
          <Icon name="arrow_forward" size={18} />
        </button>
      </div>
    </div>
  </div>
{/if}

<style>
  .scope-backdrop {
    position: fixed;
    inset: 0;
    z-index: 1200;
    background: rgba(9, 9, 11, 0.72);
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 1.25rem;
  }

  .scope-dialog {
    width: 100%;
    max-width: 640px;
    max-height: 90dvh;
    overflow-y: auto;
    background: #ffffff;
    color: #09090b;
    border: 1px solid #e4e4e7;
    border-radius: 16px;
    padding: 1.75rem;
    box-shadow: 0 28px 64px rgba(0, 0, 0, 0.28);
    display: flex;
    flex-direction: column;
    gap: 1.25rem;
  }

  .scope-header {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 1rem;
  }

  .scope-kicker {
    display: block;
    font-size: 0.72rem;
    letter-spacing: 0.1em;
    color: #52525b;
    margin-bottom: 0.35rem;
  }

  .scope-title {
    margin: 0;
    font-family: var(--font-display, "Outfit", sans-serif);
    font-size: 1.45rem;
    font-weight: 700;
    letter-spacing: -0.02em;
    line-height: 1.2;
  }

  .scope-close-btn {
    min-width: 44px;
    min-height: 44px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    border-radius: 9999px;
    border: 1px solid #e4e4e7;
    background: #fafafa;
    color: #09090b;
    cursor: pointer;
    transition: background-color 0.2s ease, border-color 0.2s ease;
  }

  .scope-close-btn:hover {
    background: #f4f4f5;
    border-color: #a1a1aa;
  }

  .scope-track-switch {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 0.5rem;
    background: #f4f4f5;
    padding: 0.3rem;
    border-radius: 10px;
  }

  .track-switch-btn {
    min-height: 44px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.45rem;
    border: none;
    border-radius: 8px;
    background: transparent;
    color: #52525b;
    font-weight: 600;
    font-size: 0.875rem;
    cursor: pointer;
    transition: background-color 0.2s ease, color 0.2s ease;
  }

  .track-switch-btn.active {
    background: #09090b;
    color: #ffffff;
  }

  .scope-body {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }

  .scope-group {
    display: flex;
    flex-direction: column;
    gap: 0.45rem;
  }

  .group-label {
    font-size: 0.72rem;
    letter-spacing: 0.08em;
    color: #52525b;
  }

  .option-grid {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
  }

  .option-chip {
    min-height: 44px;
    padding: 0.5rem 0.9rem;
    border-radius: 8px;
    border: 1px solid #e4e4e7;
    background: #fafafa;
    color: #18181b;
    font-size: 0.85rem;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.18s ease;
  }

  .option-chip:hover {
    border-color: #71717a;
  }

  .option-chip.selected {
    background: #09090b;
    color: #ffffff;
    border-color: #09090b;
  }

  .scope-preview {
    background: #f8fafc;
    border: 1px solid #e2e8f0;
    border-radius: 10px;
    padding: 0.9rem 1rem;
  }

  .preview-label {
    display: block;
    font-size: 0.68rem;
    letter-spacing: 0.08em;
    color: #64748b;
    margin-bottom: 0.3rem;
  }

  .preview-text {
    margin: 0;
    font-size: 0.875rem;
    color: #0f172a;
    line-height: 1.5;
  }

  .scope-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    padding-top: 0.5rem;
    border-top: 1px solid #e4e4e7;
    flex-wrap: wrap;
  }

  .costing-note {
    font-size: 0.72rem;
    letter-spacing: 0.08em;
    color: #52525b;
  }

  .proceed-btn {
    min-height: 44px;
    padding: 0.65rem 1.25rem;
    border-radius: 9999px;
    border: none;
    background: #09090b;
    color: #ffffff;
    font-weight: 600;
    font-size: 0.9rem;
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    cursor: pointer;
    transition: transform 0.2s ease, opacity 0.2s ease;
  }

  .proceed-btn:hover {
    transform: translateY(-1px);
    opacity: 0.92;
  }
</style>
