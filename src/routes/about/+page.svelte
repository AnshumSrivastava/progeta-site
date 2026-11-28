<script lang="ts">
  import SEO from "$lib/components/seo/SEO.svelte";
  import Icon from "$lib/components/ui/Icon.svelte";
  import {
    operationalMilestones,
    LINKEDIN_COMPANY_URL,
  } from "$lib/content/events-data";

  const beliefs = [
    {
      num: "01",
      title: "Every person carries something worth doing.",
      description:
        "You don’t need a grand vision or a five-year plan. You just need to care about something. Start there.",
    },
    {
      num: "02",
      title: "Access to growth should never be conditional.",
      description:
        "Geography, income, school quality — none of these should determine who receives the tools, knowledge, and community to grow.",
    },
    {
      num: "03",
      title: "Safe environments are not optional — they are foundational.",
      description:
        "People cannot build with full capacity when they do not feel safe. We create the conditions before we expect the output.",
    },
    {
      num: "04",
      title: "Individual growth without social responsibility is incomplete.",
      description:
        "We help people build for themselves. And we ask them to build for others, too. Individual duty is the counterweight to individual sovereignty.",
    },
  ];

  const initiatives = [
    {
      num: "01",
      layer: "EDUCATION",
      title: "LaunchPad",
      description:
        "Campus programmes, certification tracks, live-fire workshops, and student chapters. Real operational skills for people who want capability, not just credentials.",
      link: "/launchpad",
    },
    {
      num: "02",
      layer: "PRODUCT",
      title: "SelfOS",
      description:
        "A personal operating system for people who want to run their life the way they want to run it — intentionally, privately, and on their own terms.",
      link: "/selfos",
    },
    {
      num: "03",
      layer: "COMMUNITY",
      title: "InnerCircle",
      description:
        "A vetted circle of people who are serious about what they are doing with their time, held to the standard of showing up and contributing. Not a forum — a circle.",
      link: "/innercircle",
    },
    {
      num: "04",
      layer: "IN DEVELOPMENT",
      title: "Something New",
      description:
        "Architectural planning currently underway. Focused on collaborative intelligence and public infrastructure. Target release Q4 2026.",
      link: "/#initiatives",
    },
  ];
</script>

<SEO
  title="Mission & Principles — Progeta Technologies"
  description="Progeta Technologies exists to help people realise and achieve their dreams and goals. Founded in 2024 to close the gap between potential and reality."
/>

<div class="about-page">
  <!-- ─── HERO SECTION ─────────────────────────────────── -->
  <section class="about-hero" data-theme="light">
    <div class="content-container">
      <span class="meta-tag">PROGETA TECHNOLOGIES · MISSION</span>

      <h1 class="hero-title">
        A company with <span class="emphasis">one mission.</span>
      </h1>

      <p class="hero-lead">
        Progeta Technologies exists to help people realise and achieve their
        dreams and goals. That is not a tagline. It is the reason the company
        was founded, and the filter through which every decision is made.
      </p>

      <div class="hero-metrics-bar">
        <div class="metric-col">
          <span class="metric-num">2024</span>
          <span class="metric-label">Year Founded</span>
        </div>
        <div class="metric-col">
          <span class="metric-num">3</span>
          <span class="metric-label">Core Initiatives</span>
        </div>
        <div class="metric-col">
          <span class="metric-num">0%</span>
          <span class="metric-label">Data Monetised</span>
        </div>
        <div class="metric-col">
          <span class="metric-num">100%</span>
          <span class="metric-label">Mission-Driven</span>
        </div>
      </div>

      <figure class="studio-editorial-frame">
        <img
          src="/images/editorial/progeta-studio.jpg"
          alt="Progeta Technologies minimalist architectural engineering studio"
          width="1400"
          height="780"
          loading="eager"
        />
        <figcaption class="mono">ARCHITECTURE · EQUALITY · INTENTION · SOVEREIGNTY</figcaption>
      </figure>
    </div>
  </section>

  <!-- ─── THE OBSERVATION ──────────────────────────────── -->
  <section class="observation-section">
    <div class="content-container observation-grid">
      <div class="observation-meta">
        <span class="meta-tag">THE OBSERVATION</span>
        <h2 class="section-title">The gap is not about talent.</h2>
      </div>
      <div class="observation-content">
        <p class="lead-text">
          The gap between where people are and where they could be is not about
          talent. It is about access, environment, and systems. The right
          people, in the wrong environment, with the wrong tools, at the wrong
          time — do not build the lives they are capable of.
        </p>
        <p class="body-text">
          The people who build extraordinary lives are not necessarily more
          gifted. They had access to the right knowledge at the right time. They
          had community that held them to a standard. They had tools that
          respected their intelligence and their data. Progeta Technologies is
          being built to provide exactly that — for everyone.
        </p>
      </div>
    </div>
  </section>

  <!-- ─── THE ORIGIN ───────────────────────────────────── -->
  <section class="origin-section">
    <div class="content-container origin-grid">
      <div class="origin-left">
        <span class="meta-tag">THE ORIGIN</span>
        <h2 class="section-title">Founded in 2024.</h2>
        <div class="origin-quote-box">
          <p class="quote-text">
            “The answer was not another platform. It was a different kind of
            company — one built around a mission rather than a market.”
          </p>
        </div>
      </div>
      <div class="origin-right">
        <p class="body-text">
          The founding came from a simple observation about people with
          something inside them — motivation, curiosity, an unwillingness to
          settle — and systems around them that had no idea what to do with it.
          Education that prepared people for compliance, not capability. Tools
          that assumed you were a user, not a person. Communities that talked
          about doing things without ever doing them.
        </p>
        <p class="body-text">
          Three initiatives, each addressing a different dimension of the same
          problem. The mission comes first. Everything else is built to serve
          it.
        </p>
      </div>
    </div>
  </section>

  <!-- ─── THE FOUNDER'S DIRECTIVE ──────────────────────── -->
  <section class="directive-section">
    <div class="content-container">
      <div class="directive-card" data-theme="dark">
        <div class="directive-header">
          <span class="meta-tag-light">THE FOUNDER'S DIRECTIVE</span>
          <h2 class="directive-title">
            “Build with intention, or not at all.”
          </h2>
        </div>

        <div class="directive-body">
          <p>
            Progeta Technologies exists because we believe the current state of
            things is not final. Not for the world, and not for the people in
            it. We build for the person who looks at their life and thinks —
            there is more to do here than I am currently doing. Not more by
            someone else's definition. More by their own. The person who refuses
            to just complete their life and call it enough.
          </p>
          <p>
            Our work requires something specific from you — and you will know if
            you have it. It is for the person in the first month of college who
            has no idea what comes next but knows the standard path feels wrong.
            It is for the person five years into a career who wants to build
            their own system. It is for anyone who has stopped being satisfied
            with the default version of their life.
          </p>
          <p>
            Every decision we make — every product we build, every person we
            admit to InnerCircle, every partnership we sign — is measured
            against the mission. Not against revenue, not against growth
            metrics, not against what the market wants this quarter. Against the
            mission. If it does not serve the mission, we do not build it.
          </p>
        </div>

        <div class="directive-footer">
          <div class="founder-info">
            <span class="founder-name">Anshum Srivastava</span>
            <span class="founder-role"
              >Founder, Progeta Technologies · Est. 2024</span
            >
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- ─── HOW WE SHOW UP (INITIATIVES) ─────────────────── -->
  <section id="initiatives" class="initiatives-section">
    <div class="content-container">
      <div class="section-header-row">
        <div>
          <span class="meta-tag">HOW WE SHOW UP</span>
          <h2 class="section-title">Three initiatives. One mission.</h2>
        </div>
        <p class="section-subtext">
          Each initiative addresses a different dimension of the same problem.
          They are not separate products — they are three expressions of one
          answer.
        </p>
      </div>

      <div class="initiatives-grid">
        {#each initiatives as item}
          <a href={item.link} class="initiative-card">
            <div class="card-top">
              <span class="init-num">{item.num}</span>
              <span class="init-layer">{item.layer}</span>
            </div>
            <h3 class="init-title">{item.title}</h3>
            <p class="init-desc">{item.description}</p>
            <div class="card-footer">
              <span class="view-link">Explore Initiative</span>
              <Icon name="arrow_outward" size={18} />
            </div>
          </a>
        {/each}
      </div>
    </div>
  </section>

  <!-- ─── WHAT WE BELIEVE ──────────────────────────────── -->
  <section class="beliefs-section">
    <div class="content-container">
      <div class="section-header-center">
        <span class="meta-tag">WHAT WE BELIEVE</span>
        <h2 class="section-title">The things we will not compromise on.</h2>
        <p class="beliefs-subtext">
          Principles aren't true when they are convenient. They are true when
          sticking to them costs something.
        </p>
      </div>

      <div class="beliefs-grid">
        {#each beliefs as b}
          <div class="belief-card">
            <span class="belief-num">{b.num}</span>
            <h3 class="belief-title">{b.title}</h3>
            <p class="belief-desc">{b.description}</p>
          </div>
        {/each}
      </div>
    </div>
  </section>

  <!-- ─── WHAT WE HAVE DONE SO FAR (DARK BAND) ──────────── -->
  <section class="about-track-record" data-theme="dark">
    <div class="content-container">
      <div class="section-header-row">
        <div>
          <span class="meta-tag-dark mono">WHAT WE HAVE DONE SO FAR · TRACK RECORD</span>
          <h2 class="section-title-dark">Built and shipped since 2024.</h2>
        </div>
        <a
          href={LINKEDIN_COMPANY_URL}
          target="_blank"
          rel="noopener noreferrer"
          class="linkedin-cta-dark"
        >
          <span>Progeta on LinkedIn</span>
          <Icon name="arrow_outward" size={16} />
        </a>
      </div>

      <div class="about-milestones-grid">
        {#each operationalMilestones as m}
          <article class="about-milestone-card">
            <span class="milestone-meta mono">{m.period} · {m.category}</span>
            <h3>{m.title}</h3>
            <p>{m.detail}</p>
            <a href={m.href} class="milestone-action">
              <span>{m.ctaLabel}</span>
              <Icon name="arrow_forward" size={15} />
            </a>
          </article>
        {/each}
      </div>
    </div>
  </section>

  <!-- ─── CLOSING MANIFESTO ────────────────────────────── -->
  <section class="closing-section">
    <div class="content-container closing-card">
      <span class="meta-tag">THE WORK AHEAD</span>
      <h2 class="closing-title">Standards hold only when someone builds to them.</h2>
      <p class="closing-lead">
        LaunchPad, SelfOS, and InnerCircle are three instruments built around
        one premise: capability requires real systems, local-first tools, and
        people who keep their word. Whether you are running an engineering
        campus, preparing an organisation for DPDP accountability, or building
        your own operating system—if you care about doing the work properly,
        write to us.
      </p>
      <div class="closing-actions">
        <a href="/contact" class="btn-primary">
          <span>Start a Conversation</span>
          <Icon name="arrow_forward" size={16} />
        </a>
        <a href="mailto:support@progeta.in" class="contact-email-link">
          Direct correspondence: support@progeta.in
        </a>
      </div>
    </div>
  </section>
</div>

<style>
  .about-page {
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
  .meta-tag {
    display: inline-block;
    font-size: 0.75rem;
    font-weight: 700;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: #64748b;
    margin-bottom: 0.75rem;
  }

  .meta-tag-light {
    display: inline-block;
    font-size: 0.75rem;
    font-weight: 700;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: #94a3b8;
    margin-bottom: 0.75rem;
  }

  /* ─── HERO ─── */
  .about-hero {
    padding: clamp(4rem, 8vw, 7rem) 0 3.5rem;
    border-bottom: 1px solid rgba(0, 0, 0, 0.07);
    background: #ffffff;
  }

  .hero-title {
    font-size: clamp(2.5rem, 5vw, 4.25rem);
    font-weight: 700;
    letter-spacing: -0.035em;
    line-height: 1.1;
    color: #09090b;
    max-width: 900px;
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
    margin: 0 0 3.5rem;
  }

  .hero-metrics-bar {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 2rem;
    padding-top: 2.5rem;
    border-top: 1px solid rgba(0, 0, 0, 0.07);
  }

  .metric-num {
    display: block;
    font-size: 2.25rem;
    font-weight: 800;
    letter-spacing: -0.03em;
    color: #09090b;
    font-feature-settings: "tnum" 1;
  }

  .metric-label {
    font-size: 0.85rem;
    color: #64748b;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    margin-top: 0.25rem;
    display: block;
  }

  /* ─── OBSERVATION ─── */
  .observation-section {
    padding: clamp(4rem, 7vw, 6rem) 0;
    border-bottom: 1px solid rgba(0, 0, 0, 0.07);
    background: #fbfcfd;
  }

  .observation-grid {
    display: grid;
    grid-template-columns: 1fr 1.5fr;
    gap: 4rem;
    align-items: start;
  }

  .section-title {
    font-size: clamp(1.85rem, 3.2vw, 2.5rem);
    font-weight: 700;
    letter-spacing: -0.03em;
    line-height: 1.2;
    color: #09090b;
    margin: 0;
  }

  .lead-text {
    font-size: 1.25rem;
    line-height: 1.6;
    font-weight: 500;
    color: #09090b;
    margin: 0 0 1.5rem;
  }

  .body-text {
    font-size: 1.05rem;
    line-height: 1.7;
    color: #475569;
    margin: 0 0 1.5rem;
  }

  /* ─── ORIGIN ─── */
  .origin-section {
    padding: clamp(4rem, 7vw, 6rem) 0;
    border-bottom: 1px solid rgba(0, 0, 0, 0.07);
    background: #ffffff;
  }

  .origin-grid {
    display: grid;
    grid-template-columns: 1fr 1.5fr;
    gap: 4rem;
    align-items: start;
  }

  .origin-quote-box {
    margin-top: 2rem;
    padding: 1.75rem;
    background: #f8fafc;
    border-left: 3px solid #09090b;
    border-radius: 0 6px 6px 0;
  }

  .quote-text {
    font-size: 1.1rem;
    line-height: 1.55;
    font-weight: 600;
    color: #1e293b;
    margin: 0;
  }

  /* ─── FOUNDER DIRECTIVE ─── */
  .directive-section {
    padding: clamp(4rem, 7vw, 6rem) 0;
    background: #ffffff;
  }

  .directive-card {
    background: #09090b;
    color: #f8fafc;
    border-radius: 12px;
    padding: clamp(2.5rem, 5vw, 4.5rem);
  }

  .directive-title {
    font-size: clamp(2rem, 3.5vw, 3rem);
    font-weight: 700;
    letter-spacing: -0.03em;
    line-height: 1.15;
    color: #ffffff;
    margin: 0 0 2rem;
  }

  .directive-body p {
    font-size: 1.1rem;
    line-height: 1.75;
    color: #cbd5e1;
    margin-bottom: 1.5rem;
    max-width: 880px;
  }

  .directive-footer {
    margin-top: 3rem;
    padding-top: 2rem;
    border-top: 1px solid rgba(255, 255, 255, 0.15);
  }

  .founder-name {
    display: block;
    font-size: 1.1rem;
    font-weight: 700;
    color: #ffffff;
    letter-spacing: -0.01em;
  }

  .founder-role {
    display: block;
    font-size: 0.85rem;
    color: #94a3b8;
    margin-top: 0.25rem;
  }

  /* ─── INITIATIVES ─── */
  .initiatives-section {
    padding: clamp(4rem, 7vw, 6rem) 0;
    border-bottom: 1px solid rgba(0, 0, 0, 0.07);
    background: #f8fafc;
  }

  .section-header-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 3rem;
    align-items: flex-end;
    margin-bottom: 3.5rem;
  }

  .section-subtext {
    font-size: 1.1rem;
    line-height: 1.6;
    color: #64748b;
    margin: 0;
  }

  .initiatives-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
    gap: 1.5rem;
  }

  .initiative-card {
    background: #ffffff;
    border: 1px solid rgba(0, 0, 0, 0.08);
    border-radius: 8px;
    padding: 2rem;
    display: flex;
    flex-direction: column;
    text-decoration: none;
    transition:
      transform 0.2s ease,
      box-shadow 0.2s ease,
      border-color 0.2s ease;
  }

  .initiative-card:hover {
    transform: translateY(-2px);
    box-shadow: 0 12px 24px rgba(0, 0, 0, 0.04);
    border-color: rgba(0, 0, 0, 0.2);
  }

  .card-top {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1.25rem;
  }

  .init-num {
    font-size: 0.85rem;
    font-weight: 700;
    color: #94a3b8;
  }

  .init-layer {
    font-size: 0.7rem;
    font-weight: 700;
    letter-spacing: 0.08em;
    color: #475569;
    background: #f1f5f9;
    padding: 0.2rem 0.5rem;
    border-radius: 4px;
  }

  .init-title {
    font-size: 1.4rem;
    font-weight: 700;
    color: #09090b;
    margin: 0 0 0.75rem;
    letter-spacing: -0.02em;
  }

  .init-desc {
    font-size: 0.95rem;
    line-height: 1.6;
    color: #64748b;
    flex-grow: 1;
    margin: 0 0 1.75rem;
  }

  .card-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    min-height: 44px;
    padding-top: 1rem;
    border-top: 1px solid rgba(0, 0, 0, 0.06);
    color: #09090b;
    font-size: 0.85rem;
    font-weight: 600;
  }

  .view-link {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
  }

  /* ─── BELIEFS ─── */
  .beliefs-section {
    padding: clamp(4rem, 7vw, 6rem) 0;
    border-bottom: 1px solid rgba(0, 0, 0, 0.07);
    background: #ffffff;
  }

  .section-header-center {
    text-align: center;
    max-width: 720px;
    margin: 0 auto 3.5rem;
  }

  .beliefs-subtext {
    font-size: 1.1rem;
    color: #64748b;
    margin: 0.75rem 0 0;
  }

  .beliefs-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
    gap: 2rem;
  }

  .belief-card {
    padding: 2.25rem;
    background: #fbfcfd;
    border: 1px solid rgba(0, 0, 0, 0.07);
    border-radius: 8px;
  }

  .belief-num {
    display: inline-block;
    font-size: 1.25rem;
    font-weight: 800;
    color: #09090b;
    margin-bottom: 1.25rem;
    font-feature-settings: "tnum" 1;
  }

  .belief-title {
    font-size: 1.15rem;
    font-weight: 700;
    line-height: 1.4;
    color: #09090b;
    margin: 0 0 0.85rem;
  }

  .belief-desc {
    font-size: 0.95rem;
    line-height: 1.6;
    color: #64748b;
    margin: 0;
  }

  /* ─── CLOSING ─── */
  .closing-section {
    padding: clamp(4rem, 7vw, 6rem) 0;
    background: #ffffff;
  }

  .closing-card {
    text-align: center;
    max-width: 800px;
    margin: 0 auto;
  }

  .closing-title {
    font-size: clamp(2rem, 4vw, 3rem);
    font-weight: 700;
    letter-spacing: -0.03em;
    color: #09090b;
    margin: 0 0 1.25rem;
  }

  .closing-lead {
    font-size: 1.15rem;
    line-height: 1.7;
    color: #475569;
    margin: 0 0 2.5rem;
  }

  .closing-actions {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1.25rem;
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

  .contact-email-link {
    color: #64748b;
    font-size: 0.9rem;
    text-decoration: none;
  }

  .contact-email-link:hover {
    color: #09090b;
    text-decoration: underline;
  }

  /* ─── RESPONSIVE ─── */
  @media (max-width: 860px) {
    .observation-grid,
    .origin-grid,
    .section-header-row {
      grid-template-columns: 1fr;
      gap: 2rem;
    }

    .hero-metrics-bar {
      grid-template-columns: repeat(2, 1fr);
      gap: 1.5rem;
    }
  }

  @media (max-width: 560px) {
    .content-container {
      padding: 0 1.25rem;
    }

    .hero-metrics-bar {
      grid-template-columns: 1fr;
    }
  }

  .studio-editorial-frame {
    margin: 3rem 0 0;
    border: 1px solid #e4e4e7;
    border-radius: 14px;
    overflow: hidden;
    background: #f8fafc;
  }

  .studio-editorial-frame img {
    display: block;
    width: 100%;
    max-height: 440px;
    object-fit: cover;
  }

  .studio-editorial-frame figcaption {
    padding: 0.75rem 1rem;
    font-size: 0.75rem;
    letter-spacing: 0.1em;
    color: #52525b;
    border-top: 1px solid #e4e4e7;
  }

  .about-track-record {
    background: #09090b;
    color: #ffffff;
    padding: 5.5rem 0;
    border-top: 1px solid #27272a;
    border-bottom: 1px solid #27272a;
  }

  .meta-tag-dark {
    display: inline-block;
    font-size: 0.75rem;
    letter-spacing: 0.12em;
    color: #a1a1aa;
    margin-bottom: 0.75rem;
  }

  .section-title-dark {
    font-family: var(--font-display, "Outfit", sans-serif);
    font-size: clamp(1.85rem, 3vw, 2.5rem);
    font-weight: 700;
    margin: 0;
    color: #ffffff;
  }

  .linkedin-cta-dark {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    min-height: 44px;
    padding: 0.65rem 1.25rem;
    border-radius: 9999px;
    background: #ffffff;
    color: #09090b;
    font-size: 0.875rem;
    font-weight: 600;
    text-decoration: none;
  }

  .about-milestones-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1.5rem;
    margin-top: 2.5rem;
  }

  .about-milestone-card {
    background: #111114;
    border: 1px solid #27272a;
    border-radius: 14px;
    padding: 1.75rem;
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
  }

  .milestone-meta {
    font-size: 0.75rem;
    letter-spacing: 0.08em;
    color: #a1a1aa;
  }

  .about-milestone-card h3 {
    margin: 0;
    font-family: var(--font-display, "Outfit", sans-serif);
    font-size: 1.2rem;
    color: #ffffff;
  }

  .about-milestone-card p {
    margin: 0;
    color: #d4d4d8;
    font-size: 0.94rem;
    line-height: 1.6;
  }

  .milestone-action {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
    gap: 0.4rem;
    margin-top: auto;
    padding-top: 0.5rem;
    color: #ffffff;
    font-size: 0.85rem;
    font-weight: 600;
    text-decoration: none;
  }

  @media (max-width: 800px) {
    .about-milestones-grid {
      grid-template-columns: 1fr;
    }
  }
</style>
