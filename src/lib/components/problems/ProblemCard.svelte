<script lang="ts">
  import type { ProblemDossier } from '$lib/content/problems';

  interface Props {
    problem: ProblemDossier;
    onSelect: (problem: ProblemDossier) => void;
  }

  let { problem, onSelect }: Props = $props();
</script>

<article
  class="problem-card group"
  tabindex="0"
  role="button"
  onclick={() => onSelect(problem)}
  onkeydown={(e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onSelect(problem);
    }
  }}
>
  <!-- Card Header -->
  <div class="card-meta">
    <span class="mono-id">{problem.id}</span>
    <span class="difficulty-badge">{problem.difficulty}</span>
    <span class="domain-tag">{problem.domain}</span>
  </div>

  <!-- Title & Summary -->
  <h3 class="problem-title">{problem.title}</h3>
  <p class="problem-summary">{problem.summary}</p>

  <!-- Symptoms Preview -->
  <div class="symptoms-preview">
    <div class="symptom-label mono">KEY FAILURE SYMPTOM:</div>
    <div class="symptom-item">
      <span class="dot"></span>
      <span class="text">{problem.symptoms[0]}</span>
    </div>
  </div>

  <!-- Footer Stats & CTA -->
  <div class="card-footer">
    <div class="stats mono">
      <span class="status-indicator"></span>
      <span class="solved-count">{problem.solvedCount.toLocaleString()} engineers engaged</span>
    </div>
    <span class="action-link mono">
      Inspect Dossier <span class="arrow">→</span>
    </span>
  </div>
</article>

<style>
  .problem-card {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    padding: 24px;
    background: var(--surface-1, #121215);
    border: 1px solid var(--border-hairline, rgba(255, 255, 255, 0.08));
    border-radius: 4px;
    cursor: pointer;
    transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
    position: relative;
    overflow: hidden;
  }

  .problem-card:hover {
    background: var(--surface-2, #18181b);
    border-color: var(--border-active, rgba(255, 255, 255, 0.3));
    transform: translateY(-2px);
  }

  .problem-card:focus-visible {
    outline: 2px solid var(--mono-white, #ffffff);
    outline-offset: 2px;
  }

  .card-meta {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 16px;
    font-size: 11px;
  }

  .mono-id {
    font-family: var(--font-mono, monospace);
    color: var(--mono-500, #71717a);
    letter-spacing: 0.05em;
  }

  .difficulty-badge {
    padding: 2px 8px;
    background: rgba(255, 255, 255, 0.06);
    color: var(--mono-200, #e4e4e7);
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 2px;
    font-family: var(--font-mono, monospace);
  }

  .domain-tag {
    color: var(--mono-400, #a1a1aa);
    font-family: var(--font-mono, monospace);
  }

  .problem-title {
    font-size: 18px;
    font-weight: 600;
    color: var(--mono-100, #f4f4f5);
    margin: 0 0 10px 0;
    line-height: 1.35;
    transition: color 0.15s ease;
  }

  .problem-card:hover .problem-title {
    color: var(--mono-white, #ffffff);
  }

  .problem-summary {
    font-size: 13px;
    line-height: 1.6;
    color: var(--mono-400, #a1a1aa);
    margin: 0 0 18px 0;
    flex-grow: 1;
  }

  .symptoms-preview {
    background: rgba(0, 0, 0, 0.35);
    border: 1px solid rgba(255, 255, 255, 0.04);
    padding: 10px 14px;
    border-radius: 3px;
    margin-bottom: 20px;
  }

  .symptom-label {
    font-size: 10px;
    color: var(--mono-500, #71717a);
    margin-bottom: 4px;
    letter-spacing: 0.08em;
  }

  .symptom-item {
    display: flex;
    align-items: flex-start;
    gap: 8px;
    font-size: 12px;
    color: var(--mono-300, #d4d4d8);
    line-height: 1.4;
  }

  .dot {
    width: 5px;
    height: 5px;
    background: var(--mono-white, #ffffff);
    border-radius: 50%;
    margin-top: 6px;
    flex-shrink: 0;
    opacity: 0.8;
  }

  .card-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-top: 14px;
    border-top: 1px solid var(--border-hairline, rgba(255, 255, 255, 0.06));
    font-size: 12px;
  }

  .stats {
    display: flex;
    align-items: center;
    gap: 8px;
    color: var(--mono-500, #71717a);
  }

  .status-indicator {
    width: 6px;
    height: 6px;
    background: rgba(255, 255, 255, 0.4);
    border-radius: 50%;
  }

  .problem-card:hover .status-indicator {
    background: var(--mono-white, #ffffff);
    box-shadow: 0 0 8px rgba(255, 255, 255, 0.6);
  }

  .action-link {
    color: var(--mono-300, #d4d4d8);
    display: flex;
    align-items: center;
    gap: 6px;
    font-weight: 500;
  }

  .arrow {
    transition: transform 0.15s ease;
  }

  .problem-card:hover .arrow {
    transform: translateX(4px);
  }
</style>
