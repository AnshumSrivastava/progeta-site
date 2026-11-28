<script lang="ts">
  import SEO from "$lib/components/seo/SEO.svelte";
  import Icon from "$lib/components/ui/Icon.svelte";
  import { allModules } from "$lib/content/modules";

  let typeFilter = $state("all");
  let categoryFilter = $state("all");

  const techCategories = ["Offensive Security", "GRC & Strategy", "Future Tech & AI"];
  const profCategories = ["Communication", "Management & Business", "EQ & Leadership"];

  let visibleCategories = $derived(
    typeFilter === "Soft Skills"
      ? profCategories
      : typeFilter === "Technical"
        ? techCategories
        : []
  );

  let filteredModules = $derived(
    allModules.filter((m) => {
      const matchesType = typeFilter === "all" || m.type === typeFilter;
      const matchesCat = categoryFilter === "all" || (m.category && m.category === categoryFilter);
      return matchesType && matchesCat;
    })
  );

  function setType(t: string) {
    typeFilter = t;
    categoryFilter = "all";
  }

  function setCat(c: string) {
    categoryFilter = c;
  }

  function getLink(mod: { id: string | number; type?: string }) {
    return `/modules/${mod.type === "Technical" ? "technical" : "soft_skills"}/${mod.id}`;
  }

  let techCount = $derived(allModules.filter((m) => m.type === "Technical").length);
  let profCount = $derived(allModules.filter((m) => m.type === "Soft Skills").length);
</script>

<SEO
  title="Curriculum Modules — Progeta Technologies"
  description="The complete Progeta Technologies LaunchPad curriculum across technical security and professional engineering modules."
  canonical="https://www.progeta.in/modules"
/>

<div class="archive-container" data-theme="light">
  <header class="archive-header">
    <div class="header-meta mono">
      <Icon name="grid_view" size={16} />
      <span>CURRICULUM INDEX</span>
    </div>

    <h1 class="archive-title">Knowledge Archives.</h1>

    <div class="archive-stats mono">
      <span>{techCount} Technical Modules</span>
      <span>·</span>
      <span>{profCount} Professional Modules</span>
    </div>
  </header>

  <section class="archive-body">
    <div class="filter-console">
      <div class="filter-group">
        <span class="filter-label mono">TYPE</span>
        <button type="button" class="filter-btn mono" class:active={typeFilter === "all"} onclick={() => setType("all")}>All</button>
        <button type="button" class="filter-btn mono" class:active={typeFilter === "Technical"} onclick={() => setType("Technical")}>Technical</button>
        <button type="button" class="filter-btn mono" class:active={typeFilter === "Soft Skills"} onclick={() => setType("Soft Skills")}>Professional</button>
      </div>

      {#if visibleCategories.length > 0}
        <div class="filter-group">
          <span class="filter-label mono">CATEGORY</span>
          <button type="button" class="filter-btn mono" class:active={categoryFilter === "all"} onclick={() => setCat("all")}>All</button>
          {#each visibleCategories as cat}
            <button type="button" class="filter-btn mono" class:active={categoryFilter === cat} onclick={() => setCat(cat)}>{cat}</button>
          {/each}
        </div>
      {/if}
    </div>

    <div class="data-grid">
      {#each filteredModules as mod (mod.id + (mod.type ?? ""))}
        <a href={getLink(mod)} class="data-card">
          <div class="card-header">
            <span class="card-id mono">#{mod.id}</span>
            <span class="card-type mono">
              <Icon name="terminal" size={14} />
              <span>{mod.type}</span>
            </span>
          </div>
          <h2 class="card-title">{mod.title}</h2>
          {#if mod.goal}
            <p class="card-desc">{mod.goal}</p>
          {/if}
          <div class="card-footer mono">
            <Icon name="layers" size={14} />
            <span>{mod.category || "Core"}</span>
          </div>
        </a>
      {/each}
    </div>

    {#if filteredModules.length === 0}
      <div class="empty-state">
        <p class="mono">No modules match the active filters.</p>
        <button
          type="button"
          class="clear-btn mono"
          onclick={() => {
            typeFilter = "all";
            categoryFilter = "all";
          }}
        >
          Reset Filters
        </button>
      </div>
    {/if}
  </section>
</div>

<style>
  .archive-container {
    max-width: var(--w-wide, 1140px);
    margin: 0 auto;
    padding: clamp(6.5rem, 10vw, 8.5rem) 1.5rem 5rem;
    background: var(--ground, #ffffff);
    color: var(--ink-1, #09090b);
  }

  .archive-header {
    margin-bottom: 3rem;
    padding-bottom: 2rem;
    border-bottom: 1px solid var(--border-subtle, rgba(0, 0, 0, 0.12));
  }

  .header-meta {
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
    font-size: 11px;
    color: var(--ink-4);
    margin-bottom: 1rem;
  }

  .archive-title {
    font-family: var(--font-display);
    font-size: clamp(2.25rem, 6.5vw, 5.25rem);
    font-weight: 600;
    line-height: 1.06;
    letter-spacing: -0.035em;
    margin: 0 0 1.25rem;
  }

  .archive-stats {
    display: flex;
    gap: 0.75rem;
    flex-wrap: wrap;
    font-size: 11.5px;
    color: var(--ink-3);
  }

  .filter-console {
    display: flex;
    flex-direction: column;
    gap: 0.85rem;
    margin-bottom: 2.5rem;
  }

  .filter-group {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    flex-wrap: wrap;
  }

  .filter-label {
    font-size: 10.5px;
    color: var(--ink-4);
    margin-right: 0.35rem;
  }

  .filter-btn {
    min-height: 44px;
    padding: 0 1rem;
    border-radius: 9999px;
    border: 1px solid var(--border-subtle, rgba(0, 0, 0, 0.12));
    background: var(--ground, #ffffff);
    color: var(--ink-3);
    font-size: 11.5px;
    cursor: pointer;
    transition: background-color 0.18s ease, color 0.18s ease, border-color 0.18s ease;
  }

  .filter-btn.active {
    background: var(--ink-1, #09090b);
    color: var(--ground, #ffffff);
    border-color: var(--ink-1, #09090b);
  }

  .data-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(min(100%, 310px), 1fr));
    gap: 1.25rem;
  }

  .data-card {
    display: flex;
    flex-direction: column;
    padding: 1.5rem;
    border-radius: 14px;
    border: 1px solid var(--border-subtle, rgba(0, 0, 0, 0.12));
    background: var(--surface-2, #ffffff);
    text-decoration: none;
    color: var(--ink-1);
    transition: border-color 0.18s ease, transform 0.18s ease;
  }

  .data-card:hover {
    border-color: var(--ink-1);
    transform: translateY(-2px);
  }

  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 11px;
    color: var(--ink-4);
    margin-bottom: 0.85rem;
  }

  .card-type {
    display: inline-flex;
    align-items: center;
    gap: 0.3rem;
  }

  .card-title {
    font-size: 1.15rem;
    font-weight: 600;
    margin: 0 0 0.65rem;
  }

  .card-desc {
    font-size: 0.9rem;
    line-height: 1.55;
    color: var(--ink-3);
    margin: 0 0 1.25rem;
    flex: 1;
  }

  .card-footer {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    font-size: 11px;
    color: var(--ink-4);
    padding-top: 0.85rem;
    border-top: 1px solid var(--border-hairline);
  }

  .empty-state {
    text-align: center;
    padding: 4rem 1rem;
  }

  .clear-btn {
    margin-top: 1rem;
    min-height: 44px;
    padding: 0 1.25rem;
    border-radius: 9999px;
    border: 1px solid var(--ink-1);
    background: transparent;
    cursor: pointer;
  }
</style>
