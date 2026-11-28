<script lang="ts">
  import { goto } from "$app/navigation";
  import { page } from "$app/state";
  import { onMount } from "svelte";
  import { fade, scale } from "svelte/transition";
  import Icon from "$lib/components/ui/Icon.svelte";

  let isOpen = $state(false);
  let sheetEl = $state<HTMLElement | undefined>(undefined);
  let previousFocus: HTMLElement | null = null;
  let prefersReduced = $state(false);

  const navItems = [
    { key: "1", label: "Home", path: "/", icon: "home" },
    { key: "2", label: "DPDP Corporate", path: "/dpdp", icon: "verified_user" },
    {
      key: "3",
      label: "AI Cybersecurity (Colleges)",
      path: "/ai-cybersecurity",
      icon: "school",
    },
    { key: "4", label: "LaunchPad", path: "/launchpad", icon: "terminal" },
    { key: "5", label: "SelfOS", path: "/selfos", icon: "memory" },
    { key: "6", label: "InnerCircle", path: "/innercircle", icon: "hub" },
    { key: "7", label: "Research & Intel", path: "/intel", icon: "article" },
    { key: "8", label: "About", path: "/about", icon: "info" },
    { key: "9", label: "Contact & Costing", path: "/contact", icon: "mail" },
  ];

  function openSheet() {
    previousFocus = document.activeElement as HTMLElement | null;
    isOpen = true;
    requestAnimationFrame(() => sheetEl?.focus());
  }

  function closeSheet() {
    isOpen = false;
    requestAnimationFrame(() => previousFocus?.focus());
  }

  function toggleSheet() {
    if (isOpen) closeSheet();
    else openSheet();
  }

  function navigateTo(path: string) {
    closeSheet();
    goto(path);
  }

  function isTypingTarget(target: EventTarget | null): boolean {
    if (!(target instanceof HTMLElement)) return false;
    const tag = target.tagName;
    if (
      tag === "INPUT" ||
      tag === "TEXTAREA" ||
      tag === "SELECT" ||
      target.isContentEditable
    ) {
      return true;
    }
    return Boolean(target.closest('[role="textbox"], [role="combobox"]'));
  }

  function handleKeydown(e: KeyboardEvent) {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      toggleSheet();
      return;
    }

    if (e.key === "Escape" && isOpen) {
      e.preventDefault();
      closeSheet();
      return;
    }

    if (isTypingTarget(e.target)) return;

    if (e.key === "?" && !e.metaKey && !e.ctrlKey && !e.altKey) {
      e.preventDefault();
      toggleSheet();
      return;
    }

    if (isOpen) {
      const match = navItems.find((item) => item.key === e.key);
      if (match) {
        e.preventDefault();
        navigateTo(match.path);
      }
    }
  }

  onMount(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    prefersReduced = mq.matches;
    const onChange = (ev: MediaQueryListEvent) => {
      prefersReduced = ev.matches;
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  });
</script>

<svelte:window onkeydown={handleKeydown} />

{#if isOpen}
  <div
    class="kb-backdrop"
    role="presentation"
    onclick={closeSheet}
    transition:fade={{ duration: prefersReduced ? 0 : 180 }}
  >
    <!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
    <div
      bind:this={sheetEl}
      class="kb-sheet"
      role="dialog"
      aria-modal="true"
      aria-label="Quick navigation"
      tabindex="-1"
      onclick={(e) => e.stopPropagation()}
      onkeydown={(e) => e.key === "Escape" && closeSheet()}
      transition:scale={{ start: 0.97, duration: prefersReduced ? 0 : 200 }}
    >
      <div class="kb-header">
        <div class="kb-title-wrap">
          <Icon name="keyboard_command_key" size={18} />
          <span class="kb-title">Quick Navigation</span>
        </div>
        <button
          type="button"
          class="kb-close"
          onclick={closeSheet}
          aria-label="Close quick navigation"
        >
          <Icon name="close" size={18} />
        </button>
      </div>

      <div class="kb-list">
        {#each navItems as item}
          <a
            href={item.path}
            class="kb-row"
            class:active={page.url.pathname === item.path}
            onclick={(e) => {
              e.preventDefault();
              navigateTo(item.path);
            }}
          >
            <Icon name={item.icon} size={18} />
            <span class="kb-row-label">{item.label}</span>
            <kbd class="kb-kbd mono">{item.key}</kbd>
          </a>
        {/each}
      </div>

      <div class="kb-footer mono">
        <span>Press ? or Cmd/Ctrl+K to toggle</span>
        <span>ESC to close</span>
      </div>
    </div>
  </div>
{/if}

<style>
  .kb-backdrop {
    position: fixed;
    inset: 0;
    background: rgba(9, 9, 11, 0.55);
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
    z-index: 2000;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 1rem;
  }

  .kb-sheet {
    width: min(480px, 100%);
    max-height: calc(100dvh - 2rem);
    overflow-y: auto;
    background: var(--ground, #ffffff);
    color: var(--ink-1, #09090b);
    border: 1px solid var(--border-subtle, rgba(0, 0, 0, 0.12));
    border-radius: 16px;
    box-shadow: 0 24px 64px -12px rgba(0, 0, 0, 0.25);
    outline: none;
  }

  .kb-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 1rem 1.25rem;
    border-bottom: 1px solid var(--border-hairline, rgba(0, 0, 0, 0.08));
  }

  .kb-title-wrap {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    font-family: var(--font-display);
    font-size: 0.95rem;
    font-weight: 600;
  }

  .kb-close {
    min-width: 44px;
    min-height: 44px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    background: transparent;
    border: none;
    border-radius: 8px;
    cursor: pointer;
    color: var(--ink-3);
  }

  .kb-close:hover {
    background: var(--surface-1, #f8fafc);
    color: var(--ink-1);
  }

  .kb-list {
    padding: 0.5rem;
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  .kb-row {
    min-height: 44px;
    display: grid;
    grid-template-columns: 20px 1fr auto;
    align-items: center;
    gap: 0.75rem;
    padding: 0.55rem 0.85rem;
    border-radius: 10px;
    text-decoration: none;
    color: var(--ink-2);
    font-size: 0.92rem;
    font-weight: 500;
    transition:
      background-color 140ms ease,
      color 140ms ease;
  }

  .kb-row:hover,
  .kb-row.active {
    background: var(--surface-1, #f8fafc);
    color: var(--ink-1);
  }

  .kb-kbd {
    font-size: 11px;
    padding: 2px 7px;
    border-radius: 5px;
    border: 1px solid var(--border-subtle, rgba(0, 0, 0, 0.12));
    color: var(--ink-4);
  }

  .kb-footer {
    display: flex;
    justify-content: space-between;
    padding: 0.75rem 1.25rem;
    border-top: 1px solid var(--border-hairline, rgba(0, 0, 0, 0.08));
    font-size: 11px;
    color: var(--ink-4);
  }
</style>
