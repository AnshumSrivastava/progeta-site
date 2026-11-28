<script lang="ts">
  let { children } = $props();
</script>

<div class="legal-layout" data-theme="light">
  <article class="legal-content">
    <div class="container--legal">
      {@render children?.()}
    </div>
  </article>
</div>

<style>
  .legal-layout {
    min-height: 100dvh;
    background: var(--ground, #ffffff);
    color: var(--ink-1, #09090b);
    position: relative;
  }

  .legal-content {
    padding-top: clamp(6.5rem, 10vw, 8.5rem);
    padding-bottom: clamp(4rem, 8vw, 6rem);
  }

  :global(.container--legal) {
    max-width: 800px;
    margin: 0 auto;
    padding: 0 var(--sp-6, 24px);
  }

  :global(.legal-header) {
    margin-bottom: var(--sp-8, 48px);
    border-bottom: 1px solid var(--border-subtle, rgba(0, 0, 0, 0.12));
    padding-bottom: var(--sp-6, 32px);
  }

  :global(.legal-eyebrow) {
    font-family: var(--font-mono);
    font-size: var(--text-xs);
    letter-spacing: var(--tracking-widest, 0.14em);
    color: var(--ink-4);
    text-transform: uppercase;
    display: block;
    margin-bottom: var(--sp-3);
  }

  :global(.legal-title) {
    font-family: var(--font-display);
    font-size: clamp(32px, 5vw, 48px);
    font-weight: 600;
    color: var(--ink-1);
    line-height: 1.1;
    letter-spacing: -0.025em;
    margin-bottom: var(--sp-2);
  }

  :global(.legal-last-updated) {
    font-family: var(--font-mono);
    font-size: var(--text-xs);
    color: var(--ink-4);
  }

  :global(.legal-prose) {
    font-family: var(--font-body);
    font-size: 16px;
    line-height: 1.75;
    color: var(--ink-2);
  }

  :global(.legal-prose h2) {
    font-family: var(--font-display);
    font-size: 22px;
    color: var(--ink-1);
    margin: var(--sp-7, 48px) 0 var(--sp-3, 12px);
    font-weight: 600;
  }

  :global(.legal-prose h3) {
    font-family: var(--font-display);
    font-size: 18px;
    color: var(--ink-1);
    margin: var(--sp-6, 32px) 0 var(--sp-2, 8px);
    font-weight: 600;
  }

  :global(.legal-prose p),
  :global(.legal-prose li) {
    color: var(--ink-3);
    margin-bottom: var(--sp-4, 16px);
  }

  :global(.legal-prose ul) {
    padding-left: 1.25rem;
    list-style: disc;
    margin-bottom: var(--sp-4, 16px);
  }
</style>
