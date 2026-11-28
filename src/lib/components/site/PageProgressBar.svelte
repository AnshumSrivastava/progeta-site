<script lang="ts">
  import { navigating } from "$app/state";
  import { fade } from "svelte/transition";

  let progress = $state(0);
  let visible = $state(false);

  $effect(() => {
    let interval: ReturnType<typeof setInterval> | undefined;
    let timeout: ReturnType<typeof setTimeout> | undefined;

    if (navigating.to) {
      visible = true;
      progress = 0.08;
      interval = setInterval(() => {
        if (progress < 0.9) {
          progress += (0.9 - progress) * 0.15;
        }
      }, 90);
    } else {
      progress = 1;
      timeout = setTimeout(() => {
        visible = false;
        progress = 0;
      }, 320);
    }

    return () => {
      if (interval) clearInterval(interval);
      if (timeout) clearTimeout(timeout);
    };
  });
</script>

{#if visible}
  <div class="page-progress-bar" out:fade={{ duration: 240 }} aria-hidden="true">
    <div class="progress-fill" style="transform: scaleX({progress});"></div>
  </div>
{/if}

<style>
  .page-progress-bar {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 2px;
    z-index: 1200;
    background: transparent;
    pointer-events: none;
    view-transition-name: page-progress;
  }

  .progress-fill {
    width: 100%;
    height: 100%;
    background: #ffffff;
    mix-blend-mode: difference;
    transform-origin: left center;
    transition: transform 0.22s cubic-bezier(0.16, 1, 0.3, 1);
  }
</style>
