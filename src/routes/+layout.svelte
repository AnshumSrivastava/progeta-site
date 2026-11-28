<script lang="ts">
  import "../app.css";
  import CorporateNav from "$lib/components/site/CorporateNav.svelte";
  import CorporateFooter from "$lib/components/site/CorporateFooter.svelte";
  import KeyboardNav from "$lib/components/site/KeyboardNav.svelte";
  import PageProgressBar from "$lib/components/site/PageProgressBar.svelte";
  import SEO from "$lib/components/seo/SEO.svelte";
  import { page } from "$app/state";
  import { afterNavigate, onNavigate } from "$app/navigation";
  import { onMount, onDestroy } from "svelte";
  import Lenis from "lenis";
  import gsap from "gsap";
  import ScrollTrigger from "gsap/ScrollTrigger";
  import { site } from "$lib/content/index";

  let { children } = $props();

  let pageContainer = $state<HTMLElement | undefined>(undefined);
  let lenis: Lenis | undefined;
  let tickerCallback: ((time: number) => void) | undefined;

  let isAppShell = $derived(page.url.pathname.startsWith("/selfos/app"));
  let isAuthShell = $derived(page.url.pathname.startsWith("/auth"));

  const ROUTE_INDEX_MAP: Record<string, number> = {
    "/": 0.0,
    "/launchpad": 1.0,
    "/selfos": 1.2,
    "/download": 1.25,
    "/innercircle": 1.4,
    "/workshops": 2.0,
    "/events": 2.1,
    "/intel": 3.0,
    "/resources": 3.2,
    "/modules": 3.3,
    "/community": 4.0,
    "/verify": 5.0,
    "/about": 6.0,
    "/pricing": 6.1,
    "/legal": 6.2,
    "/contact": 7.0
  };

  function getRouteIndex(pathname: string): number {
    if (pathname === "/" || pathname === "") return 0;
    let bestMatch = "";
    let bestVal = 0;
    for (const [route, idx] of Object.entries(ROUTE_INDEX_MAP)) {
      if (route !== "/" && pathname.startsWith(route) && route.length > bestMatch.length) {
        bestMatch = route;
        bestVal = idx;
      }
    }
    return bestVal;
  }

  onNavigate((navigation) => {
    if (typeof document === "undefined" || !document.startViewTransition) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const fromPath = navigation.from?.url.pathname ?? "/";
    const toPath = navigation.to?.url.pathname ?? "/";
    if (fromPath === toPath) return;

    const fromIdx = getRouteIndex(fromPath);
    const toIdx = getRouteIndex(toPath);

    let direction = "same";
    if (toPath.startsWith(fromPath + "/") && fromPath !== "/") {
      direction = "depth-in";
    } else if (fromPath.startsWith(toPath + "/") && toPath !== "/") {
      direction = "depth-out";
    } else if (toIdx > fromIdx) {
      direction = "forward";
    } else if (toIdx < fromIdx) {
      direction = "backward";
    }
    document.documentElement.dataset.swipeDirection = direction;

    return new Promise((resolve) => {
      document.startViewTransition(async () => {
        resolve();
        await navigation.complete;
        lenis?.scrollTo(0, { immediate: true });
        ScrollTrigger.refresh();
      });
    });
  });

  onMount(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      touchMultiplier: 1.6
    });

    lenis.on("scroll", ScrollTrigger.update);
    tickerCallback = (time: number) => {
      lenis?.raf(time * 1000);
    };
    gsap.ticker.add(tickerCallback);
    gsap.ticker.lagSmoothing(0);
  });

  onDestroy(() => {
    if (tickerCallback) gsap.ticker.remove(tickerCallback);
    lenis?.destroy();
  });

  afterNavigate(() => {
    if (lenis) lenis.scrollTo(0, { immediate: true });
    else if (typeof window !== "undefined") window.scrollTo(0, 0);
  });
</script>

<SEO
  title={site.seo.defaultTitle}
  description={site.seo.defaultDescription}
/>

{#if isAppShell}
  {@render children?.()}
{:else if isAuthShell}
  <PageProgressBar />
  <main bind:this={pageContainer} class="page-viewport">
    {@render children?.()}
  </main>
{:else}
  <KeyboardNav />
  <PageProgressBar />
  <CorporateNav />

  <main bind:this={pageContainer} class="page-viewport">
    <div class="site-wrapper">
      {@render children?.()}
    </div>
  </main>

  <CorporateFooter />
{/if}

<style>
  .page-viewport {
    position: relative;
    z-index: 1;
    min-height: 100dvh;
    width: 100%;
    background-color: var(--ground);
    color: var(--ink-1);
    overflow-x: clip;
  }

  .site-wrapper {
    position: relative;
    width: 100%;
  }
</style>
