<script lang="ts">
  import { onMount } from "svelte";
  import { page } from "$app/state";
  import SEO from "$lib/components/seo/SEO.svelte";
  import Icon from "$lib/components/ui/Icon.svelte";
  import { intelArticles } from "$lib/content/articles";

  let article = $derived(
    intelArticles.find((a) => a.id === page.params.slug) ?? intelArticles[0]
  );

  let scrollProgress = $state(0);

  function handleScroll() {
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    scrollProgress = height > 0 ? Math.min(1, Math.max(0, winScroll / height)) : 0;
  }

  onMount(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  });
</script>

<SEO
  title={`${article.title} — Intel · Progeta Technologies`}
  description={article.summary}
  type="article"
/>

<div class="reading-progress" style="transform: scaleX({scrollProgress});" aria-hidden="true"></div>

<article class="intel-article" data-theme="light">
  <div class="intel-container">
    <header class="intel-header">
      <div class="intel-breadcrumbs mono">
        <a href="/intel">INTEL BRIEFS</a>
        <Icon name="chevron_right" size={14} />
        <span>{article.category}</span>
      </div>

      <span class="intel-tag mono">{article.category}</span>
      <h1 class="intel-title">{article.title}</h1>
      <p class="intel-lead">{article.summary}</p>

      <div class="intel-meta mono">
        <span>{article.author}</span>
        <span>·</span>
        <span>{article.date}</span>
        <span>·</span>
        <span>{article.readTime}</span>
      </div>
    </header>

    <div class="intel-content">
      {#each article.sections as section}
        <section class="intel-section">
          <h2>{section.heading}</h2>
          {#each section.body as paragraph}
            <p>{paragraph}</p>
          {/each}
        </section>
      {/each}
    </div>

    <footer class="intel-footer">
      <a href="/intel" class="intel-back mono">
        <Icon name="arrow_back" size={15} />
        <span>Back to Intel Briefs</span>
      </a>
    </footer>
  </div>
</article>

<style>
  .reading-progress {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 2px;
    background: var(--ink-1, #09090b);
    transform-origin: left center;
    z-index: 1200;
    pointer-events: none;
  }

  .intel-article {
    background: var(--ground, #ffffff);
    color: var(--ink-1, #09090b);
    padding: clamp(6.5rem, 10vw, 8.5rem) 1.5rem clamp(4rem, 8vw, 6rem);
    min-height: 100dvh;
  }

  .intel-container {
    max-width: var(--w-text, 680px);
    margin: 0 auto;
  }

  .intel-header {
    padding-bottom: 2rem;
    margin-bottom: 2.5rem;
    border-bottom: 1px solid var(--border-subtle, rgba(0, 0, 0, 0.12));
  }

  .intel-breadcrumbs {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    font-size: 11px;
    color: var(--ink-4);
    margin-bottom: 1.5rem;
  }

  .intel-breadcrumbs a:hover {
    color: var(--ink-1);
  }

  .intel-tag {
    display: inline-block;
    font-size: 11px;
    color: var(--ink-4);
    margin-bottom: 0.75rem;
  }

  .intel-title {
    font-family: var(--font-display);
    font-size: clamp(2rem, 4vw, 3rem);
    font-weight: 600;
    line-height: 1.12;
    letter-spacing: -0.03em;
    margin: 0 0 1.25rem;
  }

  .intel-lead {
    font-size: 1.125rem;
    line-height: 1.65;
    color: var(--ink-2);
    margin: 0 0 1.5rem;
  }

  .intel-meta {
    display: flex;
    flex-wrap: wrap;
    gap: 0.65rem;
    font-size: 11px;
    color: var(--ink-4);
  }

  .intel-section {
    margin-bottom: 2.25rem;
  }

  .intel-section h2 {
    font-family: var(--font-display);
    font-size: 1.5rem;
    font-weight: 600;
    margin: 0 0 0.85rem;
  }

  .intel-section p {
    font-size: 1.02rem;
    line-height: 1.75;
    color: var(--ink-3);
    margin: 0 0 1.25rem;
  }

  .intel-footer {
    padding-top: 2rem;
    margin-top: 3rem;
    border-top: 1px solid var(--border-subtle, rgba(0, 0, 0, 0.12));
  }

  .intel-back {
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
    font-size: 12px;
    font-weight: 500;
    color: var(--ink-1);
    text-decoration: none;
  }
</style>
