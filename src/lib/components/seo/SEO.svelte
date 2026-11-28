<script lang="ts">
  import { page } from "$app/state";

  interface Props {
    title?: string;
    description?: string;
    image?: string;
    type?: "website" | "article" | "profile";
    canonical?: string;
    schema?: Record<string, unknown> | Record<string, unknown>[];
  }

  let {
    title = "Progeta Technologies | Engineering Meets Sovereignty",
    description = "We equip the next generation of technical operators. Access high-grade cybersecurity, DevSecOps, and Threat Intelligence training.",
    image = "https://www.progeta.in/images/editorial/progeta-studio.jpg",
    type = "website",
    canonical,
    schema
  }: Props = $props();

  let url = $derived(canonical || `https://www.progeta.in${page.url.pathname}`);
</script>

<svelte:head>
  <title>{title}</title>
  <meta name="title" content={title} />
  <meta name="description" content={description} />
  <link rel="canonical" href={url} />

  <meta property="og:type" content={type} />
  <meta property="og:url" content={url} />
  <meta property="og:title" content={title} />
  <meta property="og:description" content={description} />
  <meta property="og:image" content={image} />
  <meta property="og:site_name" content="Progeta Technologies" />

  <meta property="twitter:card" content="summary_large_image" />
  <meta property="twitter:url" content={url} />
  <meta property="twitter:title" content={title} />
  <meta property="twitter:description" content={description} />
  <meta property="twitter:image" content={image} />

  {#if schema}
    {@html '<script type="application/ld+json">' + JSON.stringify(schema).replace(/</g, '\\u003c') + '<' + '/script>'}
  {/if}
</svelte:head>
