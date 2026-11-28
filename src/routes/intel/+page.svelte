<script lang="ts">
  import SEO from "$lib/components/seo/SEO.svelte";
  import Icon from "$lib/components/ui/Icon.svelte";
  import { intelArticles } from "$lib/content/articles";

  let selectedCategory = $state("all");

  let filteredArticles = $derived(
    selectedCategory === "all"
      ? intelArticles
      : intelArticles.filter((a) => a.category.toLowerCase() === selectedCategory.toLowerCase())
  );
</script>

<SEO
  title="Intel — Progeta Technologies"
  description="Insights, briefings, and architectural analyses from Progeta Technologies. No fluff. No clickbait."
/>

<div class="intel-page" data-theme="light">
  <!-- ─── HERO SECTION ─────────────────────────────────── -->
  <section class="intel-hero" data-theme="light">
    <div class="content-container">
      <span class="meta-tag">INTEL · INSIGHTS & BRIEFINGS</span>

      <h1 class="hero-title">
        Rigorous thinking on systems,<br />
        <span class="emphasis">capability, and sovereignty.</span>
      </h1>

      <p class="hero-lead">
        Insights, articles, and operational resources from Progeta Technologies.
        No fluff. No clickbait. Just what we have learned and what we think is worth sharing.
      </p>

      <!-- Category Filter Tabs -->
      <div class="filter-bar">
        {#each [
          { id: "all", label: "All Briefings" },
          { id: "education", label: "Education & Capability" },
          { id: "systems", label: "Systems Architecture" },
          { id: "operations", label: "Defensive Operations" },
          { id: "philosophy", label: "Philosophy & Culture" }
        ] as tab}
          <button
            type="button"
            class="filter-btn {selectedCategory === tab.id ? 'active' : ''}"
            onclick={() => (selectedCategory = tab.id)}
          >
            {tab.label}
          </button>
        {/each}
      </div>
    </div>
  </section>

  <!-- ─── ARTICLES LISTING ─────────────────────────────── -->
  <section class="articles-section" data-theme="light">
    <div class="content-container">
      <div class="articles-grid">
        {#each filteredArticles as art}
          <article class="article-card {art.featured ? 'is-featured' : ''}">
            <div class="card-meta-top">
              <span class="art-category">{art.category}</span>
              <div class="meta-right">
                <span class="meta-item">
                  <Icon name="calendar_today" size={14} />
                  <span>{art.date}</span>
                </span>
                <span class="meta-item">
                  <Icon name="schedule" size={14} />
                  <span>{art.readTime}</span>
                </span>
              </div>
            </div>

            <h2 class="art-title">
              <a href="/intel/{art.id}" class="title-link">
                {art.title}
              </a>
            </h2>

            <p class="art-summary">{art.summary}</p>

            <div class="card-footer">
              <span class="art-author">By {art.author}</span>
              <a href="/intel/{art.id}" class="read-more-btn">
                <span>Read Briefing</span>
                <Icon name="arrow_outward" size={16} />
              </a>
            </div>
          </article>
        {/each}
      </div>
    </div>
  </section>

  <!-- ─── SUBMISSION / EDITORIAL INVITATION ─────────────── -->
  <section class="editorial-invite-section" data-theme="light">
    <div class="content-container invite-card">
      <div class="invite-inner">
        <div>
          <span class="meta-tag">PRACTITIONER CONTRIBUTIONS</span>
          <h3 class="invite-title">Are you working on hard engineering or operational problems?</h3>
          <p class="invite-desc">
            We publish peer-reviewed writeups from members of InnerCircle and external operational researchers.
            Submissions must be grounded in real production findings or live lab environments.
          </p>
        </div>
        <a href="/contact?subject=Intel%20Contribution" class="btn-primary">
          <span>Submit a Briefing</span>
          <Icon name="arrow_forward" size={16} />
        </a>
      </div>
    </div>
  </section>
</div>

<style>
  .intel-page {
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
  .intel-hero {
    padding: clamp(6.5rem, 10vw, 8.5rem) 0 3rem;
    border-bottom: 1px solid rgba(0, 0, 0, 0.07);
    background: #ffffff;
  }

  .hero-title {
    font-size: clamp(2.4rem, 5vw, 4.25rem);
    font-weight: 700;
    letter-spacing: -0.035em;
    line-height: 1.1;
    color: #09090b;
    max-width: 900px;
    margin: 0 0 1.5rem;
  }

  .hero-title .emphasis {
    color: #475569;
    font-weight: 600;
  }

  .hero-lead {
    font-size: clamp(1.15rem, 2vw, 1.35rem);
    line-height: 1.6;
    color: #475569;
    max-width: 820px;
    margin: 0 0 3rem;
  }

  /* ─── FILTER TABS ─── */
  .filter-bar {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
  }

  .filter-btn {
    background: #f8fafc;
    border: 1px solid rgba(0, 0, 0, 0.08);
    color: #64748b;
    font-size: 0.85rem;
    font-weight: 600;
    padding: 0.5rem 1rem;
    border-radius: 6px;
    cursor: pointer;
    transition: all 0.2s ease;
  }

  .filter-btn:hover {
    background: #f1f5f9;
    color: #09090b;
  }

  .filter-btn.active {
    background: #09090b;
    border-color: #09090b;
    color: #ffffff;
  }

  /* ─── ARTICLES ─── */
  .articles-section {
    padding: clamp(4rem, 7vw, 6rem) 0;
    background: #fbfcfd;
    border-bottom: 1px solid rgba(0, 0, 0, 0.07);
  }

  .articles-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(500px, 1fr));
    gap: 2rem;
  }

  .article-card {
    background: #ffffff;
    border: 1px solid rgba(0, 0, 0, 0.08);
    border-radius: 8px;
    padding: 2.5rem;
    display: flex;
    flex-direction: column;
    transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
  }

  .article-card:hover {
    transform: translateY(-2px);
    box-shadow: 0 12px 24px rgba(0, 0, 0, 0.04);
    border-color: rgba(0, 0, 0, 0.2);
  }

  .card-meta-top {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1.25rem;
  }

  .art-category {
    font-size: 0.75rem;
    font-weight: 700;
    letter-spacing: 0.08em;
    color: #475569;
    background: #f1f5f9;
    padding: 0.25rem 0.6rem;
    border-radius: 4px;
  }

  .meta-right {
    display: flex;
    align-items: center;
    gap: 1rem;
  }

  .meta-item {
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
    font-size: 0.8rem;
    color: #64748b;
  }

  .art-title {
    font-size: 1.6rem;
    font-weight: 700;
    color: #09090b;
    margin: 0 0 1rem;
    letter-spacing: -0.02em;
    line-height: 1.25;
  }

  .title-link {
    color: inherit;
    text-decoration: none;
  }

  .title-link:hover {
    text-decoration: underline;
  }

  .art-summary {
    font-size: 1rem;
    line-height: 1.6;
    color: #475569;
    flex-grow: 1;
    margin: 0 0 2rem;
  }

  .card-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-top: 1.25rem;
    border-top: 1px solid rgba(0, 0, 0, 0.06);
  }

  .art-author {
    font-size: 0.85rem;
    font-weight: 600;
    color: #64748b;
  }

  .read-more-btn {
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
    font-size: 0.85rem;
    font-weight: 600;
    color: #09090b;
    text-decoration: none;
    transition: gap 0.2s ease;
  }

  .read-more-btn:hover {
    gap: 0.5rem;
  }

  /* ─── INVITE ─── */
  .editorial-invite-section {
    padding: clamp(4rem, 7vw, 6rem) 0;
    background: #ffffff;
  }

  .invite-card {
    background: #f8fafc;
    border: 1px solid rgba(0, 0, 0, 0.08);
    border-radius: 10px;
    padding: 3rem;
  }

  .invite-inner {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 2.5rem;
    flex-wrap: wrap;
  }

  .invite-title {
    font-size: 1.5rem;
    font-weight: 700;
    color: #09090b;
    margin: 0 0 0.5rem;
    letter-spacing: -0.02em;
  }

  .invite-desc {
    font-size: 1rem;
    line-height: 1.6;
    color: #64748b;
    max-width: 650px;
    margin: 0;
  }

  .btn-primary {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    background: #09090b;
    color: #ffffff;
    font-weight: 600;
    font-size: 0.95rem;
    padding: 0.85rem 1.75rem;
    border-radius: 6px;
    text-decoration: none;
    transition: background 0.2s ease;
    white-space: nowrap;
  }

  .btn-primary:hover {
    background: #27272a;
  }

  /* ─── RESPONSIVE ─── */
  @media (max-width: 860px) {
    .articles-grid {
      grid-template-columns: 1fr;
    }
  }

  @media (max-width: 600px) {
    .content-container {
      padding: 0 1.25rem;
    }

    .invite-card {
      padding: 2rem 1.5rem;
    }
  }
</style>
