<script lang="ts">
  import type { Snippet } from "svelte";
  import Icon from "$lib/components/ui/Icon.svelte";

  type Variant = "primary" | "secondary" | "ghost" | "text";
  type Size = "sm" | "md" | "lg";
  let {
    variant = "primary",
    size = "md",
    href,
    type = "button",
    disabled = false,
    accent,
    target,
    class: className = "",
    children,
    onclick,
  }: {
    variant?: Variant;
    size?: Size;
    href?: string;
    type?: "button" | "submit";
    disabled?: boolean;
    accent?: string;
    target?: string;
    class?: string;
    children?: Snippet;
    onclick?: (e: Event) => void;
  } = $props();
</script>

{#if href}
  <a
    {href}
    {target}
    class="btn btn--{variant} btn--{size} {className}"
    class:disabled
    style={accent ? `--btn-accent: ${accent}` : ""}
  >
    {@render children?.()}
    {#if variant === "text"}
      <Icon name="arrow_forward" size={14} />
    {/if}
  </a>
{:else}
  <button
    {type}
    {disabled}
    class="btn btn--{variant} btn--{size} {className}"
    {onclick}
    style={accent ? `--btn-accent: ${accent}` : ""}
  >
    {@render children?.()}
    {#if variant === "text"}
      <Icon name="arrow_forward" size={14} />
    {/if}
  </button>
{/if}

<style>
  .btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: var(--sp-3);
    font-family: var(--font-mono);
    font-weight: 400;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    text-decoration: none;
    cursor: pointer;
    transition: all 0.15s linear;
    white-space: nowrap;
    border: none;
    outline: none;
    border-radius: var(--radius-sm); /* 0px */
    position: relative;
    overflow: hidden;
  }

  /* Sizes */
  .btn--sm {
    font-size: 10px;
    padding: 8px 16px;
  }
  .btn--md {
    font-size: 12px;
    padding: 12px 24px;
  }
  .btn--lg {
    font-size: 13px;
    padding: 16px 32px;
  }

  /* Primary — Pure white, black text */
  .btn--primary {
    background: var(--btn-accent, var(--ink-1));
    color: var(--ground);
    border: 1px solid transparent;
  }
  .btn--primary:hover {
    background: var(--ink-2);
    color: var(--ground);
  }

  /* Secondary — Strict outline */
  .btn--secondary {
    background: transparent;
    color: var(--ink-1);
    border: 1px solid var(--border-3);
  }
  .btn--secondary:hover {
    border-color: var(--ink-1);
    background: var(--surface-1);
  }

  /* Ghost — No border */
  .btn--ghost {
    background: transparent;
    color: var(--ink-3);
    border: 1px solid transparent;
  }
  .btn--ghost:hover {
    color: var(--ink-1);
    background: var(--surface-1);
  }

  /* Text — Strict minimal */
  .btn--text {
    background: transparent;
    color: var(--ink-2);
    padding: 0;
    font-size: 12px;
    letter-spacing: 0.1em;
    border: none;
  }
  .btn--text:hover {
    color: var(--ink-1);
  }

  .disabled {
    opacity: 0.3;
    pointer-events: none;
  }
</style>
