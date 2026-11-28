<script lang="ts">
  const currentYear = new Date().getFullYear();
</script>

<footer class="corp-footer" data-theme="light">
  <div class="footer-inner">
    <!-- Top Institutional Rule -->
    <div class="footer-top-rule">
      <span class="rule-origin">PROGETA TECHNOLOGIES · BANGALORE, INDIA</span>
      <span class="rule-standard">ESTABLISHED 2024</span>
    </div>

    <!-- 4-Column Swiss Grid -->
    <div class="footer-grid">
      <!-- Col 1: Institutional Identity & Manifesto -->
      <div class="footer-brand">
        <a href="/" class="brand-link" aria-label="Progeta Technologies Home">
          <img
            src="/full_official.svg"
            alt="Progeta Technologies"
            class="footer-official-logo"
            width="220"
            height="42"
          />
        </a>
        <p class="brand-manifesto">
          Engineering computational autonomy, cybersecurity sovereignty, and human-agency architecture. Built with mathematical intention and authentic software craftsmanship.
        </p>
        <div class="institutional-credo">
          <span class="credo-item">Equality</span>
          <span class="dot">·</span>
          <span class="credo-item">Intention</span>
          <span class="dot">·</span>
          <span class="credo-item">Sovereignty</span>
        </div>
      </div>

      <!-- Col 2: The Core Initiatives -->
      <div class="footer-col">
        <h4 class="col-heading">INITIATIVES</h4>
        <ul class="col-links">
          <li>
            <a href="/launchpad">
              <span class="link-label">LaunchPad</span>
              <span class="link-tag">STAGE 01</span>
            </a>
          </li>
          <li>
            <a href="/selfos">
              <span class="link-label">SelfOS</span>
              <span class="link-tag">AGENCY 02</span>
            </a>
          </li>
          <li>
            <a href="/innercircle">
              <span class="link-label">InnerCircle</span>
              <span class="link-tag">GUILD 03</span>
            </a>
          </li>
          <li><a href="/workshops">Live Simulation Workshops</a></li>
          <li><a href="/events">Operational Briefings</a></li>
        </ul>
      </div>

      <!-- Col 3: Research & Verification -->
      <div class="footer-col">
        <h4 class="col-heading">INTELLIGENCE & TRUST</h4>
        <ul class="col-links">
          <li><a href="/intel">Intelligence Briefs</a></li>
          <li><a href="/resources">Resource Directory</a></li>
          <li><a href="/resources/articles">Engineering Articles</a></li>
          <li><a href="/resources/glossary">Security Glossary</a></li>
          <li>
            <a href="/verify" class="verify-highlight">
              <span>Verify Credential (PGT-ID)</span>
            </a>
          </li>
        </ul>
      </div>

      <!-- Col 4: Institutional & Legal -->
      <div class="footer-col">
        <h4 class="col-heading">INSTITUTION</h4>
        <ul class="col-links">
          <li><a href="/about">Mission & Principles</a></li>
          <li><a href="/pricing">Tracks & Pricing</a></li>
          <li><a href="/contact">Campus & Enterprise Intake</a></li>
          <li><a href="/legal/privacy-policy">Privacy Policy</a></li>
          <li><a href="/legal/terms-of-service">Terms of Service</a></li>
        </ul>
      </div>
    </div>

    <!-- Bottom Bar -->
    <div class="footer-bottom">
      <div class="copyright">
        © {currentYear} Progeta Technologies. All rights reserved. Registered in India.
      </div>

      <div class="social-channels">
        <a href="https://github.com/progeta" target="_blank" rel="noopener noreferrer">GitHub</a>
        <span class="dot">·</span>
        <a href="https://www.linkedin.com/company/progetatechnologies/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <span class="dot">·</span>
        <a href="https://discord.gg/progeta" target="_blank" rel="noopener noreferrer">Discord</a>
      </div>
    </div>
  </div>
</footer>

<style>
  .corp-footer {
    background: var(--surface-1, #f8fafc);
    border-top: 1px solid var(--border-subtle, rgba(0, 0, 0, 0.12));
    padding: 64px 24px 40px;
    color: var(--ink-3, #475569);
  }

  .footer-inner {
    max-width: var(--w-full, 1400px);
    margin: 0 auto;
  }

  /* ── Top Institutional Rule ──────────────────────── */
  .footer-top-rule {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-bottom: 24px;
    margin-bottom: 48px;
    border-bottom: 1px solid var(--border-hairline, rgba(0, 0, 0, 0.08));
    flex-wrap: wrap;
    gap: 16px;
    font-family: var(--font-mono, 'DM Mono', monospace);
    font-size: 11px;
    letter-spacing: 0.08em;
    color: var(--ink-4, #64748b);
  }

  .rule-origin {
    color: var(--ink-2, #1e293b);
    font-weight: 500;
  }

  /* ── 4-Column Grid ───────────────────────────────── */
  .footer-grid {
    display: grid;
    grid-template-columns: 2.2fr 1.3fr 1.3fr 1.2fr;
    gap: 48px;
    padding-bottom: 48px;
    border-bottom: 1px solid var(--border-hairline, rgba(0, 0, 0, 0.08));
  }

  @media (max-width: 1024px) {
    .footer-grid {
      grid-template-columns: 1fr 1fr;
      gap: 36px;
    }
  }

  @media (max-width: 640px) {
    .footer-grid {
      grid-template-columns: 1fr;
      gap: 32px;
    }
  }

  .brand-link {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
    text-decoration: none;
    margin-bottom: 16px;
  }

  .footer-official-logo {
    height: 40px;
    width: auto;
    display: block;
    transition: opacity 0.2s ease, transform 0.25s ease;
  }

  .brand-link:hover .footer-official-logo {
    opacity: 0.85;
    transform: translateY(-1px);
  }

  .brand-manifesto {
    font-family: var(--font-body, 'Inter', sans-serif);
    font-size: 13px;
    line-height: 1.65;
    color: var(--ink-3, #475569);
    max-width: 380px;
    margin: 0 0 20px 0;
  }

  .institutional-credo {
    display: flex;
    align-items: center;
    gap: 8px;
    font-family: var(--font-mono, 'DM Mono', monospace);
    font-size: 11px;
    letter-spacing: 0.08em;
    color: var(--ink-4, #64748b);
  }

  .dot {
    color: var(--mono-400, #cbd5e1);
  }

  .col-heading {
    font-family: var(--font-mono, 'DM Mono', monospace);
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.12em;
    color: var(--ink-1, #09090b);
    margin: 0 0 20px 0;
  }

  .col-links {
    list-style: none;
    padding: 0;
    margin: 0;
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .col-links a {
    display: flex;
    align-items: center;
    justify-content: space-between;
    min-height: 44px;
    font-family: var(--font-body, 'Inter', sans-serif);
    font-size: 13.5px;
    color: var(--ink-3, #475569);
    text-decoration: none;
    transition: color var(--dur-short, 180ms) ease;
  }

  .col-links a:hover {
    color: var(--ink-1, #09090b);
  }

  .link-tag {
    font-family: var(--font-mono, 'DM Mono', monospace);
    font-size: 9px;
    letter-spacing: 0.06em;
    color: var(--ink-5, #94a3b8);
    background: var(--ground, #ffffff);
    padding: 1px 6px;
    border-radius: var(--radius-xs, 2px);
    border: 1px solid var(--border-hairline, rgba(0, 0, 0, 0.06));
  }

  .verify-highlight {
    font-weight: 500;
    color: var(--ink-1, #09090b) !important;
  }

  /* ── Bottom Bar ──────────────────────────────────── */
  .footer-bottom {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-top: 28px;
    font-size: 12px;
    color: var(--ink-4, #64748b);
    flex-wrap: wrap;
    gap: 16px;
  }

  .social-channels {
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .social-channels a {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
    color: var(--ink-4, #64748b);
    text-decoration: none;
    transition: color var(--dur-short, 180ms) ease;
  }

  .social-channels a:hover {
    color: var(--ink-1, #09090b);
  }
</style>
