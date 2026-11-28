<script lang="ts">
  import SEO from "$lib/components/seo/SEO.svelte";
  import Icon from "$lib/components/ui/Icon.svelte";

  const policies = [
    {
      code: "01",
      title: "Privacy Policy",
      description: "How Progeta Technologies handles personal data, local-first storage guarantees, and zero behavioral tracking.",
      href: "/legal/privacy-policy"
    },
    {
      code: "02",
      title: "Terms of Service",
      description: "Terms governing access to LaunchPad programmes, SelfOS software, and institutional briefings.",
      href: "/legal/terms-of-service"
    },
    {
      code: "03",
      title: "Cookie Policy",
      description: "Minimal session-only cookies used strictly for authenticated workspaces and security.",
      href: "/legal/cookie-policy"
    },
    {
      code: "04",
      title: "Disclaimer",
      description: "Scope of educational simulations, security research ethics, and institutional advisories.",
      href: "/legal/disclaimer"
    }
  ];
</script>

<SEO
  title="Legal & Governance — Progeta Technologies"
  description="Privacy policy, terms of service, cookie policy, and operational disclaimers for Progeta Technologies."
  canonical="https://www.progeta.in/legal"
/>

<header class="legal-header">
  <span class="legal-eyebrow">INSTITUTIONAL GOVERNANCE</span>
  <h1 class="legal-title">Legal & Policies</h1>
  <p class="legal-last-updated">Progeta Technologies · Registered in India</p>
</header>

<div class="legal-index-list">
  {#each policies as policy}
    <a href={policy.href} class="legal-index-row">
      <span class="policy-code mono">{policy.code}</span>
      <div class="policy-body">
        <h2 class="policy-title">{policy.title}</h2>
        <p class="policy-desc">{policy.description}</p>
      </div>
      <Icon name="arrow_forward" size={18} />
    </a>
  {/each}
</div>

<style>
  .legal-index-list {
    display: flex;
    flex-direction: column;
    border-top: 1px solid var(--border-subtle, rgba(0, 0, 0, 0.12));
  }

  .legal-index-row {
    display: grid;
    grid-template-columns: 40px 1fr auto;
    align-items: center;
    gap: 1.25rem;
    padding: 1.5rem 0.5rem;
    border-bottom: 1px solid var(--border-subtle, rgba(0, 0, 0, 0.12));
    text-decoration: none;
    color: var(--ink-1);
    transition: transform var(--dur-micro, 160ms) var(--ease-editorial, ease), border-color var(--dur-micro, 160ms) ease;
  }

  .legal-index-row:hover {
    transform: translateX(6px);
    border-bottom-color: var(--ink-1);
  }

  .policy-code {
    font-size: 12px;
    color: var(--ink-4);
  }

  .policy-title {
    font-family: var(--font-display);
    font-size: 1.25rem;
    font-weight: 600;
    margin: 0 0 0.25rem;
  }

  .policy-desc {
    font-size: 0.92rem;
    color: var(--ink-3);
    margin: 0;
  }
</style>
