<script lang="ts">
  import Icon from "$lib/components/ui/Icon.svelte";

  interface Props {
    title: string;
    description: string;
    meta: string;
    actionText: string;
    actionHref: string;
    icon: string;
  }

  let { title, description, meta, actionText, actionHref, icon }: Props = $props();
</script>

<a href={actionHref} class="pillar-card">
  <div class="pillar-card__top">
    <span class="pillar-card__icon-wrap">
      <Icon name={icon} size={22} />
    </span>
    <span class="pillar-card__meta mono">{meta}</span>
  </div>
  <div class="pillar-card__content">
    <h3 class="pillar-card__title">{title}</h3>
    <p class="pillar-card__desc">{description}</p>
  </div>
  <div class="pillar-card__action mono">
    <span>{actionText}</span>
    <Icon name="arrow_forward" size={15} />
  </div>
</a>

<style>
  .pillar-card {
    display: flex;
    flex-direction: column;
    background: var(--surface-2, #ffffff);
    border: 1px solid var(--border-subtle, rgba(0, 0, 0, 0.12));
    border-radius: 16px;
    padding: 1.75rem;
    height: 100%;
    text-decoration: none;
    color: var(--ink-1);
    transition: border-color var(--dur-short, 180ms) ease, transform var(--dur-short, 180ms) var(--ease-editorial, ease);
  }

  .pillar-card:hover {
    border-color: var(--ink-1);
    transform: translateY(-2px);
  }

  .pillar-card__top {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1.5rem;
  }

  .pillar-card__icon-wrap {
    width: 40px;
    height: 40px;
    border-radius: 10px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    background: var(--surface-1, #f8fafc);
    border: 1px solid var(--border-hairline, rgba(0, 0, 0, 0.08));
    color: var(--ink-1);
  }

  .pillar-card__meta {
    font-size: 11px;
    color: var(--ink-4);
  }

  .pillar-card__content {
    flex: 1;
    margin-bottom: 1.5rem;
  }

  .pillar-card__title {
    font-family: var(--font-display);
    font-size: 1.35rem;
    font-weight: 600;
    color: var(--ink-1);
    margin: 0 0 0.65rem;
  }

  .pillar-card__desc {
    font-size: 0.94rem;
    line-height: 1.6;
    color: var(--ink-3);
    margin: 0;
  }

  .pillar-card__action {
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
    font-size: 11.5px;
    font-weight: 600;
    color: var(--ink-1);
    padding-top: 1rem;
    border-top: 1px solid var(--border-hairline, rgba(0, 0, 0, 0.08));
  }
</style>
