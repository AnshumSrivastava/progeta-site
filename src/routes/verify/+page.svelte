<script lang="ts">
  import SEO from "$lib/components/seo/SEO.svelte";
  import Icon from "$lib/components/ui/Icon.svelte";
  import { supabase, isSupabaseConfigured } from "$lib/supabase";

  let certId = $state("");
  let result = $state<{
    found: boolean;
    holder?: string;
    programme?: string;
    issued?: string;
    status?: string;
    id?: string;
  } | null>(null);
  let searching = $state(false);
  let copied = $state(false);

  function fillSample() {
    certId = "PGT-2026-CTI-0042";
  }

  async function copyCertId() {
    if (!result?.id || typeof navigator === "undefined") return;
    await navigator.clipboard?.writeText(result.id);
    copied = true;
    setTimeout(() => (copied = false), 1800);
  }

  async function handleSubmit(e: SubmitEvent) {
    e.preventDefault();
    const cleaned = certId.trim().toUpperCase();
    if (!cleaned) return;
    certId = cleaned;
    searching = true;
    result = null;

    try {
      if (isSupabaseConfigured && supabase) {
        const { data, error } = await supabase
          .from("certificates")
          .select("id, holder_name, programme, issued_at, status")
          .eq("id", cleaned)
          .maybeSingle();

        if (!error && data) {
          result = {
            found: true,
            id: data.id,
            holder: data.holder_name,
            programme: data.programme,
            issued: data.issued_at,
            status: data.status,
          };
          searching = false;
          return;
        }
      }
      result = { found: false };
    } catch {
      result = { found: false };
    } finally {
      searching = false;
    }
  }
</script>

<SEO
  title="Verify Certificate — Progeta Technologies"
  description="Verify a Progeta Technologies cryptographic credential by its unique PGT-ID."
  canonical="https://www.progeta.in/verify"
/>

<section class="verify" data-theme="light">
  <div class="verify-container">
    <span class="eyebrow mono">CREDENTIAL VERIFICATION</span>
    <h1 class="verify__heading">Verify a credential.</h1>
    <p class="verify__body">
      Enter the unique identifier printed on any Progeta Technologies
      certificate to verify its authenticity, programme scope, and status.
    </p>

    <form onsubmit={handleSubmit} class="verify__form">
      <div class="input-row">
        <div class="input-field">
          <label for="cert-id-input" class="input-label mono"
            >CREDENTIAL ID</label
          >
          <input
            id="cert-id-input"
            type="text"
            bind:value={certId}
            placeholder="PGT-2026-CTI-0042"
            class="cert-input mono"
            required
          />
        </div>
        <button type="submit" class="verify-submit-btn" disabled={searching}>
          <Icon
            name={searching ? "progress_activity" : "verified_user"}
            size={18}
          />
          <span>{searching ? "Verifying..." : "Verify"}</span>
        </button>
      </div>
      <button type="button" class="sample-btn mono" onclick={fillSample}>
        Preview sample format (PGT-2026-CTI-0042)
      </button>
    </form>

    {#if result}
      <div class="verify__result" class:found={result.found}>
        {#if result.found}
          <div class="seal-header">
            <svg class="seal-svg" viewBox="0 0 48 48" aria-hidden="true">
              <circle cx="24" cy="24" r="20" class="seal-ring" />
              <path d="M15 24.5l6 6 12-13" class="seal-check" />
            </svg>
            <div>
              <span class="verify__status valid mono">VERIFIED CREDENTIAL</span>
              <span class="cert-id-echo mono">{result.id}</span>
            </div>
            <button
              type="button"
              class="copy-btn mono"
              onclick={copyCertId}
              aria-label="Copy credential ID"
            >
              <Icon name={copied ? "check" : "content_copy"} size={15} />
              <span>{copied ? "Copied" : "Copy"}</span>
            </button>
          </div>
          <div class="detail-grid">
            <div class="verify__detail">
              <span class="verify__label mono">Holder</span>
              <span class="verify__value">{result.holder}</span>
            </div>
            <div class="verify__detail">
              <span class="verify__label mono">Programme</span>
              <span class="verify__value">{result.programme}</span>
            </div>
            <div class="verify__detail">
              <span class="verify__label mono">Issued</span>
              <span class="verify__value">{result.issued}</span>
            </div>
          </div>
        {:else}
          <div class="notfound-header">
            <Icon name="error_outline" size={20} />
            <span class="verify__status invalid mono">RECORD NOT FOUND</span>
          </div>
          <p class="verify__notfound-text">
            No active credential matched <strong>{certId}</strong>. Confirm the
            exact identifier or contact
            <a href="mailto:hello@progeta.in" class="support-link"
              >hello@progeta.in</a
            > for registry assistance.
          </p>
        {/if}
      </div>
    {/if}
  </div>
</section>

<style>
  .verify {
    min-height: 100dvh;
    display: flex;
    align-items: center;
    padding: clamp(6.5rem, 10vw, 8.5rem) 1.5rem 5rem;
    background: var(--ground, #ffffff);
  }

  .verify-container {
    max-width: 680px;
    width: 100%;
    margin: 0 auto;
  }

  .verify__heading {
    margin: 0.75rem 0 1rem;
    font-size: clamp(2.25rem, 4.5vw, 3.5rem);
  }

  .verify__body {
    color: var(--ink-3);
    font-size: 1.05rem;
    line-height: 1.65;
    margin-bottom: 2.25rem;
  }

  .verify__form {
    margin-bottom: 2rem;
  }

  .input-row {
    display: flex;
    gap: 0.75rem;
    align-items: flex-end;
    flex-wrap: wrap;
  }

  .input-field {
    flex: 1;
    min-width: 240px;
    display: flex;
    flex-direction: column;
    gap: 0.4rem;
  }

  .input-label {
    font-size: 11px;
    color: var(--ink-4);
  }

  .cert-input {
    height: 48px;
    padding: 0 1rem;
    border-radius: 10px;
    border: 1px solid var(--border-subtle, rgba(0, 0, 0, 0.14));
    background: var(--surface-1, #f8fafc);
    color: var(--ink-1);
    font-size: 14px;
    letter-spacing: 0.06em;
    text-transform: uppercase;
  }

  .cert-input:focus {
    outline: none;
    border-color: var(--ink-1);
    background: var(--ground);
  }

  .verify-submit-btn {
    height: 48px;
    padding: 0 1.5rem;
    border-radius: 10px;
    border: none;
    background: var(--ink-1, #09090b);
    color: var(--ground, #ffffff);
    font-weight: 600;
    font-size: 14px;
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    cursor: pointer;
  }

  .sample-btn {
    margin-top: 0.75rem;
    background: transparent;
    border: none;
    padding: 0.35rem 0;
    font-size: 11px;
    color: var(--ink-4);
    cursor: pointer;
    text-decoration: underline;
  }

  .verify__result {
    padding: 1.75rem;
    border-radius: 14px;
    border: 1px solid var(--border-subtle);
    border-left: 3px solid var(--color-error, #dc2626);
    background: var(--surface-1, #f8fafc);
  }

  .verify__result.found {
    border-left-color: var(--color-success, #059669);
    background: var(--ground, #ffffff);
  }

  .seal-header {
    display: flex;
    align-items: center;
    gap: 1rem;
    margin-bottom: 1.5rem;
    flex-wrap: wrap;
  }

  .seal-svg {
    width: 44px;
    height: 44px;
    flex-shrink: 0;
  }

  .seal-ring {
    fill: none;
    stroke: var(--color-success, #059669);
    stroke-width: 2;
    stroke-dasharray: 126;
    stroke-dashoffset: 0;
    animation: sealDraw 0.65s cubic-bezier(0.16, 1, 0.3, 1);
  }

  .seal-check {
    fill: none;
    stroke: var(--color-success, #059669);
    stroke-width: 2.2;
    stroke-linecap: round;
    stroke-linejoin: round;
    stroke-dasharray: 32;
    stroke-dashoffset: 0;
    animation: sealCheck 0.4s 0.2s cubic-bezier(0.16, 1, 0.3, 1) both;
  }

  @keyframes sealDraw {
    from {
      stroke-dashoffset: 126;
    }
    to {
      stroke-dashoffset: 0;
    }
  }

  @keyframes sealCheck {
    from {
      stroke-dashoffset: 32;
    }
    to {
      stroke-dashoffset: 0;
    }
  }

  .copy-btn {
    margin-left: auto;
    min-height: 36px;
    padding: 0.35rem 0.75rem;
    border-radius: 8px;
    border: 1px solid var(--border-subtle);
    background: transparent;
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
    font-size: 11px;
    cursor: pointer;
  }

  .notfound-header {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    color: var(--color-error, #dc2626);
    margin-bottom: 0.75rem;
  }

  .verify__status {
    display: block;
    font-size: 11px;
    font-weight: 600;
  }

  .verify__status.valid {
    color: var(--color-success, #059669);
  }
  .verify__status.invalid {
    color: var(--color-error, #dc2626);
  }

  .cert-id-echo {
    font-size: 12px;
    color: var(--ink-4);
  }

  .detail-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
    gap: 1.25rem;
  }

  .verify__label {
    display: block;
    font-size: 10px;
    color: var(--ink-4);
    margin-bottom: 0.25rem;
  }

  .verify__value {
    font-weight: 500;
    color: var(--ink-1);
  }

  .verify__notfound-text {
    color: var(--ink-3);
    font-size: 0.95rem;
    line-height: 1.6;
    margin: 0;
  }

  .support-link {
    color: var(--ink-1);
    text-decoration: underline;
  }
</style>
