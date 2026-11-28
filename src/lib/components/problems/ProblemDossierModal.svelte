<script lang="ts">
  import type { ProblemDossier } from '$lib/content/problems';

  interface Props {
    problem: ProblemDossier | null;
    onClose: () => void;
  }

  let { problem, onClose }: Props = $props();

  function handleKeydown(e: KeyboardEvent) {
    if (e.key === 'Escape') {
      onClose();
    }
  }
</script>

<svelte:window onkeydown={handleKeydown} />

{#if problem}
  <div class="modal-backdrop" onclick={onClose} role="presentation">
    <div
      class="modal-panel"
      role="dialog"
      aria-modal="true"
      aria-labelledby="dossier-title"
      tabindex="-1"
      onclick={(e) => e.stopPropagation()}
    >
      <!-- Modal Header -->
      <div class="modal-header">
        <div class="header-tags">
          <span class="mono-id mono">{problem.id}</span>
          <span class="difficulty-badge mono">{problem.difficulty}</span>
          <span class="domain-tag mono">{problem.domain}</span>
        </div>
        <button class="close-btn" onclick={onClose} aria-label="Close dossier">
          ✕
        </button>
      </div>

      <!-- Title & Impact -->
      <h2 id="dossier-title" class="dossier-title">{problem.title}</h2>
      <p class="summary-text">{problem.summary}</p>

      <div class="impact-box">
        <span class="box-label mono">SYSTEM IMPACT / PRODUCTION INCIDENT:</span>
        <p class="impact-desc">{problem.impactStatement}</p>
      </div>

      <!-- Two-column Technical Breakdown -->
      <div class="grid-columns">
        <!-- Symptoms -->
        <div class="column">
          <h3 class="col-title mono">OBSERVED FAILURE SYMPTOMS</h3>
          <ul class="dossier-list">
            {#each problem.symptoms as symptom}
              <li>
                <span class="marker mono">[!]</span>
                <span>{symptom}</span>
              </li>
            {/each}
          </ul>
        </div>

        <!-- Constraints -->
        <div class="column">
          <h3 class="col-title mono">ARCHITECTURAL CONSTRAINTS</h3>
          <ul class="dossier-list">
            {#each problem.constraints as constraint}
              <li>
                <span class="marker mono">[✓]</span>
                <span>{constraint}</span>
              </li>
            {/each}
          </ul>
        </div>
      </div>

      <!-- Tangible Skills Gained -->
      <div class="skills-box">
        <h3 class="col-title mono">REAL-WORLD EXPERIENCE EARNED BY SOLVING</h3>
        <div class="skills-chips">
          {#each problem.skillsEarned as skill}
            <span class="skill-chip mono">{skill}</span>
          {/each}
        </div>
      </div>

      <!-- Starter Context & CTA -->
      <div class="modal-footer">
        <div class="starter-info">
          <span class="starter-label mono">HOW IT WORKS:</span>
          <p class="starter-desc">{problem.starterContext}</p>
        </div>
        <div class="footer-actions">
          <a href="/community" class="btn-primary mono">
            Enter Proving Ground →
          </a>
          <button class="btn-secondary mono" onclick={onClose}>
            Back to Catalog
          </button>
        </div>
      </div>
    </div>
  </div>
{/if}

<style>
  .modal-backdrop {
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.85);
    backdrop-filter: blur(8px);
    z-index: 1000;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 24px;
  }

  .modal-panel {
    background: var(--surface-1, #121215);
    border: 1px solid var(--border-active, rgba(255, 255, 255, 0.25));
    border-radius: 6px;
    max-width: 780px;
    width: 100%;
    max-height: 90vh;
    overflow-y: auto;
    padding: 32px;
    box-shadow: 0 24px 64px rgba(0, 0, 0, 0.8);
    position: relative;
    color: var(--mono-100, #f4f4f5);
  }

  .modal-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 20px;
    border-bottom: 1px solid var(--border-hairline, rgba(255, 255, 255, 0.08));
    padding-bottom: 16px;
  }

  .header-tags {
    display: flex;
    align-items: center;
    gap: 12px;
    font-size: 12px;
  }

  .mono-id {
    color: var(--mono-500, #71717a);
  }

  .difficulty-badge {
    padding: 2px 8px;
    background: rgba(255, 255, 255, 0.08);
    color: var(--mono-100, #f4f4f5);
    border: 1px solid rgba(255, 255, 255, 0.15);
    border-radius: 2px;
  }

  .domain-tag {
    color: var(--mono-400, #a1a1aa);
  }

  .close-btn {
    background: transparent;
    border: 1px solid rgba(255, 255, 255, 0.1);
    color: var(--mono-400, #a1a1aa);
    width: 32px;
    height: 32px;
    border-radius: 4px;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.15s ease;
  }

  .close-btn:hover {
    color: #fff;
    border-color: rgba(255, 255, 255, 0.4);
    background: rgba(255, 255, 255, 0.05);
  }

  .dossier-title {
    font-size: 26px;
    font-weight: 700;
    line-height: 1.25;
    margin: 0 0 12px 0;
    color: var(--mono-white, #ffffff);
  }

  .summary-text {
    font-size: 15px;
    line-height: 1.6;
    color: var(--mono-300, #d4d4d8);
    margin: 0 0 20px 0;
  }

  .impact-box {
    background: rgba(255, 255, 255, 0.03);
    border: 1px solid rgba(255, 255, 255, 0.08);
    border-left: 3px solid var(--mono-white, #ffffff);
    padding: 14px 18px;
    border-radius: 2px;
    margin-bottom: 24px;
  }

  .box-label {
    font-size: 11px;
    color: var(--mono-500, #71717a);
    margin-bottom: 6px;
    display: block;
    letter-spacing: 0.08em;
  }

  .impact-desc {
    font-size: 13px;
    line-height: 1.5;
    color: var(--mono-200, #e4e4e7);
    margin: 0;
  }

  .grid-columns {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 24px;
    margin-bottom: 24px;
  }

  @media (max-width: 640px) {
    .grid-columns {
      grid-template-columns: 1fr;
    }
  }

  .col-title {
    font-size: 11px;
    color: var(--mono-500, #71717a);
    letter-spacing: 0.08em;
    margin: 0 0 12px 0;
  }

  .dossier-list {
    list-style: none;
    padding: 0;
    margin: 0;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  .dossier-list li {
    display: flex;
    align-items: flex-start;
    gap: 8px;
    font-size: 13px;
    line-height: 1.5;
    color: var(--mono-300, #d4d4d8);
  }

  .marker {
    color: var(--mono-500, #71717a);
    font-size: 12px;
    flex-shrink: 0;
  }

  .skills-box {
    margin-bottom: 28px;
    padding-top: 16px;
    border-top: 1px solid var(--border-hairline, rgba(255, 255, 255, 0.08));
  }

  .skills-chips {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 8px;
  }

  .skill-chip {
    padding: 5px 12px;
    background: rgba(255, 255, 255, 0.05);
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 3px;
    font-size: 12px;
    color: var(--mono-200, #e4e4e7);
  }

  .modal-footer {
    display: flex;
    flex-direction: column;
    gap: 18px;
    padding-top: 20px;
    border-top: 1px solid var(--border-hairline, rgba(255, 255, 255, 0.08));
  }

  .starter-label {
    font-size: 11px;
    color: var(--mono-500, #71717a);
    letter-spacing: 0.08em;
    display: block;
    margin-bottom: 4px;
  }

  .starter-desc {
    font-size: 13px;
    color: var(--mono-400, #a1a1aa);
    line-height: 1.5;
    margin: 0;
  }

  .footer-actions {
    display: flex;
    gap: 12px;
    margin-top: 8px;
  }

  .btn-primary {
    background: var(--mono-white, #ffffff);
    color: #000000;
    padding: 10px 20px;
    font-size: 13px;
    font-weight: 600;
    border-radius: 4px;
    text-decoration: none;
    transition: opacity 0.15s ease;
    display: inline-flex;
    align-items: center;
  }

  .btn-primary:hover {
    opacity: 0.9;
  }

  .btn-secondary {
    background: transparent;
    border: 1px solid var(--border-hairline, rgba(255, 255, 255, 0.15));
    color: var(--mono-300, #d4d4d8);
    padding: 10px 20px;
    font-size: 13px;
    border-radius: 4px;
    cursor: pointer;
    transition: all 0.15s ease;
  }

  .btn-secondary:hover {
    border-color: rgba(255, 255, 255, 0.4);
    color: #fff;
  }
</style>
