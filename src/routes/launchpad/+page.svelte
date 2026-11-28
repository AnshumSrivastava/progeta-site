<script lang="ts">
  import SEO from "$lib/components/seo/SEO.svelte";
  import Icon from "$lib/components/ui/Icon.svelte";

  const stages = [
    {
      num: "STAGE 01",
      title: "Tracks",
      subtitle: "Six-month operational certification",
      description:
        "Comprehensive programmes in specialised cybersecurity domains. Built around real operations rather than academic exercises. Ends with a rigorous, verifiable credential.",
      cta: "Explore Tracks",
      href: "#tracks",
    },
    {
      num: "STAGE 02",
      title: "Workshops",
      subtitle: "Live-fire simulation environments",
      description:
        "Half-day to full-day immersive exercises with no lecture slides. You operate in live sandboxes: real banking apps, real SIEMs, and live attacker traffic.",
      cta: "View Workshops",
      href: "/workshops",
    },
    {
      num: "STAGE 03",
      title: "Chapters",
      subtitle: "Student-led campus ecosystems",
      description:
        "Autonomous chapters hosted at partner universities. Progeta Technologies provides the infrastructure, challenges, and training; students lead and build community.",
      cta: "Start a Chapter",
      href: "#colleges",
    },
    {
      num: "STAGE 04",
      title: "Certifications",
      subtitle: "Verifiable proof of capability",
      description:
        "Cryptographically signed credentials issued upon passing live operational assessments. Directly verifiable by employers at progeta.tech/verify.",
      cta: "View Standards",
      href: "/verify",
    },
  ];

  const tracks = [
    {
      id: "soc-analyst",
      num: "01",
      title: "Tier-1 SOC Analyst",
      category: "DEFENSIVE OPERATIONS",
      duration: "6 Months",
      pace: "Live Fire",
      description:
        "Survive intense alert shifts in simulated enterprise networks. Master SIEM deployment, log triage, threat hunting, and incident escalation under pressure.",
      competencies: [
        "SIEM Architecture & Elastic/Splunk Rules",
        "Network Packet Analysis (Wireshark & Zeek)",
        "Incident Triage & Playbook Execution",
        "MITRE ATT&CK Alert Mapping",
      ],
      role: "Junior SOC Analyst / Incident Responder",
    },
    {
      id: "offensive-security",
      num: "02",
      title: "Offensive Security Specialist",
      category: "RED TEAMING & APPSEC",
      duration: "6 Months",
      pace: "Live Fire",
      description:
        "Exploit modern enterprise attack surfaces. Find zero-day-style flaws in target web APIs, bypass flawed mitigations, and craft responsible disclosure reports.",
      competencies: [
        "OWASP Top 10 Deep Exploitation",
        "Burp Suite Professional Automation",
        "Privilege Escalation (Linux & Windows)",
        "Professional Vulnerability Reporting",
      ],
      role: "Penetration Tester / Security Consultant",
    },
    {
      id: "cloud-security",
      num: "03",
      title: "Cloud Security Engineer",
      category: "INFRASTRUCTURE HARDENING",
      duration: "6 Months",
      pace: "Live Fire",
      description:
        "Audit and harden AWS and Azure multi-account topologies. Remediate misconfigured IAM policies, secure container pipelines, and enforce compliance as code.",
      competencies: [
        "AWS/Azure IAM & Least Privilege",
        "Docker & Kubernetes Hardening",
        "Terraform & Security Compliance Automation",
        "Cloud Trail Auditing & Detection",
      ],
      role: "Cloud Security Associate / DevSecOps Engineer",
    },
    {
      id: "threat-intel",
      num: "04",
      title: "Cyber Threat Intelligence Analyst",
      category: "ADVERSARY PROFILING",
      duration: "6 Months",
      pace: "Live Fire",
      description:
        "Track advanced adversary groups. Dissect attack indicators, pivot across OSINT infrastructure, and produce actionable intelligence briefs for operational leadership.",
      competencies: [
        "Adversary TTP & Campaign Profiling",
        "OSINT & Infrastructure Reconnaissance",
        "YARA & Sigma Detection Authoring",
        "Strategic & Tactical Threat Reporting",
      ],
      role: "Threat Intelligence Analyst / Threat Hunter",
    },
  ];
</script>

<SEO
  title="LaunchPad — Progeta Technologies"
  description="Real operational capability through live-fire cybersecurity tracks, hands-on workshops, student chapters, and verifiable credentials."
/>

<div class="launchpad-page">
  <!-- ─── HERO SECTION ─────────────────────────────────── -->
  <section class="launchpad-hero" data-theme="light">
    <div class="content-container">
      <span class="meta-tag">LAUNCHPAD · INITIATIVE 01</span>

      <h1 class="hero-title">
        Your education prepared you for a path.<br />
        <span class="emphasis">What if you want to make your own?</span>
      </h1>

      <p class="hero-lead">
        LaunchPad is Progeta Technologies' education initiative. Real skills
        through live-fire cybersecurity tracks, hands-on workshops, student
        chapters, and verifiable credentials — for people who want capability,
        not just credentials.
      </p>

      <div class="hero-actions">
        <a href="#tracks" class="btn-primary">
          <span>Explore Tracks</span>
          <Icon name="arrow_forward" size={16} />
        </a>
        <a href="#colleges" class="btn-secondary">
          <span>Offices & Colleges</span>
          <Icon name="arrow_outward" size={16} />
        </a>
      </div>

      <div class="hero-stats-strip">
        <div class="strip-item">
          <span class="strip-num">04</span>
          <span class="strip-label">Operational Stages</span>
        </div>
        <div class="strip-item">
          <span class="strip-num">6 Mo</span>
          <span class="strip-label">Track Duration</span>
        </div>
        <div class="strip-item">
          <span class="strip-num">100%</span>
          <span class="strip-label">Live Environments</span>
        </div>
        <div class="strip-item">
          <span class="strip-num">Zero</span>
          <span class="strip-label">Multiple-Choice Tests</span>
        </div>
      </div>
    </div>
  </section>

  <!-- ─── HOW LAUNCHPAD WORKS (4 STAGES) ───────────────── -->
  <section class="stages-section">
    <div class="content-container">
      <div class="section-header">
        <span class="meta-tag">HOW LAUNCHPAD WORKS</span>
        <h2 class="section-title">One ecosystem. Four stages.</h2>
        <p class="section-subtitle">
          Every student moves through LaunchPad at their own pace. The four
          stages build on each other — but you can enter at any point.
        </p>
      </div>

      <div class="stages-grid">
        {#each stages as stage}
          <div class="stage-card">
            <div class="stage-top">
              <span class="stage-num">{stage.num}</span>
            </div>
            <h3 class="stage-title">{stage.title}</h3>
            <span class="stage-subtitle">{stage.subtitle}</span>
            <p class="stage-desc">{stage.description}</p>
            <div class="stage-action">
              <a href={stage.href} class="stage-link">
                <span>{stage.cta}</span>
                <Icon name="chevron_right" size={16} />
              </a>
            </div>
          </div>
        {/each}
      </div>
    </div>
  </section>

  <!-- ─── OPERATIONAL TRACKS ───────────────────────────── -->
  <section id="tracks" class="tracks-section">
    <div class="content-container">
      <div class="section-header-split">
        <div>
          <span class="meta-tag">FOR STUDENTS</span>
          <h2 class="section-title">Your track to real capability.</h2>
        </div>
        <p class="header-split-text">
          Start with a track in your area of interest. Each track is six months
          and ends with a credential that signals real capability to employers —
          not just attendance.
        </p>
      </div>

      <div class="tracks-grid">
        {#each tracks as track}
          <div class="track-card">
            <div class="track-header">
              <div class="track-meta-row">
                <span class="track-category">{track.category}</span>
                <span class="track-duration">{track.duration}</span>
              </div>
              <h3 class="track-title">{track.title}</h3>
              <p class="track-desc">{track.description}</p>
            </div>

            <div class="track-curriculum">
              <span class="curriculum-heading">Operational Competencies:</span>
              <ul class="competency-list">
                {#each track.competencies as comp}
                  <li class="competency-item">
                    <Icon name="check_circle" size={16} />
                    <span>{comp}</span>
                  </li>
                {/each}
              </ul>
            </div>

            <div class="track-footer">
              <div class="target-role">
                <span class="role-label">TARGET ROLE:</span>
                <span class="role-title">{track.role}</span>
              </div>
              <a
                href="/contact?subject=Track%20Inquiry%20{track.id}"
                class="track-apply-btn"
              >
                <span>Apply for Track</span>
                <Icon name="arrow_forward" size={16} />
              </a>
            </div>
          </div>
        {/each}
      </div>
    </div>
  </section>

  <!-- ─── FOR INSTITUTIONS, OFFICES & CAMPUSES ─────────── -->
  <section id="colleges" class="institutions-section">
    <div class="content-container">
      <div class="institution-card" data-theme="dark">
        <div class="inst-content">
          <span class="meta-tag-inst"
            >FOR OFFICES & COLLEGES · CONTACT FOR COSTING</span
          >
          <h2 class="inst-title">Bring Progeta to your office or campus.</h2>
          <p class="inst-lead">
            From DPDP readiness sessions for corporate teams to hands-on AI
            Cybersecurity intensives and student chapters for colleges.
            Custom-scoped with verifiable outcomes.
          </p>
          <div class="inst-points">
            <div class="point-item">
              <Icon name="gavel" size={20} grade={-25} />
              <div>
                <strong
                  >DPDP Sessions for Corporate Offices (support@progeta.in)</strong
                >
                <p>
                  Practical Digital Personal Data Protection Act readiness
                  covering consent architecture, data fiduciary governance, and
                  breach tabletop drills.
                </p>
              </div>
            </div>
            <div class="point-item">
              <Icon name="psychology" size={20} grade={-25} />
              <div>
                <strong
                  >AI Cybersecurity for Colleges (support@progeta.in)</strong
                >
                <p>
                  Live campus intensives on LLM threat modelling, prompt
                  injection defense, adversarial ML, and AI-augmented security
                  operations.
                </p>
              </div>
            </div>
            <div class="point-item">
              <Icon name="corporate_fare" size={20} grade={-25} />
              <div>
                <strong>Student-Led Chapters & Live-Fire Labs</strong>
                <p>
                  We provide platform infrastructure, browser-accessible
                  environments, and leadership training; graduates hold
                  verifiable credentials.
                </p>
              </div>
            </div>
          </div>
          <div class="inst-cta-row">
            <a href="/contact?subject=dpdp" class="btn-inst-primary">
              <span>DPDP Corporate Inquiry</span>
              <Icon name="arrow_forward" size={16} />
            </a>
            <a
              href="/contact?subject=ai-cybersecurity"
              class="btn-inst-primary"
            >
              <span>AI Cybersecurity College Inquiry</span>
              <Icon name="arrow_forward" size={16} />
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- ─── ADVISORY BANNER ──────────────────────────────── -->
  <section class="advisory-section">
    <div class="content-container advisory-inner">
      <div>
        <h3 class="advisory-title">Not sure where to start?</h3>
        <p class="advisory-text">
          Tell us where you are and what kind of work you want to do. We'll
          point you to the right track or the right session.
        </p>
      </div>
      <a href="/contact" class="btn-primary">
        <span>Talk to Us</span>
        <Icon name="arrow_forward" size={16} />
      </a>
    </div>
  </section>
</div>

<style>
  .launchpad-page {
    background-color: var(--ground, #ffffff);
    color: var(--ink-1, #09090b);
    font-family: var(--font-sans, system-ui, -apple-system, sans-serif);
    min-height: 100vh;
  }

  .content-container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 2rem;
  }

  /* ─── TAGS & LABELS ─── */
  .header-tag {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.35rem 0.85rem;
    background: #f1f5f9;
    border: 1px solid rgba(0, 0, 0, 0.08);
    border-radius: 9999px;
    margin-bottom: 2rem;
  }

  .tag-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: #09090b;
  }

  .tag-label {
    font-size: 0.75rem;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: #475569;
  }

  .meta-tag {
    display: inline-block;
    font-size: 0.75rem;
    font-weight: 700;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: #64748b;
    margin-bottom: 0.75rem;
  }

  .meta-tag-inst {
    display: inline-block;
    font-size: 0.75rem;
    font-weight: 700;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: #94a3b8;
    margin-bottom: 1rem;
  }

  /* ─── HERO ─── */
  .launchpad-hero {
    padding: clamp(4rem, 8vw, 7rem) 0 3.5rem;
    border-bottom: 1px solid rgba(0, 0, 0, 0.07);
    background: #ffffff;
  }

  .hero-title {
    font-size: clamp(2.4rem, 5vw, 4.25rem);
    font-weight: 700;
    letter-spacing: -0.035em;
    line-height: 1.1;
    color: #09090b;
    max-width: 960px;
    margin: 0 0 1.75rem;
  }

  .hero-title .emphasis {
    color: #475569;
    font-weight: 600;
  }

  .hero-lead {
    font-size: clamp(1.15rem, 2vw, 1.35rem);
    line-height: 1.6;
    color: #475569;
    max-width: 820px;
    margin: 0 0 2.5rem;
  }

  .hero-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 1rem;
    margin-bottom: 3.5rem;
  }

  .btn-primary {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    background: #09090b;
    color: #ffffff;
    font-weight: 600;
    font-size: 0.95rem;
    padding: 0.85rem 1.75rem;
    border-radius: 6px;
    text-decoration: none;
    transition: background 0.2s ease;
  }

  .btn-primary:hover {
    background: #27272a;
  }

  .btn-secondary {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    background: #f8fafc;
    color: #09090b;
    font-weight: 600;
    font-size: 0.95rem;
    padding: 0.85rem 1.75rem;
    border: 1px solid rgba(0, 0, 0, 0.12);
    border-radius: 6px;
    text-decoration: none;
    transition:
      background 0.2s ease,
      border-color 0.2s ease;
  }

  .btn-secondary:hover {
    background: #f1f5f9;
    border-color: rgba(0, 0, 0, 0.2);
  }

  .hero-stats-strip {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 2rem;
    padding-top: 2.5rem;
    border-top: 1px solid rgba(0, 0, 0, 0.07);
  }

  .strip-num {
    display: block;
    font-size: 2.25rem;
    font-weight: 800;
    letter-spacing: -0.03em;
    color: #09090b;
    font-feature-settings: "tnum" 1;
  }

  .strip-label {
    font-size: 0.85rem;
    color: #64748b;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    margin-top: 0.25rem;
    display: block;
  }

  /* ─── STAGES ─── */
  .stages-section {
    padding: clamp(4rem, 7vw, 6rem) 0;
    border-bottom: 1px solid rgba(0, 0, 0, 0.07);
    background: #fbfcfd;
  }

  .section-header {
    max-width: 720px;
    margin-bottom: 3.5rem;
  }

  .section-title {
    font-size: clamp(2rem, 3.5vw, 2.75rem);
    font-weight: 700;
    letter-spacing: -0.03em;
    line-height: 1.15;
    color: #09090b;
    margin: 0 0 1rem;
  }

  .section-subtitle {
    font-size: 1.1rem;
    line-height: 1.6;
    color: #64748b;
    margin: 0;
  }

  .stages-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
    gap: 1.5rem;
  }

  .stage-card {
    background: #ffffff;
    border: 1px solid rgba(0, 0, 0, 0.08);
    border-radius: 8px;
    padding: 2.25rem;
    display: flex;
    flex-direction: column;
    transition:
      transform 0.2s ease,
      box-shadow 0.2s ease,
      border-color 0.2s ease;
  }

  .stage-card:hover {
    transform: translateY(-2px);
    box-shadow: 0 12px 24px rgba(0, 0, 0, 0.04);
    border-color: rgba(0, 0, 0, 0.2);
  }

  .stage-top {
    margin-bottom: 1.25rem;
  }

  .stage-num {
    font-size: 0.75rem;
    font-weight: 700;
    letter-spacing: 0.08em;
    color: #64748b;
    background: #f1f5f9;
    padding: 0.25rem 0.6rem;
    border-radius: 4px;
  }

  .stage-title {
    font-size: 1.5rem;
    font-weight: 700;
    color: #09090b;
    margin: 0 0 0.35rem;
    letter-spacing: -0.02em;
  }

  .stage-subtitle {
    font-size: 0.85rem;
    font-weight: 600;
    color: #09090b;
    margin-bottom: 1rem;
    display: block;
  }

  .stage-desc {
    font-size: 0.95rem;
    line-height: 1.6;
    color: #64748b;
    flex-grow: 1;
    margin: 0 0 1.75rem;
  }

  .stage-action {
    padding-top: 1rem;
    border-top: 1px solid rgba(0, 0, 0, 0.06);
  }

  .stage-link {
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
    font-size: 0.85rem;
    font-weight: 600;
    color: #09090b;
    text-decoration: none;
    transition: gap 0.2s ease;
  }

  .stage-link:hover {
    gap: 0.6rem;
  }

  /* ─── TRACKS ─── */
  .tracks-section {
    padding: clamp(4rem, 7vw, 6rem) 0;
    border-bottom: 1px solid rgba(0, 0, 0, 0.07);
    background: #ffffff;
  }

  .section-header-split {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 3rem;
    align-items: flex-end;
    margin-bottom: 3.5rem;
  }

  .header-split-text {
    font-size: 1.1rem;
    line-height: 1.6;
    color: #64748b;
    margin: 0;
  }

  .tracks-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(500px, 1fr));
    gap: 2rem;
  }

  .track-card {
    background: #fbfcfd;
    border: 1px solid rgba(0, 0, 0, 0.08);
    border-radius: 8px;
    padding: 2.5rem;
    display: flex;
    flex-direction: column;
  }

  .track-meta-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1rem;
  }

  .track-category {
    font-size: 0.75rem;
    font-weight: 700;
    letter-spacing: 0.08em;
    color: #475569;
    background: #f1f5f9;
    padding: 0.25rem 0.6rem;
    border-radius: 4px;
  }

  .track-duration {
    font-size: 0.85rem;
    font-weight: 600;
    color: #64748b;
  }

  .track-title {
    font-size: 1.6rem;
    font-weight: 700;
    color: #09090b;
    margin: 0 0 0.85rem;
    letter-spacing: -0.02em;
  }

  .track-desc {
    font-size: 1rem;
    line-height: 1.6;
    color: #475569;
    margin: 0 0 1.75rem;
  }

  .track-curriculum {
    padding: 1.5rem 0;
    border-top: 1px solid rgba(0, 0, 0, 0.06);
    border-bottom: 1px solid rgba(0, 0, 0, 0.06);
    margin-bottom: 1.75rem;
  }

  .curriculum-heading {
    display: block;
    font-size: 0.8rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    color: #64748b;
    margin-bottom: 1rem;
  }

  .competency-list {
    list-style: none;
    padding: 0;
    margin: 0;
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
  }

  .competency-item {
    display: flex;
    align-items: flex-start;
    gap: 0.75rem;
    font-size: 0.95rem;
    color: #1e293b;
    line-height: 1.4;
  }

  .competency-item :global(.check-icon) {
    color: #09090b;
    flex-shrink: 0;
    margin-top: 2px;
  }

  .track-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: auto;
  }

  .role-label {
    display: block;
    font-size: 0.75rem;
    font-weight: 700;
    letter-spacing: 0.05em;
    color: #94a3b8;
  }

  .role-title {
    display: block;
    font-size: 0.95rem;
    font-weight: 600;
    color: #09090b;
  }

  .track-apply-btn {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    background: #09090b;
    color: #ffffff;
    font-weight: 600;
    font-size: 0.85rem;
    padding: 0.65rem 1.25rem;
    border-radius: 6px;
    text-decoration: none;
    transition: background 0.2s ease;
  }

  .track-apply-btn:hover {
    background: #27272a;
  }

  /* ─── INSTITUTIONS ─── */
  .institutions-section {
    padding: clamp(4rem, 7vw, 6rem) 0;
    background: #ffffff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.07);
  }

  .institution-card {
    background: #09090b;
    color: #ffffff;
    border-radius: 12px;
    padding: clamp(2.5rem, 5vw, 4.5rem);
  }

  .inst-title {
    font-size: clamp(2rem, 3.5vw, 3rem);
    font-weight: 700;
    letter-spacing: -0.03em;
    line-height: 1.15;
    color: #ffffff;
    margin: 0 0 1.25rem;
  }

  .inst-lead {
    font-size: 1.15rem;
    line-height: 1.6;
    color: #cbd5e1;
    max-width: 800px;
    margin: 0 0 3rem;
  }

  .inst-points {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 2.5rem;
    margin-bottom: 3rem;
  }

  .point-item {
    display: flex;
    gap: 1.25rem;
  }

  .point-item :global(.point-icon) {
    color: #f8fafc;
    flex-shrink: 0;
    margin-top: 3px;
  }

  .point-item strong {
    display: block;
    font-size: 1.1rem;
    color: #ffffff;
    margin-bottom: 0.5rem;
  }

  .point-item p {
    font-size: 0.95rem;
    line-height: 1.55;
    color: #94a3b8;
    margin: 0;
  }

  .inst-cta-row {
    display: flex;
    align-items: center;
    gap: 1.5rem;
    padding-top: 2rem;
    border-top: 1px solid rgba(255, 255, 255, 0.15);
  }

  .btn-inst-primary {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    background: #ffffff;
    color: #09090b;
    font-weight: 600;
    font-size: 0.95rem;
    padding: 0.85rem 1.75rem;
    border-radius: 6px;
    text-decoration: none;
    transition: background 0.2s ease;
  }

  .btn-inst-primary:hover {
    background: #e2e8f0;
  }

  .inst-contact-sub {
    color: #94a3b8;
    font-size: 0.9rem;
  }

  /* ─── ADVISORY ─── */
  .advisory-section {
    padding: clamp(3.5rem, 5vw, 5rem) 0;
    background: #fbfcfd;
  }

  .advisory-inner {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 2rem;
    flex-wrap: wrap;
  }

  .advisory-title {
    font-size: 1.75rem;
    font-weight: 700;
    color: #09090b;
    margin: 0 0 0.5rem;
    letter-spacing: -0.02em;
  }

  .advisory-text {
    font-size: 1.05rem;
    color: #64748b;
    margin: 0;
    max-width: 600px;
  }

  /* ─── RESPONSIVE ─── */
  @media (max-width: 900px) {
    .section-header-split {
      grid-template-columns: 1fr;
      gap: 1.5rem;
    }

    .tracks-grid {
      grid-template-columns: 1fr;
    }

    .hero-stats-strip {
      grid-template-columns: repeat(2, 1fr);
      gap: 1.5rem;
    }
  }

  @media (max-width: 600px) {
    .content-container {
      padding: 0 1.25rem;
    }

    .hero-stats-strip {
      grid-template-columns: 1fr;
    }

    .inst-cta-row {
      flex-direction: column;
      align-items: flex-start;
    }
  }
</style>
