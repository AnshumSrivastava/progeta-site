<script lang="ts">
  import { onMount, onDestroy } from 'svelte';
  import { browser } from '$app/environment';

  interface Props {
    onComplete?: () => void;
  }
  let { onComplete }: Props = $props();

  let loadingScreen: HTMLElement;
  let lineEl: HTMLElement;
  let wordmarkEl: HTMLElement;

  let timeouts: ReturnType<typeof setTimeout>[] = [];

  onMount(() => {
    if (!browser) return;

    const alreadyLoaded = sessionStorage.getItem('progeta_loaded');

    if (alreadyLoaded) {
      timeouts.push(setTimeout(() => {
        if (loadingScreen) {
          loadingScreen.style.transition = 'opacity 0.25s ease';
          loadingScreen.style.opacity = '0';
          timeouts.push(setTimeout(() => {
            if (loadingScreen) loadingScreen.style.display = 'none';
            onComplete?.();
          }, 250));
        } else {
          onComplete?.();
        }
      }, 300));
      return;
    }

    sessionStorage.setItem('progeta_loaded', 'true');
    runFullSequence();
  });

  onDestroy(() => {
    timeouts.forEach(clearTimeout);
  });

  function runFullSequence() {
    // Phase 1 — 0ms: pure black

    // Phase 2 — 200ms: horizon line expands
    timeouts.push(setTimeout(() => {
      if (lineEl) lineEl.style.width = '180px';
    }, 200));

    // Phase 3 — 600ms: wordmark fades in
    timeouts.push(setTimeout(() => {
      if (wordmarkEl) wordmarkEl.style.opacity = '1';
    }, 600));

    // Phase 4 — 1400ms: begin exit — wordmark fades
    timeouts.push(setTimeout(() => {
      if (wordmarkEl) wordmarkEl.style.opacity = '0';
    }, 1400));

    // Phase 5 — 1550ms: line contracts
    timeouts.push(setTimeout(() => {
      if (lineEl) lineEl.style.width = '0px';
    }, 1550));

    // Phase 6 — 1750ms: screen fades
    timeouts.push(setTimeout(() => {
      if (loadingScreen) {
        loadingScreen.style.transition = 'opacity 0.25s ease';
        loadingScreen.style.opacity = '0';
      }
    }, 1750));

    // Phase 7 — 2000ms: complete
    timeouts.push(setTimeout(() => {
      if (loadingScreen) loadingScreen.style.display = 'none';
      onComplete?.();
    }, 2000));
  }
</script>

<div class="loading-screen" bind:this={loadingScreen}>
  <div class="loading-center">
    <!-- Horizon line -->
    <div class="horizon-line" bind:this={lineEl}></div>

    <!-- Wordmark -->
    <div class="wordmark" bind:this={wordmarkEl}>
      <span class="wordmark__main">PROGETA</span>
      <span class="wordmark__sub">Technologies</span>
    </div>
  </div>
</div>

<style>
  .loading-screen {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    z-index: 9999;
    background-color: #000000;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .loading-center {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0;
  }

  .horizon-line {
    width: 0px;
    height: 1px;
    background: #1E1E1E;
    transition: width 0.5s cubic-bezier(0.76, 0, 0.24, 1);
    margin-bottom: 28px;
  }

  .wordmark {
    opacity: 0;
    transition: opacity 0.4s ease;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 6px;
  }

  .wordmark__main {
    font-family: 'Inter', system-ui, sans-serif;
    font-weight: 200;
    font-size: clamp(28px, 5vw, 48px);
    letter-spacing: 0.24em;
    color: #FFFFFF;
    line-height: 1;
  }

  .wordmark__sub {
    font-family: 'DM Mono', monospace;
    font-weight: 300;
    font-size: 9px;
    letter-spacing: 0.28em;
    color: #282828;
    text-transform: uppercase;
    line-height: 1;
  }
</style>
