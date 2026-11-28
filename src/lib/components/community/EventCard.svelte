<script lang="ts">
  import type { LaunchpadEvent } from "$lib/content/events-data";
  import Icon from "$lib/components/ui/Icon.svelte";

  let { event }: { event: LaunchpadEvent } = $props();
</script>

<div class="event-card">
  <div class="event-card__header">
    <div class="event-card__date mono">{event.date}</div>
    <div class="event-card__status mono">{event.statusLabel}</div>
  </div>

  <div class="event-card__body">
    <div class="event-card__type mono">{event.typeLabel}</div>
    <h4 class="event-card__title">{event.name}</h4>
    {#if event.description}
      <p class="event-card__desc">{event.description}</p>
    {/if}
  </div>

  <div class="event-card__footer">
    <div class="event-card__location mono">
      <Icon name="location_on" size={15} />
      <span>{event.location}</span>
    </div>
    <a href={event.actionLink} class="event-card__btn mono">
      <span>{event.action}</span>
      <Icon name="arrow_forward" size={14} />
    </a>
  </div>
</div>

<style>
  .event-card {
    display: flex;
    flex-direction: column;
    background: var(--surface-2, #ffffff);
    border: 1px solid var(--border-subtle, rgba(0, 0, 0, 0.12));
    border-radius: 14px;
    padding: var(--sp-6, 24px);
    height: 100%;
    transition: border-color var(--dur-short, 180ms) var(--ease-editorial, ease),
                transform var(--dur-short, 180ms) var(--ease-editorial, ease);
  }

  .event-card:hover {
    border-color: var(--ink-1, #09090b);
    transform: translateY(-2px);
  }

  .event-card__header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 0.75rem;
    margin-bottom: 1rem;
    font-size: 11px;
    color: var(--ink-4);
  }

  .event-card__body {
    flex: 1;
    margin-bottom: 1.25rem;
  }

  .event-card__type {
    font-size: 10.5px;
    color: var(--ink-4);
    margin-bottom: 0.35rem;
  }

  .event-card__title {
    font-family: var(--font-display);
    font-size: 1.2rem;
    font-weight: 600;
    color: var(--ink-1);
    margin: 0 0 0.5rem;
  }

  .event-card__desc {
    font-size: 0.9rem;
    line-height: 1.55;
    color: var(--ink-3);
    margin: 0;
  }

  .event-card__footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-top: 1rem;
    border-top: 1px solid var(--border-hairline, rgba(0, 0, 0, 0.08));
    gap: 0.75rem;
    flex-wrap: wrap;
  }

  .event-card__location {
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
    font-size: 11px;
    color: var(--ink-3);
  }

  .event-card__btn {
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
    font-size: 11px;
    font-weight: 600;
    color: var(--ink-1);
    text-decoration: none;
  }
</style>
