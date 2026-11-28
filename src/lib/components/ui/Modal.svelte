<script lang="ts">
  import type { Snippet } from 'svelte';
  import Icon from '$lib/components/ui/Icon.svelte';

  let {
    open = $bindable(false),
    ariaLabel = 'Modal dialog',
    children,
  }: {
    open?: boolean;
    ariaLabel?: string;
    children?: Snippet;
  } = $props();

  let dialogEl: HTMLElement | undefined = $state(undefined);

  function close() {
    open = false;
  }

  function handleKeydown(e: KeyboardEvent) {
    if (e.key === 'Escape') close();
  }

  $effect(() => {
    if (open) {
      requestAnimationFrame(() => dialogEl?.focus());
    }
  });
</script>

{#if open}
  <div class="modal-overlay" role="presentation" onclick={close} onkeydown={handleKeydown}>
    <!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
    <div
      bind:this={dialogEl}
      class="modal"
      role="dialog"
      aria-modal="true"
      aria-label={ariaLabel}
      tabindex="-1"
      onclick={(e) => e.stopPropagation()}
      onkeydown={handleKeydown}
    >
      <button type="button" class="modal__close" onclick={close} aria-label="Close modal">
        <Icon name="close" size={18} />
      </button>
      {@render children?.()}
    </div>
  </div>
{/if}

<style>
  .modal-overlay {
    position: fixed;
    inset: 0;
    z-index: 500;
    background: rgba(9, 9, 11, 0.65);
    backdrop-filter: blur(6px);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: var(--sp-5, 24px);
    animation: fadeIn 0.2s ease-out;
  }

  @keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
  }

  .modal {
    position: relative;
    background: var(--ground, #ffffff);
    color: var(--ink-1, #09090b);
    border: 1px solid var(--border-subtle, rgba(0, 0, 0, 0.12));
    border-radius: 16px;
    max-width: 560px;
    width: 100%;
    max-height: calc(100dvh - 2rem);
    overflow-y: auto;
    padding: var(--sp-7, 32px);
    outline: none;
  }

  .modal__close {
    position: absolute;
    top: 0.75rem;
    right: 0.75rem;
    min-width: 44px;
    min-height: 44px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    background: transparent;
    border: none;
    border-radius: 8px;
    color: var(--ink-3);
    cursor: pointer;
  }

  .modal__close:hover {
    background: var(--surface-1, #f8fafc);
    color: var(--ink-1);
  }
</style>
