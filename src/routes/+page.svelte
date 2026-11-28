<script lang="ts">
  import SEO from "$lib/components/seo/SEO.svelte";
  import Icon from "$lib/components/ui/Icon.svelte";
  import SovereignCore3D from "$lib/components/animations/SovereignCore3D.svelte";
  import { fly, fade } from "svelte/transition";
  import { cubicOut } from "svelte/easing";
  import { onMount, onDestroy } from "svelte";

  const DPDP_MAILTO =
    "mailto:support@progeta.in?subject=DPDP%20Corporate%20Session%20Inquiry";
  const AI_MAILTO =
    "mailto:support@progeta.in?subject=AI%20Cybersecurity%20Campus%20Inquiry";

  // ── ORGANIZATION + WEBSITE JSON-LD ─────────────────────────
  const homeSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://www.progeta.in/#organization",
        name: "Progeta Technologies",
        url: "https://www.progeta.in",
        logo: "https://www.progeta.in/full_official.svg",
        email: "support@progeta.in",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Bengaluru",
          addressRegion: "KA",
          addressCountry: "IN",
        },
        knowsAbout: [
          "DPDP Act Compliance",
          "AI Cybersecurity",
          "Local-First Software",
          "DevSecOps",
          "Cyber Threat Intelligence",
        ],
      },
      {
        "@type": "WebSite",
        "@id": "https://www.progeta.in/#website",
        url: "https://www.progeta.in",
        name: "Progeta Technologies",
        publisher: { "@id": "https://www.progeta.in/#organization" },
      },
    ],
  };

  // ── LIVE IST CORPORATE CLOCK ───────────────────────────────
  let istClock = $state("BLR, IND · IST --:-- · CORPORATE & CAMPUS");
  let istInterval: ReturnType<typeof setInterval> | null = null;

  function updateIstClock() {
    const formatted = new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).format(new Date());
    istClock = `BLR, IND · IST ${formatted} · CORPORATE & CAMPUS`;
  }

  // ── KINETIC CARD INDEX RAIL & INTERACTIONS ────────────────
  const deckCards = [
    {
      id: "foundation",
      num: "01",
      label: "Foundation",
      theme: "light" as const,
    },
    { id: "dpdp", num: "02", label: "DPDP Corporate", theme: "dark" as const },
    {
      id: "ai-cybersecurity",
      num: "03",
      label: "AI Cybersecurity",
      theme: "light" as const,
    },
    { id: "axioms", num: "04", label: "Principles", theme: "dark" as const },
    { id: "launchpad", num: "05", label: "LaunchPad", theme: "light" as const },
    { id: "selfos", num: "06", label: "SelfOS", theme: "dark" as const },
    {
      id: "innercircle",
      num: "07",
      label: "InnerCircle",
      theme: "light" as const,
    },
    { id: "covenant", num: "08", label: "Covenant", theme: "dark" as const },
  ];

  let activeCardId = $state("foundation");
  let railIsDark = $derived(
    deckCards.find((c) => c.id === activeCardId)?.theme === "dark",
  );

  function jumpToCard(id: string) {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  // Tactile Magnetic Button Micro-Physics (desktop fine-pointer only)
  function magnetic(node: HTMLElement) {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches)
      return;

    let rect: DOMRect | null = null;
    let innerElements: HTMLElement[] = [];

    function updateInnerElements() {
      innerElements = Array.from(node.children) as HTMLElement[];
    }

    function onEnter() {
      rect = node.getBoundingClientRect();
      updateInnerElements();
      node.style.transition =
        "background-color 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease";
      for (const el of innerElements) {
        el.style.transition = "none";
      }
    }
    function onMove(e: MouseEvent) {
      if (!rect) rect = node.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const dx = (e.clientX - centerX) * 0.22;
      const dy = (e.clientY - centerY) * 0.2;

      node.style.transform = `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0)`;

      const innerDx = (dx * 0.08).toFixed(2);
      const innerDy = (dy * 0.08).toFixed(2);
      for (const el of innerElements) {
        el.style.transform = `translate3d(${innerDx}px, ${innerDy}px, 0)`;
      }
    }
    function onLeave() {
      rect = null;
      const spring =
        "transform 0.45s cubic-bezier(0.175, 0.885, 0.32, 1.275)";
      node.style.transition = `${spring}, background-color 0.2s ease, border-color 0.2s ease`;
      node.style.transform = "translate3d(0, 0, 0)";

      for (const el of innerElements) {
        el.style.transition = spring;
        el.style.transform = "translate3d(0, 0, 0)";
      }
    }
    node.addEventListener("mouseenter", onEnter, { passive: true });
    node.addEventListener("mousemove", onMove, { passive: true });
    node.addEventListener("mouseleave", onLeave);
    return {
      destroy() {
        node.removeEventListener("mouseenter", onEnter);
        node.removeEventListener("mousemove", onMove);
        node.removeEventListener("mouseleave", onLeave);
      },
    };
  }

  // Dynamic Cursor Border & Surface Illumination (Mridul Narnaulia fluid sheen)
  function sheen(node: HTMLElement) {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches)
      return;

    let rect: DOMRect | null = null;
    let rafId: number | null = null;
    let clientX = 0;
    let clientY = 0;

    function update() {
      if (!rect) return;
      const px = Math.max(
        0,
        Math.min(100, ((clientX - rect.left) / rect.width) * 100),
      );
      const py = Math.max(
        0,
        Math.min(100, ((clientY - rect.top) / rect.height) * 100),
      );
      node.style.setProperty("--mx", `${px.toFixed(1)}%`);
      node.style.setProperty("--my", `${py.toFixed(1)}%`);
      rafId = null;
    }

    function onEnter() {
      rect = node.getBoundingClientRect();
      node.style.setProperty("--sheen-opacity", "1");
    }
    function onMove(e: MouseEvent) {
      clientX = e.clientX;
      clientY = e.clientY;
      if (!rect) rect = node.getBoundingClientRect();
      if (rafId === null) {
        rafId = requestAnimationFrame(update);
      }
    }
    function onLeave() {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      rect = null;
      node.style.setProperty("--sheen-opacity", "0");
    }
    node.addEventListener("mouseenter", onEnter, { passive: true });
    node.addEventListener("mousemove", onMove, { passive: true });
    node.addEventListener("mouseleave", onLeave);
    return {
      destroy() {
        if (rafId !== null) cancelAnimationFrame(rafId);
        node.removeEventListener("mouseenter", onEnter);
        node.removeEventListener("mousemove", onMove);
        node.removeEventListener("mouseleave", onLeave);
      },
    };
  }

  let prefersReduced = $state(false);
  let gsapCtx: { revert: () => void } | null = null;
  let railObserver: IntersectionObserver | null = null;

  // ── AMBIENT ILLUMINATION FOR DARK CHAPTERS ────────────────
  let mouseX = $state(50);
  let mouseY = $state(50);

  function handleMouseMove(e: MouseEvent) {
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    mouseX = Math.round(((e.clientX - rect.left) / rect.width) * 100);
    mouseY = Math.round(((e.clientY - rect.top) / rect.height) * 100);
  }

  // ── CARD 1: QUIET ARCHITECTURAL FIELD (HERO CANVAS) ───────
  let heroCanvasEl: HTMLCanvasElement | null = $state(null);
  let heroRafId: number;
  let heroIsVisible = true;
  let heroMouseX = -9999;
  let heroMouseY = -9999;

  interface FieldNode {
    x: number;
    y: number;
    vx: number;
    vy: number;
    size: number;
    alpha: number;
  }

  onMount(() => {
    if (!heroCanvasEl) return;
    const canvas = heroCanvasEl;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    let width = 0;
    let height = 0;

    function resize() {
      if (!canvas || !ctx) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.parentElement?.clientWidth || window.innerWidth;
      height = canvas.parentElement?.clientHeight || window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener("resize", resize);

    const count = Math.min(40, Math.floor((width * height) / 24000));
    const nodes: FieldNode[] = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.32,
      vy: (Math.random() - 0.5) * 0.32,
      size: Math.random() * 1.5 + 0.7,
      alpha: Math.random() * 0.25 + 0.08,
    }));

    function drawFrame(animatePositions: boolean) {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < nodes.length; i++) {
        const p = nodes[i];
        if (animatePositions) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0 || p.x > width) p.vx *= -1;
          if (p.y < 0 || p.y > height) p.vy *= -1;

          const dx = heroMouseX - p.x;
          const dy = heroMouseY - p.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 150 && dist > 0) {
            const force = (150 - dist) / 150;
            p.x -= (dx / dist) * force * 0.9;
            p.y -= (dy / dist) * force * 0.9;
          }
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(9, 9, 11, ${p.alpha})`;
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j++) {
          const p2 = nodes[j];
          const cdx = p.x - p2.x;
          const cdy = p.y - p2.y;
          const cdist = Math.sqrt(cdx * cdx + cdy * cdy);
          if (cdist < 155) {
            const lineAlpha = (1 - cdist / 155) * 0.07;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(9, 9, 11, ${lineAlpha})`;
            ctx.lineWidth = 0.75;
            ctx.stroke();
          }
        }
      }
    }

    if (reducedMotion) {
      drawFrame(false);
      return () => window.removeEventListener("resize", resize);
    }

    function handleHeroMouseMove(e: MouseEvent) {
      if (!heroIsVisible) return;
      const rect = canvas.getBoundingClientRect();
      heroMouseX = e.clientX - rect.left;
      heroMouseY = e.clientY - rect.top;
    }
    window.addEventListener("mousemove", handleHeroMouseMove, {
      passive: true,
    });

    const observer = new IntersectionObserver(([entry]) => {
      heroIsVisible = entry.isIntersecting;
    });
    observer.observe(canvas);

    function loop() {
      if (heroIsVisible) {
        drawFrame(true);
      }
      heroRafId = requestAnimationFrame(loop);
    }
    heroRafId = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleHeroMouseMove);
      observer.disconnect();
      cancelAnimationFrame(heroRafId);
      railObserver?.disconnect();
      gsapCtx?.revert();
    };
  });

  onMount(() => {
    let aborted = false;
    updateIstClock();
    istInterval = setInterval(updateIstClock, 1000);
    prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    // Card Index Rail IntersectionObserver
    const sections = document.querySelectorAll<HTMLElement>(
      ".fullscreen-card[id]",
    );
    railObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.target.id) {
            activeCardId = entry.target.id;
          }
        }
      },
      { threshold: 0.4 },
    );
    sections.forEach((s) => railObserver?.observe(s));

    // Single Deterministic GSAP ScrollTrigger Choreography (Benchmark-grade storytelling rhythm)
    if (!prefersReduced) {
      Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(
        ([{ gsap }, { ScrollTrigger }]) => {
          if (aborted) return;
          gsap.registerPlugin(ScrollTrigger);
          gsapCtx = gsap.context(() => {
            gsap.utils
              .toArray<HTMLElement>(".fullscreen-card:not(.card-hero)")
              .forEach((card) => {
                const tl = gsap.timeline({
                  scrollTrigger: {
                    trigger: card,
                    start: "top 82%",
                    once: true,
                  },
                });

                const infoChildren = card.querySelectorAll(
                  ".split-info-col > *, .principles-left > *, .covenant-header > *",
                );
                if (infoChildren.length > 0) {
                  tl.from(
                    infoChildren,
                    {
                      y: 22,
                      opacity: 0,
                      duration: 0.7,
                      ease: "power3.out",
                      stagger: 0.06,
                      clearProps: "transform,opacity",
                    },
                    0,
                  );
                } else {
                  const inner = card.querySelector(".card-inner");
                  if (inner) {
                    tl.from(
                      inner,
                      {
                        y: 22,
                        opacity: 0,
                        duration: 0.7,
                        ease: "power3.out",
                        clearProps: "transform,opacity",
                      },
                      0,
                    );
                  }
                }

                const tabRows = card.querySelectorAll(
                  ".track-tab-row, .index-row-btn, .chapter-row-btn, .pathway-row",
                );
                if (tabRows.length > 0) {
                  tl.from(
                    tabRows,
                    {
                      y: 14,
                      opacity: 0,
                      duration: 0.65,
                      ease: "power3.out",
                      stagger: 0.06,
                      clearProps: "transform,opacity",
                    },
                    0.16,
                  );
                }

                const visualCol = card.querySelector(
                  ".split-visual-col, .principles-right, .pathways-table",
                );
                if (visualCol) {
                  tl.from(
                    visualCol,
                    {
                      y: 24,
                      opacity: 0,
                      duration: 0.7,
                      ease: "power3.out",
                      clearProps: "transform,opacity",
                    },
                    0.22,
                  );
                }
              });
          });
        },
      );
    }

    return () => {
      aborted = true;
      if (istInterval) {
        clearInterval(istInterval);
        istInterval = null;
      }
      railObserver?.disconnect();
      gsapCtx?.revert();
    };
  });

  onDestroy(() => {
    if (istInterval) {
      clearInterval(istInterval);
      istInterval = null;
    }
    if (heroRafId) cancelAnimationFrame(heroRafId);
    railObserver?.disconnect();
    gsapCtx?.revert();
  });

  // ── CARD 2: FIRST PRINCIPLES & BELIEFS ────────────────────
  interface Principle {
    id: string;
    num: string;
    name: string;
    subtitle: string;
    description: string;
    conviction: string;
  }

  const principles: Principle[] = [
    {
      id: "equality",
      num: "01",
      name: "Equality",
      subtitle: "Unconditional Access",
      description:
        "A dream unrealised is rarely a failure of the person — it is a failure of the environment around them. The environment must be open to anyone with the drive to do something real, regardless of where they start.",
      conviction:
        "Knowledge without execution is just noise. Competence is the only currency.",
    },
    {
      id: "intention",
      num: "02",
      name: "Intention",
      subtitle: "Built Without Accident",
      description:
        "Nothing here is accidental. Every pixel, every curriculum track, and every system boundary is built for the person who refuses to just complete their life and call it enough.",
      conviction: "Great things are built by those who show up every day.",
    },
    {
      id: "sovereignty",
      num: "03",
      name: "Sovereignty",
      subtitle: "Individual Duty",
      description:
        "The goal is individual duty. We help you own your future — not depend on us for it. Your tools, your data, and your trajectory belong strictly to you.",
      conviction: "Privacy is not a feature; it is a human right.",
    },
  ];

  let activePrinciple = $state<Principle>(principles[0]);

  // ── FLAGSHIP 01: DPDP CORPORATE SESSIONS ──────────────────
  interface FlagshipModule {
    id: string;
    code: string;
    title: string;
    audience: string;
    summary: string;
    deliverables: string[];
  }

  const dpdpModules: FlagshipModule[] = [
    {
      id: "consent-arch",
      code: "01",
      title: "Data Fiduciary & Consent Architecture",
      audience: "Legal, Compliance & Product Leads",
      summary:
        "Audit personal data lifecycles across onboarding, HR systems, and third-party processors against India's DPDP Act.",
      deliverables: [
        "End-to-end data flow & fiduciary boundary mapping",
        "Verifiable consent & notice architecture blueprint",
        "Vendor & data processor compliance checklist",
      ],
    },
    {
      id: "privacy-eng",
      code: "02",
      title: "Engineering Privacy-by-Design",
      audience: "Backend, Platform & Data Teams",
      summary:
        "Translate statutory obligations into concrete database schemas, purpose-limitation guards, and automated erasure.",
      deliverables: [
        "Immutable consent-ledger & retention expiry patterns",
        "PII minimization and cryptographic erasure workflows",
        "Production telemetry & access-control hardening",
      ],
    },
    {
      id: "breach-drill",
      code: "03",
      title: "Breach Response Tabletop Drills",
      audience: "Executive, Security & Operations",
      summary:
        "Live-scenario escalation rehearsing statutory breach notification timelines, forensics preservation, and board comms.",
      deliverables: [
        "Simulated incident containment & triage exercise",
        "Statutory reporting timeline & escalation runbook",
        "Post-drill remediation scorecard for leadership",
      ],
    },
  ];

  let activeDpdp = $state<FlagshipModule>(dpdpModules[0]);

  let dpdpChecks = $state([
    { id: "consent", label: "Consent Notice Logs", checked: false },
    { id: "vendor", label: "Vendor Processor Audits", checked: false },
    { id: "retention", label: "Automated Retention Expiry", checked: false },
    { id: "breach", label: "72h Breach Tabletop", checked: false },
  ]);

  let dpdpScore = $derived(dpdpChecks.filter((c) => c.checked).length);
  let dpdpStatus = $derived(
    dpdpScore === 4
      ? "Audit-Ready"
      : dpdpScore >= 2
        ? "Partial"
        : "Gap Detected",
  );
  let dpdpMailto = $derived.by(() => {
    const gaps = dpdpChecks.filter((c) => !c.checked).map((c) => c.label);
    const subject = `DPDP Readiness Check (${dpdpScore}/4 — ${dpdpStatus})`;
    const body =
      gaps.length > 0
        ? `DPDP Readiness Self-Check: ${dpdpScore}/4 (${dpdpStatus})\n\nIdentified Gaps:\n- ${gaps.join("\n- ")}\n\nSelected Module: ${activeDpdp.title}`
        : `DPDP Readiness Self-Check: 4/4 (Audit-Ready)\n\nRequesting verification briefing for: ${activeDpdp.title}`;
    return `mailto:support@progeta.in?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });

  // ── FLAGSHIP 02: AI CYBERSECURITY FOR COLLEGES ────────────
  const aiLabs: FlagshipModule[] = [
    {
      id: "llm-defense",
      code: "01",
      title: "LLM Threat Modelling & Prompt Security",
      audience: "B.Tech / M.Tech & Placement Cohorts",
      summary:
        "Students dissect indirect prompt injection, tool-call hijacking, and data exfiltration inside live inference sandboxes.",
      deliverables: [
        "Hands-on exploit & mitigation of OWASP LLM Top 10",
        "Guardrail design for RAG & agentic pipelines",
        "Verifiable lab assessment & architecture report",
      ],
    },
    {
      id: "adv-ml",
      code: "02",
      title: "Adversarial ML & Model Hardening",
      audience: "AI/ML & Cybersecurity Tracks",
      summary:
        "Practical defense against evasion, data poisoning, and model extraction using automated red-teaming harnesses.",
      deliverables: [
        "Input sanitization & embedding boundary verification",
        "Automated adversarial evaluation harness",
        "Model deployment hardening checklist",
      ],
    },
    {
      id: "ai-soc",
      code: "03",
      title: "AI-Augmented SOC Triage",
      audience: "Campus Security Chapters",
      summary:
        "Combine structured log correlation with defensive AI triage playbooks so graduates ship industry-ready portfolios.",
      deliverables: [
        "Elastic & Zeek telemetry correlation with AI triage",
        "MITRE ATT&CK alert enrichment workflows",
        "Portfolio-grade incident response writeups",
      ],
    },
  ];

  let activeAiLab = $state<FlagshipModule>(aiLabs[0]);

  interface AiFormatOption {
    id: "1-day" | "2-day" | "3-day";
    label: string;
    meta: string;
    pill: string;
  }

  const aiFormats: AiFormatOption[] = [
    {
      id: "1-day",
      label: "1-Day Intensive",
      meta: "8 hrs · 1 Live Sandbox",
      pill: "8 HRS · 1 SANDBOX",
    },
    {
      id: "2-day",
      label: "2-Day Lab",
      meta: "16 hrs · 2 Live Sandboxes",
      pill: "16 HRS · 2 SANDBOXES",
    },
    {
      id: "3-day",
      label: "3-Day Bootcamp",
      meta: "24 hrs · Full SOC + LLM Capstone",
      pill: "24 HRS · CAPSTONE",
    },
  ];

  let aiFormat = $state<AiFormatOption>(aiFormats[0]);

  let aiMailto = $derived.by(() => {
    const subject = `AI Cybersecurity Campus Inquiry — ${aiFormat.label}`;
    const body = `Campus Cohort Format: ${aiFormat.label} (${aiFormat.meta})\nPrimary Track: ${activeAiLab.title}`;
    return `mailto:support@progeta.in?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });

  // ── CARD 5: LAUNCHPAD & INSTITUTIONAL PROGRAMMES ──────────
  type LaunchpadMode = "institutional" | "tracks";
  let launchpadMode = $state<LaunchpadMode>("tracks");

  interface InstitutionalSession {
    id: string;
    code: string;
    audience: string;
    title: string;
    summary: string;
    modules: string[];
    costing: string;
    href: string;
  }

  const institutionalSessions: InstitutionalSession[] = [
    {
      id: "dpdp",
      code: "CORPORATE",
      audience: "For Corporate Offices & Leadership",
      title: "DPDP Sessions for Corporate Offices",
      summary:
        "Practical readiness for India's Digital Personal Data Protection (DPDP) Act. Designed for engineering, legal, and operations teams to move from policy documents to compliant data architecture.",
      modules: [
        "Data Fiduciary & Consent Architecture Audits",
        "Engineering Privacy-by-Design & Retention Workflows",
        "Breach Notification & Incident Response Tabletop",
      ],
      costing: "support@progeta.in",
      href: DPDP_MAILTO,
    },
    {
      id: "ai-cyber",
      code: "COLLEGES",
      audience: "For Colleges & Engineering Campuses",
      title: "AI Cybersecurity for Colleges",
      summary:
        "Hands-on campus intensives bridging modern AI systems and offensive/defensive security. Students defend live LLM pipelines rather than memorising outdated slides.",
      modules: [
        "Prompt Injection, Jailbreaks & LLM Threat Modelling",
        "Adversarial Machine Learning & Model Hardening",
        "AI-Augmented Threat Detection & SOC Triage",
      ],
      costing: "support@progeta.in",
      href: AI_MAILTO,
    },
  ];

  let activeSession = $state<InstitutionalSession>(institutionalSessions[0]);

  interface Track {
    id: string;
    code: string;
    title: string;
    duration: string;
    focus: string;
    deliverables: string[];
    outcome: string;
  }

  const tracks: Track[] = [
    {
      id: "soc",
      code: "01",
      title: "Cybersecurity & SOC Operations",
      duration: "24 Weeks",
      focus:
        "Real-time log correlation, network packet inspection, and incident containment under live simulated traffic.",
      deliverables: [
        "Deploy and tune Elastic & Zeek telemetry pipelines",
        "Author detection rules mapped to MITRE ATT&CK",
        "Execute full-lifecycle incident triage playbooks",
      ],
      outcome: "Verifiable SOC & Incident Response Readiness",
    },
    {
      id: "cloud",
      code: "02",
      title: "Cloud Engineering & Defense",
      duration: "24 Weeks",
      focus:
        "Hardening distributed IAM boundaries, container runtimes, and automated compliance auditing.",
      deliverables: [
        "Audit and remediate cross-account IAM privilege paths",
        "Instrument immutable Kubernetes workload policies",
        "Automate CloudTrail anomaly detection workflows",
      ],
      outcome: "Production Cloud Security Engineering",
    },
    {
      id: "ai-sys",
      code: "03",
      title: "AI Systems & Threat Intelligence",
      duration: "24 Weeks",
      focus:
        "Adversary infrastructure tracking, securing AI-native applications, and structured intelligence reporting.",
      deliverables: [
        "Reconstruct initial access vectors from raw artifacts",
        "Harden inference endpoints and author YARA signatures",
        "Publish executive threat intelligence assessments",
      ],
      outcome: "Strategic Threat & AI Security Analysis",
    },
  ];

  let activeTrack = $state<Track>(tracks[0]);

  // ── CARD 4: SELFOS ARCHITECTURE & INTERACTIVE COMMIT ──────
  type ArchMode = "local" | "cloud";
  let archMode = $state<ArchMode>("local");
  let localWriteCount = $state(1);
  let lastWriteMs = $state("0.28 ms");

  function simulateLocalWrite() {
    localWriteCount += 1;
    const ms = (0.21 + Math.random() * 0.18).toFixed(2);
    lastWriteMs = `${ms} ms`;
  }

  const localSchemaSnippet = `-- SelfOS Local-First Storage Contract
CREATE TABLE journal_entries (
  id          TEXT PRIMARY KEY,
  created_at  INTEGER NOT NULL,
  cipher_body BLOB NOT NULL, -- XChaCha20-Poly1305
  auth_tag    BLOB NOT NULL  -- Client-derived key
) STRICT;`;

  // ── CARD 5: INNERCIRCLE FELLOWSHIP STANDARDS ──────────────
  interface Chapter {
    id: string;
    code: string;
    name: string;
    location: string;
    cadence: string;
    focus: string;
    standard: string;
  }

  const chapters: Chapter[] = [
    {
      id: "blr",
      code: "BLR",
      name: "Bangalore Guild",
      location: "12.9716° N, 77.5946° E",
      cadence: "Quarterly Closed Summits",
      focus:
        "Systems architecture, local-first software, and foundational engineering reviews.",
      standard: "Vetted admission based on demonstrated body of work.",
    },
    {
      id: "del",
      code: "DEL",
      name: "Delhi Research Chapter",
      location: "28.6139° N, 77.2090° E",
      cadence: "Bi-Monthly Briefings",
      focus:
        "Offensive security research, firmware analysis, and critical infrastructure resilience.",
      standard: "Peer-reviewed technical contributions and active mentorship.",
    },
    {
      id: "rmt",
      code: "RMT",
      name: "Distributed Fellows",
      location: "Global Remote",
      cadence: "Asynchronous Reviews",
      focus:
        "Independent researchers and founders operating outside metropolitan hubs.",
      standard:
        "Equal standing, shared cryptographic verification, zero geographic bias.",
    },
  ];

  let activeChapter = $state<Chapter>(chapters[0]);
</script>

<SEO
  title="Progeta Technologies — Realising Human Potential & Sovereign Architecture"
  description="We exist so you can build the life you mean to. DPDP Corporate Sessions, AI Cybersecurity for Colleges, LaunchPad, SelfOS, and InnerCircle."
  canonical="https://www.progeta.in/"
  schema={homeSchema}
/>

<div class="cards-deck-container">
  <!-- Floating Kinetic Card Index Rail (Desktop) -->
  <nav
    class="card-index-rail"
    class:rail-dark={railIsDark}
    aria-label="Section index"
  >
    {#each deckCards as c}
      <button
        type="button"
        class="rail-dot-btn"
        class:active={activeCardId === c.id}
        onclick={() => jumpToCard(c.id)}
        aria-label={`Jump to ${c.num} ${c.label}`}
        aria-current={activeCardId === c.id ? "true" : undefined}
      >
        <span class="rail-tooltip mono">{c.num} · {c.label}</span>
        <span class="rail-dot"></span>
      </button>
    {/each}
  </nav>

  <!-- ═════════════════════════════════════════════════════════════
       CARD 1: THE FOUNDATION + THREE PILLARS (LIGHT #FFFFFF)
       ═════════════════════════════════════════════════════════════ -->
  <section
    class="fullscreen-card card-hero"
    data-theme="light"
    id="foundation"
    aria-label="Progeta Technologies Foundation"
  >
    <canvas
      bind:this={heroCanvasEl}
      class="hero-kinetic-canvas"
      aria-hidden="true"
    ></canvas>

    <div class="card-inner hero-split-stage">
      <div class="hero-editorial-col">
        <div class="hero-telemetry-bar mono" aria-label="Bengaluru corporate status">
          <span class="telemetry-dot" aria-hidden="true"></span>
          <span>{istClock}</span>
        </div>

        <h1 class="hero-monument-left">
          We exist so you can build<br />
          <span class="hero-monument-accent">the life you mean to.</span>
        </h1>

        <p class="hero-thesis-left">
          A mission expressed as a company — uniting
          <a
            href="#dpdp"
            class="hero-inline-link"
            onclick={(e) => {
              e.preventDefault();
              jumpToCard("dpdp");
            }}>Corporate DPDP compliance training</a
          >,
          <a
            href="#ai-cybersecurity"
            class="hero-inline-link"
            onclick={(e) => {
              e.preventDefault();
              jumpToCard("ai-cybersecurity");
            }}>applied AI cybersecurity for campuses</a
          >, and
          <a
            href="#selfos"
            class="hero-inline-link"
            onclick={(e) => {
              e.preventDefault();
              jumpToCard("selfos");
            }}>local-first software</a
          >
          built for intention.
        </p>

        <div class="hero-cta-row">
          <a href="#dpdp" class="btn-card-primary magnetic-btn" use:magnetic>
            <span>Explore Flagship Training</span>
            <Icon name="arrow_downward" size={18} />
          </a>
          <a href="/about" class="btn-card-secondary magnetic-btn" use:magnetic>
            <span>Read The Mission</span>
            <Icon name="arrow_forward" size={16} />
          </a>
        </div>

        <div class="hero-pillars-strip" aria-label="Three Core Pillars">
          <a href="#launchpad" class="hero-pillar-chip tilt-surface" use:sheen>
            <span class="pillar-chip-code mono">01</span>
            <span class="pillar-chip-name">LaunchPad</span>
            <span class="pillar-chip-sub">Operational Tracks</span>
          </a>
          <a href="#selfos" class="hero-pillar-chip tilt-surface" use:sheen>
            <span class="pillar-chip-code mono">02</span>
            <span class="pillar-chip-name">SelfOS</span>
            <span class="pillar-chip-sub">Local-First System</span>
          </a>
          <a href="#innercircle" class="hero-pillar-chip tilt-surface" use:sheen>
            <span class="pillar-chip-code mono">03</span>
            <span class="pillar-chip-name">InnerCircle</span>
            <span class="pillar-chip-sub">Sovereign Guild</span>
          </a>
        </div>
      </div>

      <div
        class="hero-visual-stage"
        data-theme="dark"
        aria-label="Interactive 3D Sovereign Core"
      >
        <img
          src="/images/editorial/progeta-architecture.jpg"
          alt="Progeta Technologies architectural geometry"
          class="hero-stage-photo"
        />
        <div class="hero-stage-corner hero-stage-top mono">
          <span>STAGE // 01</span>
          <span>EQUALITY · INTENTION · SOVEREIGNTY</span>
        </div>
        <div class="hero-stage-core">
          <SovereignCore3D theme="dark" size={300} />
        </div>
        <div class="hero-stage-corner hero-stage-bottom mono">
          <span>INTERACTIVE 3D · DRAG TO ORBIT</span>
        </div>
      </div>
    </div>

    <div class="hero-marquee-strip" aria-label="Progeta Technologies capabilities">
      <div class="hero-marquee-track mono">
        <span>DPDP ACT 2023 CORPORATE READINESS · APPLIED AI CYBERSECURITY LABS · LOCAL-FIRST SELFOS · 24-WEEK LAUNCHPAD · INNERCIRCLE FELLOWSHIP ·&nbsp;</span>
        <span aria-hidden="true">DPDP ACT 2023 CORPORATE READINESS · APPLIED AI CYBERSECURITY LABS · LOCAL-FIRST SELFOS · 24-WEEK LAUNCHPAD · INNERCIRCLE FELLOWSHIP ·&nbsp;</span>
      </div>
    </div>

    <div class="card-bottom-bar">
      <span class="card-step-indicator mono">01 / 08 · FOUNDATION</span>
      <a
        href="#dpdp"
        class="card-scroll-anchor"
        aria-label="Scroll to DPDP Corporate Sessions"
      >
        <span class="mono">02 · DPDP CORPORATE</span>
        <Icon name="keyboard_arrow_down" size={18} />
      </a>
    </div>
  </section>

  <!-- ═════════════════════════════════════════════════════════════
       CARD 2: DPDP COMPLIANCE SESSIONS FOR CORPORATE OFFICES (DARK #09090B)
       ═════════════════════════════════════════════════════════════ -->
  <!-- svelte-ignore a11y_no_static_element_interactions -->
  <section
    class="fullscreen-card card-dark"
    data-theme="dark"
    id="dpdp"
    aria-label="DPDP Sessions for Corporate Offices"
    onmousemove={handleMouseMove}
    style="--spotlight-x: {mouseX}%; --spotlight-y: {mouseY}%;"
  >
    <div class="ambient-spotlight" aria-hidden="true"></div>

    <div class="card-inner split-grid reveal-item">
      <div class="split-info-col">
        <span class="eyebrow-label mono"
          >02 · CORPORATE FLAGSHIP · DPDP ACT</span
        >
        <h2 class="card-monument-title">
          DPDP Sessions for Corporate Offices.
        </h2>
        <p class="card-lead-text">
          Practical readiness for India's Digital Personal Data Protection Act,
          2023. Why teams need it: statutory penalties up to ₹250 Cr,
          third-party vendor liability, and the gap between static privacy
          policies and live database consent &amp; erasure workflows.
        </p>

        <div class="track-tabs" role="tablist" aria-label="DPDP modules">
          {#each dpdpModules as mod}
            <button
              type="button"
              role="tab"
              aria-selected={activeDpdp.id === mod.id}
              class="track-tab-row dark-tab-row"
              class:active={activeDpdp.id === mod.id}
              onclick={() => (activeDpdp = mod)}
            >
              <span class="track-num mono">{mod.code}</span>
              <span class="track-name">{mod.title}</span>
              <Icon name="arrow_forward" size={15} />
            </button>
          {/each}
        </div>

        <div class="dpdp-readiness-box">
          <div class="dpdp-readiness-head">
            <span class="dpdp-readiness-label mono">READINESS SELF-CHECK</span>
            <span
              class="dpdp-status-badge mono"
              class:ready={dpdpScore === 4}
              class:partial={dpdpScore >= 2 && dpdpScore < 4}
            >
              {dpdpScore} / 4 · {dpdpStatus}
            </span>
          </div>
          <div class="dpdp-checks-grid" role="group" aria-label="DPDP readiness checklist">
            {#each dpdpChecks as item}
              <button
                type="button"
                role="checkbox"
                aria-checked={item.checked}
                class="dpdp-check-pill"
                class:checked={item.checked}
                onclick={() => (item.checked = !item.checked)}
              >
                <span class="dpdp-check-box" aria-hidden="true">
                  {#if item.checked}
                    <Icon name="check" size={12} />
                  {/if}
                </span>
                <span>{item.label}</span>
              </button>
            {/each}
          </div>
        </div>

        <div class="card-actions-row">
          <a
            href={dpdpMailto}
            class="btn-card-primary-light magnetic-btn"
            use:magnetic
          >
            <Icon name="mail" size={16} />
            <span>Email support@progeta.in</span>
          </a>
          <a href="/dpdp" class="btn-card-secondary dark-secondary">
            <span>Why &amp; Full Syllabus</span>
            <Icon name="arrow_forward" size={16} />
          </a>
        </div>
      </div>

      <div class="split-visual-col">
        <img
          src="/images/editorial/dpdp-briefing.jpg"
          alt="Corporate DPDP compliance briefing session"
          class="editorial-thumb editorial-thumb-dark"
          loading="lazy"
        />
        {#key activeDpdp.id}
          <div
            class="syllabus-card dark-syllabus-card tilt-surface"
            use:sheen
            in:fly={{
              y: prefersReduced ? 0 : 12,
              duration: prefersReduced ? 0 : 280,
              easing: cubicOut,
            }}
          >
            <div class="syllabus-top">
              <span class="syllabus-code mono">{activeDpdp.audience}</span>
              <span class="costing-pill dark-costing-pill mono"
                >CORPORATE BRIEFING</span
              >
            </div>
            <h3 class="syllabus-title">{activeDpdp.title}</h3>
            <p class="syllabus-focus">{activeDpdp.summary}</p>
            <div class="syllabus-divider dark-divider"></div>
            <span class="deliverables-label mono">SESSION DELIVERABLES</span>
            <ul class="deliverables-list">
              {#each activeDpdp.deliverables as item}
                <li>
                  <Icon name="check" size={16} />
                  <span>{item}</span>
                </li>
              {/each}
            </ul>
            <a
              href={dpdpMailto}
              class="syllabus-outcome-link dark-outcome-link mono"
            >
              <span>Email support@progeta.in</span>
              <Icon name="mail" size={15} />
            </a>
          </div>
        {/key}
      </div>
    </div>

    <div class="card-bottom-bar dark-bar">
      <span class="card-step-indicator mono">02 / 08 · DPDP CORPORATE</span>
      <a
        href="#ai-cybersecurity"
        class="card-scroll-anchor"
        aria-label="Scroll to AI Cybersecurity for Colleges"
      >
        <span class="mono">03 · AI CYBERSECURITY COLLEGES</span>
        <Icon name="keyboard_arrow_down" size={18} />
      </a>
    </div>
  </section>

  <!-- ═════════════════════════════════════════════════════════════
       CARD 3: AI CYBERSECURITY FOR COLLEGES (LIGHT #FFFFFF)
       ═════════════════════════════════════════════════════════════ -->
  <section
    class="fullscreen-card card-light"
    data-theme="light"
    id="ai-cybersecurity"
    aria-label="AI Cybersecurity for Colleges"
  >
    <div class="card-inner split-grid reveal-item">
      <div class="split-info-col">
        <span class="eyebrow-label mono"
          >03 · CAMPUS FLAGSHIP · APPLIED LABS</span
        >
        <h2 class="card-monument-title">AI Cybersecurity for Colleges.</h2>
        <p class="card-lead-text">
          Hands-on campus intensives bridging modern AI systems and defensive
          security engineering. Students harden live LLM pipelines instead of
          memorising outdated slide decks.
        </p>

        <div
          class="track-tabs"
          role="tablist"
          aria-label="AI Cybersecurity labs"
        >
          {#each aiLabs as lab}
            <button
              type="button"
              role="tab"
              aria-selected={activeAiLab.id === lab.id}
              class="track-tab-row"
              class:active={activeAiLab.id === lab.id}
              onclick={() => (activeAiLab = lab)}
            >
              <span class="track-num mono">{lab.code}</span>
              <span class="track-name">{lab.title}</span>
              <Icon name="arrow_forward" size={15} />
            </button>
          {/each}
        </div>

        <div class="cohort-format-box">
          <div class="cohort-segmented" role="radiogroup" aria-label="Campus cohort format">
            {#each aiFormats as fmt}
              <button
                type="button"
                role="radio"
                aria-checked={aiFormat.id === fmt.id}
                class="cohort-seg-btn"
                class:active={aiFormat.id === fmt.id}
                onclick={() => (aiFormat = fmt)}
              >
                {fmt.label}
              </button>
            {/each}
          </div>
          <div class="cohort-meta-note mono">{aiFormat.meta}</div>
        </div>

        <div class="card-actions-row">
          <a
            href={aiMailto}
            class="btn-card-primary magnetic-btn"
            use:magnetic
          >
            <Icon name="mail" size={16} />
            <span>Email support@progeta.in</span>
          </a>
          <a href="/ai-cybersecurity" class="btn-card-secondary">
            <span>Full Syllabus</span>
            <Icon name="arrow_forward" size={16} />
          </a>
        </div>
      </div>

      <div class="split-visual-col">
        <img
          src="/images/editorial/ai-campus-lab.jpg"
          alt="Applied AI cybersecurity campus lab"
          class="editorial-thumb"
          loading="lazy"
        />
        {#key activeAiLab.id}
          <div
            class="syllabus-card tilt-surface"
            use:sheen
            in:fly={{
              y: prefersReduced ? 0 : 12,
              duration: prefersReduced ? 0 : 280,
              easing: cubicOut,
            }}
          >
            <div class="syllabus-top">
              <span class="syllabus-code mono">{activeAiLab.audience}</span>
              <span class="costing-pill mono">{aiFormat.pill}</span>
            </div>
            <h3 class="syllabus-title">{activeAiLab.title}</h3>
            <p class="syllabus-focus">{activeAiLab.summary}</p>
            <div class="syllabus-divider"></div>
            <span class="deliverables-label mono">CAMPUS LAB OUTCOMES</span>
            <ul class="deliverables-list">
              {#each activeAiLab.deliverables as item}
                <li>
                  <Icon name="check" size={16} />
                  <span>{item}</span>
                </li>
              {/each}
            </ul>
            <a href={aiMailto} class="syllabus-outcome-link mono">
              <span>Email support@progeta.in</span>
              <Icon name="mail" size={15} />
            </a>
          </div>
        {/key}
      </div>
    </div>

    <div class="card-bottom-bar">
      <span class="card-step-indicator mono">03 / 08 · AI CYBERSECURITY</span>
      <a
        href="#axioms"
        class="card-scroll-anchor"
        aria-label="Scroll to Principles"
      >
        <span class="mono">04 · PRINCIPLES</span>
        <Icon name="keyboard_arrow_down" size={18} />
      </a>
    </div>
  </section>

  <!-- ═════════════════════════════════════════════════════════════
       CARD 2: FIRST PRINCIPLES & BELIEFS (DARK #09090B)
       ═════════════════════════════════════════════════════════════ -->
  <!-- svelte-ignore a11y_no_static_element_interactions -->
  <section
    class="fullscreen-card card-dark"
    data-theme="dark"
    id="axioms"
    aria-label="First principles"
    onmousemove={handleMouseMove}
    style="--spotlight-x: {mouseX}%; --spotlight-y: {mouseY}%;"
  >
    <div class="ambient-spotlight" aria-hidden="true"></div>

    <div class="card-inner principles-grid reveal-item">
      <div class="principles-left">
        <span class="eyebrow-label mono"
          >04 · EQUALITY · INTENTION · SOVEREIGNTY</span
        >
        <h2 class="card-monument-title">Built differently, on purpose.</h2>
        <p class="card-lead-text">
          Every person carries something worth building. We create the
          environment before we expect the output.
        </p>

        <div class="index-list" role="tablist" aria-label="Core principles">
          {#each principles as p}
            <button
              type="button"
              role="tab"
              aria-selected={activePrinciple.id === p.id}
              class="index-row-btn"
              class:active={activePrinciple.id === p.id}
              onclick={() => (activePrinciple = p)}
            >
              <span class="index-num mono">{p.num}</span>
              <span class="index-title">{p.name}</span>
              <span class="index-sub">{p.subtitle}</span>
              <Icon name="arrow_forward" size={16} />
            </button>
          {/each}
        </div>
      </div>

      <div class="principles-right">
        {#key activePrinciple.id}
          <div
            class="editorial-reading-panel tilt-surface"
            use:sheen
            in:fly={{
              y: prefersReduced ? 0 : 12,
              duration: prefersReduced ? 0 : 280,
              easing: cubicOut,
            }}
          >
            <div class="panel-meta mono">
              <span>AXIOM {activePrinciple.num}</span>
              <span>{activePrinciple.subtitle}</span>
            </div>
            <h3 class="panel-heading">{activePrinciple.name}</h3>
            <p class="panel-prose">{activePrinciple.description}</p>
            <div class="panel-rule">
              <span class="rule-caption mono">WHAT WE BELIEVE</span>
              <p class="rule-statement">“{activePrinciple.conviction}”</p>
            </div>
          </div>
        {/key}
      </div>
    </div>

    <div class="card-bottom-bar dark-bar">
      <span class="card-step-indicator mono">04 / 08 · PRINCIPLES</span>
      <a
        href="#launchpad"
        class="card-scroll-anchor"
        aria-label="Scroll to LaunchPad"
      >
        <span class="mono">05 · LAUNCHPAD</span>
        <Icon name="keyboard_arrow_down" size={18} />
      </a>
    </div>
  </section>

  <!-- ═════════════════════════════════════════════════════════════
       CARD 3: LAUNCHPAD & INSTITUTIONAL SESSIONS (LIGHT #F8FAFC)
       Features: DPDP Corporate Sessions & AI Cybersecurity for Colleges
       ═════════════════════════════════════════════════════════════ -->
  <section
    class="fullscreen-card card-launchpad"
    data-theme="light"
    id="launchpad"
    aria-label="LaunchPad and Institutional Sessions"
  >
    <div class="card-inner split-grid reveal-item" id="initiatives">
      <div class="split-info-col">
        <span class="eyebrow-label mono"
          >05 · LAUNCHPAD & OPERATIONAL TRACKS</span
        >
        <h2 class="card-monument-title">
          Capability for individuals, campuses, and offices.
        </h2>
        <p class="card-lead-text">
          From corporate DPDP compliance readiness and campus AI cybersecurity
          intensives to six-month operational tracks.
        </p>

        <!-- Mode Switcher -->
        <div class="mode-pill-switch" role="tablist" aria-label="Training mode">
          <button
            type="button"
            role="tab"
            aria-selected={launchpadMode === "institutional"}
            class="mode-pill-btn"
            class:active={launchpadMode === "institutional"}
            onclick={() => (launchpadMode = "institutional")}
          >
            <Icon name="corporate_fare" size={16} />
            <span>Offices & Colleges</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={launchpadMode === "tracks"}
            class="mode-pill-btn"
            class:active={launchpadMode === "tracks"}
            onclick={() => (launchpadMode = "tracks")}
          >
            <Icon name="school" size={16} />
            <span>24-Week Tracks</span>
          </button>
        </div>

        {#if launchpadMode === "institutional"}
          <div
            class="track-tabs"
            role="tablist"
            aria-label="Institutional sessions"
          >
            {#each institutionalSessions as session}
              <button
                type="button"
                role="tab"
                aria-selected={activeSession.id === session.id}
                class="track-tab-row"
                class:active={activeSession.id === session.id}
                onclick={() => (activeSession = session)}
              >
                <span class="track-num mono">{session.code}</span>
                <span class="track-name">{session.title}</span>
                <span class="track-dur mono">{session.costing}</span>
              </button>
            {/each}
          </div>

          <div class="card-actions-row">
            <a href={activeSession.href} class="btn-card-primary magnetic-btn">
              <span>Email support@progeta.in</span>
              <Icon name="mail" size={16} />
            </a>
            <a href="/workshops" class="btn-card-secondary">
              <span>All Workshops</span>
            </a>
          </div>
        {:else}
          <div
            class="track-tabs"
            role="tablist"
            aria-label="LaunchPad specialisation tracks"
          >
            {#each tracks as track}
              <button
                type="button"
                role="tab"
                aria-selected={activeTrack.id === track.id}
                class="track-tab-row"
                class:active={activeTrack.id === track.id}
                onclick={() => (activeTrack = track)}
              >
                <span class="track-num mono">{track.code}</span>
                <span class="track-name">{track.title}</span>
                <span class="track-dur mono">{track.duration}</span>
              </button>
            {/each}
          </div>

          <div class="card-actions-row">
            <a href="/launchpad" class="btn-card-primary magnetic-btn">
              <span>Enter LaunchPad</span>
              <Icon name="arrow_forward" size={16} />
            </a>
            <a href="/pricing" class="btn-card-secondary">
              <span>View Pricing</span>
            </a>
          </div>
        {/if}
      </div>

      <div class="split-visual-col">
        {#if launchpadMode === "institutional"}
          {#key activeSession.id}
            <div
              class="syllabus-card tilt-surface"
              use:sheen
              in:fly={{
                y: prefersReduced ? 0 : 12,
                duration: prefersReduced ? 0 : 280,
                easing: cubicOut,
              }}
            >
              <div class="syllabus-top">
                <span class="syllabus-code mono">{activeSession.audience}</span>
                <span class="costing-pill mono">{activeSession.costing}</span>
              </div>
              <h3 class="syllabus-title">{activeSession.title}</h3>
              <p class="syllabus-focus">{activeSession.summary}</p>

              <div class="syllabus-divider"></div>

              <span class="deliverables-label mono">SESSION SCOPE</span>
              <ul class="deliverables-list">
                {#each activeSession.modules as mod}
                  <li>
                    <Icon name="check" size={16} />
                    <span>{mod}</span>
                  </li>
                {/each}
              </ul>

              <a href={activeSession.href} class="syllabus-outcome-link mono">
                <span>Write to support@progeta.in</span>
                <Icon name="mail" size={15} />
              </a>
            </div>
          {/key}
        {:else}
          {#key activeTrack.id}
            <div
              class="syllabus-card tilt-surface"
              use:sheen
              in:fly={{
                y: prefersReduced ? 0 : 12,
                duration: prefersReduced ? 0 : 280,
                easing: cubicOut,
              }}
            >
              <div class="syllabus-top">
                <span class="syllabus-code mono">TRACK {activeTrack.code}</span>
                <span class="syllabus-duration mono"
                  >{activeTrack.duration}</span
                >
              </div>
              <h3 class="syllabus-title">{activeTrack.title}</h3>
              <p class="syllabus-focus">{activeTrack.focus}</p>

              <div class="syllabus-divider"></div>

              <span class="deliverables-label mono">CORE DELIVERABLES</span>
              <ul class="deliverables-list">
                {#each activeTrack.deliverables as item}
                  <li>
                    <Icon name="check" size={16} />
                    <span>{item}</span>
                  </li>
                {/each}
              </ul>

              <div class="syllabus-outcome mono">
                <Icon name="verified" size={15} />
                <span>{activeTrack.outcome}</span>
              </div>
            </div>
          {/key}
        {/if}
      </div>
    </div>

    <div class="card-bottom-bar">
      <span class="card-step-indicator mono">05 / 08 · LAUNCHPAD</span>
      <a
        href="#selfos"
        class="card-scroll-anchor"
        aria-label="Scroll to SelfOS"
      >
        <span class="mono">06 · SELFOS</span>
        <Icon name="keyboard_arrow_down" size={18} />
      </a>
    </div>
  </section>

  <!-- ═════════════════════════════════════════════════════════════
       CARD 4: SELFOS (DARK #09090B)
       ═════════════════════════════════════════════════════════════ -->
  <!-- svelte-ignore a11y_no_static_element_interactions -->
  <section
    class="fullscreen-card card-dark"
    data-theme="dark"
    id="selfos"
    aria-label="SelfOS Personal Operating System"
    onmousemove={handleMouseMove}
    style="--spotlight-x: {mouseX}%; --spotlight-y: {mouseY}%;"
  >
    <div class="ambient-spotlight" aria-hidden="true"></div>

    <div class="card-inner split-grid reveal-item">
      <div class="split-info-col">
        <span class="eyebrow-label mono">06 · SOFTWARE · SELFOS</span>
        <h2 class="card-monument-title">
          Run your life intentionally, privately, and on your own terms.
        </h2>
        <p class="card-lead-text">
          SelfOS is a local-first personal operating system built on embedded
          SQLite. No venture-backed engagement loops, no cloud lock-in, and zero
          behavioral tracking.
        </p>

        <div
          class="arch-toggle-group"
          role="tablist"
          aria-label="Architecture comparison"
        >
          <button
            type="button"
            role="tab"
            aria-selected={archMode === "local"}
            class="arch-toggle-btn"
            class:active={archMode === "local"}
            onclick={() => (archMode = "local")}
          >
            <Icon name="hard_drive" size={16} />
            <span>SelfOS (Local-First)</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={archMode === "cloud"}
            class="arch-toggle-btn"
            class:active={archMode === "cloud"}
            onclick={() => (archMode = "cloud")}
          >
            <Icon name="cloud_off" size={16} />
            <span>Conventional Cloud</span>
          </button>
        </div>

        <div class="arch-comparison-table">
          {#if archMode === "local"}
            <div class="comp-row">
              <span class="comp-label mono">STORAGE</span>
              <span class="comp-value">Embedded SQLite on your disk</span>
            </div>
            <div class="comp-row">
              <span class="comp-label mono">ENCRYPTION</span>
              <span class="comp-value">Client-derived XChaCha20-Poly1305</span>
            </div>
            <div class="comp-row">
              <span class="comp-label mono">TELEMETRY</span>
              <span class="comp-value">Zero external network calls</span>
            </div>
          {:else}
            <div class="comp-row muted">
              <span class="comp-label mono">STORAGE</span>
              <span class="comp-value">Multi-tenant vendor servers</span>
            </div>
            <div class="comp-row muted">
              <span class="comp-label mono">ENCRYPTION</span>
              <span class="comp-value">Provider-managed keys</span>
            </div>
            <div class="comp-row muted">
              <span class="comp-label mono">TELEMETRY</span>
              <span class="comp-value">Continuous behavioral profiling</span>
            </div>
          {/if}
        </div>

        <div class="card-actions-row">
          <a href="/selfos" class="btn-card-primary-light magnetic-btn">
            <span>Initialize SelfOS</span>
            <Icon name="arrow_forward" size={16} />
          </a>
        </div>
      </div>

      <div class="split-visual-col">
        <div class="schema-panel">
          <div class="schema-header">
            <span class="schema-filename">schema.sql</span>
            <button
              type="button"
              class="schema-action-btn mono"
              onclick={simulateLocalWrite}
            >
              <Icon name="add" size={14} />
              <span>Test Local Write</span>
            </button>
          </div>
          <pre class="schema-code"><code>{localSchemaSnippet}</code></pre>
          <div class="schema-commit-bar mono">
            <span>Local row #{localWriteCount} committed</span>
            <span class="commit-time">{lastWriteMs}</span>
          </div>
          <div class="schema-footer mono">
            <span>Offline-native</span>
            <span>·</span>
            <span>0 server roundtrips</span>
            <span>·</span>
            <span>Exportable anytime</span>
          </div>
        </div>
      </div>
    </div>

    <div class="card-bottom-bar dark-bar">
      <span class="card-step-indicator mono">06 / 08 · SELFOS</span>
      <a
        href="#innercircle"
        class="card-scroll-anchor"
        aria-label="Scroll to InnerCircle"
      >
        <span class="mono">07 · INNERCIRCLE</span>
        <Icon name="keyboard_arrow_down" size={18} />
      </a>
    </div>
  </section>

  <!-- ═════════════════════════════════════════════════════════════
       CARD 5: INNERCIRCLE (LIGHT #FFFFFF)
       ═════════════════════════════════════════════════════════════ -->
  <section
    class="fullscreen-card card-light"
    data-theme="light"
    id="innercircle"
    aria-label="InnerCircle Sovereign Guild"
  >
    <div class="card-inner split-grid reveal-item">
      <div class="split-info-col">
        <span class="eyebrow-label mono">07 · COMMUNITY · INNERCIRCLE</span>
        <h2 class="card-monument-title">Not a forum. A vetted circle.</h2>
        <p class="card-lead-text">
          A private collective for people who are serious about what they are
          doing with their time — held to the standard of showing up and
          building.
        </p>

        <div class="chapter-list" role="tablist" aria-label="Guild chapters">
          {#each chapters as chapter}
            <button
              type="button"
              role="tab"
              aria-selected={activeChapter.id === chapter.id}
              class="chapter-row-btn"
              class:active={activeChapter.id === chapter.id}
              onclick={() => (activeChapter = chapter)}
            >
              <span class="chapter-code mono">{chapter.code}</span>
              <div class="chapter-info">
                <span class="chapter-name">{chapter.name}</span>
                <span class="chapter-cadence mono">{chapter.cadence}</span>
              </div>
              <Icon name="chevron_right" size={18} />
            </button>
          {/each}
        </div>

        <div class="card-actions-row">
          <a href="/innercircle" class="btn-card-primary magnetic-btn">
            <span>Apply for Access</span>
            <Icon name="arrow_forward" size={16} />
          </a>
        </div>
      </div>

      <div class="split-visual-col">
        <div class="guild-panel">
          <svg class="guild-geometry" viewBox="0 0 360 180" aria-hidden="true">
            <line
              x1="70"
              y1="95"
              x2="180"
              y2="45"
              stroke="#CBD5E1"
              stroke-width="1"
            />
            <line
              x1="180"
              y1="45"
              x2="290"
              y2="120"
              stroke="#CBD5E1"
              stroke-width="1"
            />
            <line
              x1="70"
              y1="95"
              x2="290"
              y2="120"
              stroke="#CBD5E1"
              stroke-width="1"
            />

            {#if activeChapter.id === "blr"}
              <line
                x1="70"
                y1="95"
                x2="180"
                y2="45"
                stroke="#09090B"
                stroke-width="2"
              />
              <circle
                cx="70"
                cy="95"
                r="16"
                fill="none"
                stroke="#09090B"
                stroke-opacity="0.2"
                stroke-width="1.5"
                class="svg-pulse-ring"
              />
            {:else if activeChapter.id === "del"}
              <line
                x1="180"
                y1="45"
                x2="290"
                y2="120"
                stroke="#09090B"
                stroke-width="2"
              />
              <circle
                cx="180"
                cy="45"
                r="16"
                fill="none"
                stroke="#09090B"
                stroke-opacity="0.2"
                stroke-width="1.5"
                class="svg-pulse-ring"
              />
            {:else}
              <line
                x1="70"
                y1="95"
                x2="290"
                y2="120"
                stroke="#09090B"
                stroke-width="2"
              />
              <circle
                cx="290"
                cy="120"
                r="16"
                fill="none"
                stroke="#09090B"
                stroke-opacity="0.2"
                stroke-width="1.5"
                class="svg-pulse-ring"
              />
            {/if}

            <circle
              cx="70"
              cy="95"
              r={activeChapter.id === "blr" ? 8 : 5}
              fill={activeChapter.id === "blr" ? "#09090B" : "#94A3B8"}
            />
            <text
              x="70"
              y="122"
              text-anchor="middle"
              font-size="10"
              font-family="'DM Mono', monospace"
              fill="#475569">BLR</text
            >

            <circle
              cx="180"
              cy="45"
              r={activeChapter.id === "del" ? 8 : 5}
              fill={activeChapter.id === "del" ? "#09090B" : "#94A3B8"}
            />
            <text
              x="180"
              y="72"
              text-anchor="middle"
              font-size="10"
              font-family="'DM Mono', monospace"
              fill="#475569">DEL</text
            >

            <circle
              cx="290"
              cy="120"
              r={activeChapter.id === "rmt" ? 8 : 5}
              fill={activeChapter.id === "rmt" ? "#09090B" : "#94A3B8"}
            />
            <text
              x="290"
              y="147"
              text-anchor="middle"
              font-size="10"
              font-family="'DM Mono', monospace"
              fill="#475569">RMT</text
            >
          </svg>

          {#key activeChapter.id}
            <div class="guild-detail-block" in:fade={{ duration: 200 }}>
              <div class="guild-detail-meta mono">
                <span>{activeChapter.name}</span>
                <span>{activeChapter.location}</span>
              </div>
              <p class="guild-detail-focus">{activeChapter.focus}</p>
              <p class="guild-detail-standard">{activeChapter.standard}</p>
            </div>
          {/key}
        </div>
      </div>
    </div>

    <div class="card-bottom-bar">
      <span class="card-step-indicator mono">07 / 08 · INNERCIRCLE</span>
      <a
        href="#covenant"
        class="card-scroll-anchor"
        aria-label="Scroll to Founder's Directive"
      >
        <span class="mono">08 · DIRECTIVE & CONTACT</span>
        <Icon name="keyboard_arrow_down" size={18} />
      </a>
    </div>
  </section>

  <!-- ═════════════════════════════════════════════════════════════
       CARD 6: THE FOUNDER'S DIRECTIVE & PATHWAYS (DARK #09090B)
       ═════════════════════════════════════════════════════════════ -->
  <!-- svelte-ignore a11y_no_static_element_interactions -->
  <section
    class="fullscreen-card card-dark"
    data-theme="dark"
    id="covenant"
    aria-label="Founder's Directive and Pathways"
    onmousemove={handleMouseMove}
    style="--spotlight-x: {mouseX}%; --spotlight-y: {mouseY}%;"
  >
    <div class="ambient-spotlight" aria-hidden="true"></div>

    <div class="card-inner covenant-stack reveal-item">
      <div class="covenant-header">
        <span class="eyebrow-label mono"
          >08 · THE FOUNDER'S DIRECTIVE · EST. 2024</span
        >
        <blockquote class="covenant-quote">
          “Build with intention, or not at all. We build tools that require
          responsibility, because responsibility is the precursor to freedom.”
        </blockquote>
        <cite class="covenant-author mono"
          >ANSHUM SRIVASTAVA · FOUNDER, PROGETA TECHNOLOGIES</cite
        >
      </div>

      <div class="pathways-table">
        <a href={DPDP_MAILTO} class="pathway-row">
          <span class="pathway-index mono">01</span>
          <span class="pathway-title">DPDP Sessions for Corporate Offices</span>
          <span class="pathway-desc"
            >Data fiduciary readiness, consent architecture &amp; executive
            briefings. Email support@progeta.in.</span
          >
          <Icon name="mail" size={18} />
        </a>
        <a href={AI_MAILTO} class="pathway-row">
          <span class="pathway-index mono">02</span>
          <span class="pathway-title">AI Cybersecurity for Colleges</span>
          <span class="pathway-desc"
            >Campus intensives on LLM defense, adversarial ML &amp; threat
            triage. Email support@progeta.in.</span
          >
          <Icon name="mail" size={18} />
        </a>
        <a href="/verify" class="pathway-row">
          <span class="pathway-index mono">03</span>
          <span class="pathway-title">Credential Verification</span>
          <span class="pathway-desc"
            >Verify issued Progeta Technologies certificates (PGT-ID).</span
          >
          <Icon name="arrow_forward" size={18} />
        </a>
        <a href="/intel" class="pathway-row">
          <span class="pathway-index mono">04</span>
          <span class="pathway-title">Intelligence Briefs</span>
          <span class="pathway-desc"
            >Read published research on local-first systems and threat ecology.</span
          >
          <Icon name="arrow_forward" size={18} />
        </a>
      </div>
    </div>

    <div class="card-bottom-bar dark-bar">
      <span class="card-step-indicator mono">08 / 08 · BANGALORE, INDIA</span>
      <a
        href="#foundation"
        class="card-scroll-anchor"
        aria-label="Return to top"
      >
        <span class="mono">RETURN TO TOP</span>
        <Icon name="keyboard_arrow_up" size={18} />
      </a>
    </div>
  </section>
</div>

<style>
  /* ═════════════════════════════════════════════════════════════
     FULL-SCREEN ALTERNATING CARDS ARCHITECTURE
     ═════════════════════════════════════════════════════════════ */
  .cards-deck-container {
    width: 100%;
    position: relative;
    overflow-x: hidden;
  }

  .fullscreen-card {
    min-height: 100dvh;
    width: 100%;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    align-items: center;
    position: relative;
    box-sizing: border-box;
    padding: clamp(5rem, 8vh, 6rem) 2rem 1.75rem;
    overflow-x: clip;
    overflow-y: visible;
  }

  .card-inner {
    width: 100%;
    max-width: 1160px;
    margin: auto 0;
    position: relative;
    z-index: 2;
  }

  .mono {
    font-family: var(--font-mono, "DM Mono", monospace);
    letter-spacing: 0.06em;
  }

  /* ── THEME SURFACES ──────────────────────────────────── */
  .fullscreen-card[data-theme="light"] {
    background-color: #ffffff;
    color: #09090b;
  }

  .card-launchpad {
    background-color: #f8fafc !important;
  }

  .fullscreen-card[data-theme="dark"] {
    background-color: #09090b;
    color: #f8fafc;
  }

  .ambient-spotlight {
    position: absolute;
    inset: 0;
    pointer-events: none;
    z-index: 1;
    background: radial-gradient(
      circle 640px at var(--spotlight-x, 50%) var(--spotlight-y, 50%),
      rgba(255, 255, 255, 0.045),
      transparent 75%
    );
    transition: background 0.15s ease-out;
  }

  /* ── TYPOGRAPHY ──────────────────────────────────────── */
  .eyebrow-label {
    display: block;
    font-size: 11px;
    font-weight: 500;
    margin-bottom: 1rem;
    color: #64748b;
  }

  .fullscreen-card[data-theme="dark"] .eyebrow-label {
    color: #94a3b8;
  }

  .card-monument-title {
    font-family: var(--font-display, "Outfit", sans-serif);
    font-size: clamp(2rem, 3.6vw, 3.2rem);
    font-weight: 600;
    line-height: 1.12;
    letter-spacing: -0.03em;
    margin: 0 0 1.15rem;
  }

  .card-lead-text {
    font-family: var(--font-body, "Inter", sans-serif);
    font-size: clamp(1rem, 1.15vw, 1.1rem);
    line-height: 1.65;
    max-width: 540px;
    margin: 0 0 1.75rem;
    color: #475569;
  }

  .fullscreen-card[data-theme="dark"] .card-lead-text {
    color: #94a3b8;
  }

  /* ── BUTTONS ─────────────────────────────────────────── */
  .btn-card-primary,
  .btn-card-primary-light,
  .btn-card-secondary {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.78rem 1.5rem;
    border-radius: 9999px;
    font-family: var(--font-body, "Inter", sans-serif);
    font-size: 14px;
    font-weight: 500;
    text-decoration: none;
    transition:
      transform 0.2s cubic-bezier(0.16, 1, 0.3, 1),
      background-color 0.18s ease,
      border-color 0.18s ease,
      box-shadow 0.2s ease;
  }

  .btn-card-primary:active,
  .btn-card-primary-light:active,
  .btn-card-secondary:active {
    transform: scale(0.982);
  }

  .magnetic-btn > * {
    display: inline-flex;
    align-items: center;
    pointer-events: none;
    will-change: transform;
  }

  .btn-card-primary {
    background-color: #09090b;
    color: #ffffff;
    border: 1px solid #09090b;
  }

  .btn-card-primary:hover {
    background-color: #27272a;
    transform: translateY(-2px);
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
  }

  .btn-card-primary-light {
    background-color: #ffffff;
    color: #09090b;
    border: 1px solid #ffffff;
  }

  .btn-card-primary-light:hover {
    background-color: #e2e8f0;
    transform: translateY(-2px);
    box-shadow: 0 8px 24px rgba(255, 255, 255, 0.16);
  }

  .btn-card-secondary {
    background-color: transparent;
    color: #09090b;
    border: 1px solid rgba(0, 0, 0, 0.15);
  }

  .btn-card-secondary:hover {
    border-color: #09090b;
    background-color: rgba(0, 0, 0, 0.03);
    transform: translateY(-1px);
  }

  .card-actions-row {
    display: flex;
    align-items: center;
    gap: 0.85rem;
    flex-wrap: wrap;
    margin-top: 1.5rem;
  }

  /* ── BOTTOM STEP BAR ─────────────────────────────────── */
  .card-bottom-bar {
    position: relative;
    width: 100%;
    max-width: 1160px;
    margin: 2.5rem auto 0;
    display: flex;
    justify-content: space-between;
    align-items: center;
    z-index: 5;
    padding-top: 0.85rem;
    border-top: 1px solid rgba(0, 0, 0, 0.08);
  }

  .card-bottom-bar.dark-bar {
    border-top-color: rgba(255, 255, 255, 0.1);
  }

  .card-step-indicator {
    font-size: 11px;
    color: #64748b;
  }

  .dark-bar .card-step-indicator {
    color: #94a3b8;
  }

  .card-scroll-anchor {
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
    font-size: 11px;
    font-weight: 500;
    text-decoration: none;
    color: #09090b;
    transition:
      opacity 0.2s ease,
      transform 0.2s ease;
  }

  .dark-bar .card-scroll-anchor {
    color: #ffffff;
  }

  .card-scroll-anchor:hover {
    opacity: 0.75;
    transform: translateY(2px);
  }

  /* ═════════════════════════════════════════════════════════════
     CARD 1: HERO
     ═════════════════════════════════════════════════════════════ */
  .hero-kinetic-canvas {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
    z-index: 1;
  }

  .hero-split-stage {
    display: grid;
    grid-template-columns: 1.15fr 0.85fr;
    gap: clamp(2rem, 4vw, 4rem);
    align-items: center;
  }

  .hero-editorial-col {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    text-align: left;
    min-width: 0;
  }

  .hero-visual-stage {
    background: #09090b;
    border: 1px solid #18181b;
    border-radius: 16px;
    position: relative;
    overflow: hidden;
    min-height: 440px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    padding: 1.15rem 1.25rem;
    box-shadow: 0 24px 48px rgba(9, 9, 11, 0.16);
  }

  .hero-stage-photo {
    opacity: 0.28;
    object-fit: cover;
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
  }

  .hero-stage-corner {
    position: relative;
    z-index: 2;
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 0.5rem;
    font-size: 0.65rem;
    letter-spacing: 0.1em;
    color: rgba(248, 250, 252, 0.72);
  }

  .hero-stage-bottom {
    justify-content: flex-end;
  }

  .hero-stage-core {
    position: relative;
    z-index: 2;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: auto 0;
    max-width: 100%;
  }

  .hero-marquee-strip {
    width: 100%;
    max-width: 1160px;
    overflow: hidden;
    border-top: 1px solid rgba(9, 9, 11, 0.08);
    border-bottom: 1px solid rgba(9, 9, 11, 0.08);
    padding: 0.65rem 0;
    margin: 1.5rem 0 0.75rem;
    position: relative;
    z-index: 2;
    mask-image: linear-gradient(
      90deg,
      transparent,
      #000 8%,
      #000 92%,
      transparent
    );
  }

  .hero-marquee-track {
    display: flex;
    width: max-content;
    font-size: 0.7rem;
    letter-spacing: 0.12em;
    color: #52525b;
    animation: hero-marquee-scroll 34s linear infinite;
  }

  @keyframes hero-marquee-scroll {
    from {
      transform: translateX(0);
    }
    to {
      transform: translateX(-50%);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .hero-marquee-track {
      animation: none;
    }
  }

  .editorial-thumb {
    width: 100%;
    aspect-ratio: 16 / 7;
    object-fit: cover;
    border-radius: 12px;
    border: 1px solid #e4e4e7;
    display: block;
    margin-bottom: 1rem;
  }

  .editorial-thumb-dark {
    border-color: #27272a;
  }

  .hero-telemetry-bar {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.38rem 0.85rem;
    margin-bottom: 1.5rem;
    border: 1px solid rgba(9, 9, 11, 0.12);
    border-radius: 9999px;
    background: rgba(255, 255, 255, 0.85);
    font-size: 0.72rem;
    letter-spacing: 0.08em;
    font-variant-numeric: tabular-nums;
    color: #52525b;
    max-width: 100%;
    white-space: nowrap;
  }

  .telemetry-dot {
    width: 6px;
    height: 6px;
    border-radius: 9999px;
    background: #09090b;
    flex-shrink: 0;
  }

  .hero-inline-link {
    color: #09090b;
    text-decoration: underline;
    text-decoration-thickness: 1px;
    text-underline-offset: 4px;
    text-decoration-color: rgba(9, 9, 11, 0.35);
    font-weight: 500;
    transition:
      text-decoration-color 0.2s ease,
      color 0.2s ease;
  }

  .hero-inline-link:hover,
  .hero-inline-link:focus-visible {
    color: #09090b;
    text-decoration-color: #09090b;
  }

  /* ── DPDP READINESS SELF-CHECK ───────────────────────── */
  .dpdp-readiness-box {
    margin-top: 1.35rem;
    padding: 1rem;
    border: 1px solid #27272a;
    border-radius: 12px;
    background: rgba(255, 255, 255, 0.025);
  }

  .dpdp-readiness-head {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 0.75rem;
    flex-wrap: wrap;
    margin-bottom: 0.75rem;
  }

  .dpdp-readiness-label {
    font-size: 10.5px;
    letter-spacing: 0.08em;
    color: #94a3b8;
  }

  .dpdp-status-badge {
    font-size: 10.5px;
    letter-spacing: 0.04em;
    font-variant-numeric: tabular-nums;
    padding: 0.2rem 0.55rem;
    border-radius: 9999px;
    border: 1px solid #3f3f46;
    background: rgba(255, 255, 255, 0.06);
    color: #e4e4e7;
  }

  .dpdp-status-badge.partial {
    border-color: #71717a;
    color: #fafafa;
  }

  .dpdp-status-badge.ready {
    background: #ffffff;
    border-color: #ffffff;
    color: #09090b;
  }

  .dpdp-checks-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0.5rem;
  }

  .dpdp-check-pill {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.5rem 0.65rem;
    border-radius: 8px;
    border: 1px solid #27272a;
    background: rgba(255, 255, 255, 0.02);
    color: #a1a1aa;
    font-family: var(--font-body, "Inter", sans-serif);
    font-size: 12.5px;
    text-align: left;
    cursor: pointer;
    transition:
      border-color 0.2s ease,
      background-color 0.2s ease,
      color 0.2s ease;
  }

  .dpdp-check-pill:hover {
    border-color: #52525b;
    color: #f4f4f5;
  }

  .dpdp-check-pill.checked {
    border-color: #f4f4f5;
    background: rgba(255, 255, 255, 0.08);
    color: #ffffff;
  }

  .dpdp-check-box {
    width: 16px;
    height: 16px;
    border-radius: 4px;
    border: 1px solid #52525b;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    color: #09090b;
    background: transparent;
    transition:
      background-color 0.2s ease,
      border-color 0.2s ease;
  }

  .dpdp-check-pill.checked .dpdp-check-box {
    background: #ffffff;
    border-color: #ffffff;
  }

  /* ── CAMPUS COHORT FORMAT SELECTOR ───────────────────── */
  .cohort-format-box {
    margin-top: 1.35rem;
    display: flex;
    flex-direction: column;
    gap: 0.55rem;
    max-width: 100%;
  }

  .cohort-segmented {
    display: inline-flex;
    flex-wrap: wrap;
    gap: 0.3rem;
    padding: 0.28rem;
    border-radius: 12px;
    background: rgba(9, 9, 11, 0.045);
    border: 1px solid rgba(9, 9, 11, 0.09);
    width: fit-content;
    max-width: 100%;
  }

  .cohort-seg-btn {
    padding: 0.45rem 0.85rem;
    border: none;
    border-radius: 8px;
    background: transparent;
    color: #52525b;
    font-family: var(--font-body, "Inter", sans-serif);
    font-size: 12.5px;
    font-weight: 500;
    cursor: pointer;
    transition:
      background-color 0.2s ease,
      color 0.2s ease;
  }

  .cohort-seg-btn:hover {
    color: #09090b;
  }

  .cohort-seg-btn.active {
    background: #09090b;
    color: #ffffff;
  }

  .cohort-meta-note {
    font-size: 11px;
    letter-spacing: 0.04em;
    color: #52525b;
  }

  .hero-monument-left {
    font-family: var(--font-display, "Outfit", sans-serif);
    font-size: clamp(2.6rem, 4.8vw, 4.5rem);
    font-weight: 600;
    line-height: 1.06;
    letter-spacing: -0.035em;
    color: #09090b;
    margin: 0 0 1.25rem;
    text-align: left;
  }

  .hero-monument-accent {
    color: #64748b;
  }

  .hero-thesis-left {
    font-family: var(--font-body, "Inter", sans-serif);
    font-size: clamp(1.02rem, 1.3vw, 1.16rem);
    line-height: 1.6;
    color: #475569;
    max-width: 580px;
    margin: 0 0 2rem;
    text-align: left;
  }

  .hero-cta-row {
    display: flex;
    align-items: center;
    justify-content: flex-start;
    gap: 0.9rem;
    flex-wrap: wrap;
  }

  /* ═════════════════════════════════════════════════════════════
     CARD 2: FIRST PRINCIPLES
     ═════════════════════════════════════════════════════════════ */
  .principles-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 4rem;
    align-items: center;
  }

  .index-list {
    display: flex;
    flex-direction: column;
    border-top: 1px solid rgba(255, 255, 255, 0.12);
  }

  .index-row-btn {
    position: relative;
    display: grid;
    grid-template-columns: 36px 1fr auto auto;
    align-items: center;
    gap: 1rem;
    padding: 1.15rem 0.75rem;
    background: transparent;
    border: none;
    border-bottom: 1px solid rgba(255, 255, 255, 0.12);
    color: #94a3b8;
    text-align: left;
    cursor: pointer;
    transition:
      color 0.2s ease,
      background-color 0.2s ease,
      transform 0.24s cubic-bezier(0.16, 1, 0.3, 1);
  }

  .index-row-btn::before {
    content: "";
    position: absolute;
    left: 0;
    top: 50%;
    transform: translateY(-50%) scaleY(0);
    width: 2px;
    height: 56%;
    background: #ffffff;
    border-radius: 2px;
    transition:
      transform 0.24s cubic-bezier(0.16, 1, 0.3, 1),
      opacity 0.2s ease;
    opacity: 0;
  }

  .index-row-btn:hover {
    color: #ffffff;
    transform: translateX(4px);
  }

  .index-row-btn.active {
    color: #ffffff;
    transform: translateX(6px);
  }

  .index-row-btn.active::before {
    transform: translateY(-50%) scaleY(1);
    opacity: 1;
  }

  .index-row-btn:active {
    transform: translateX(4px) scale(0.985);
  }

  .index-num {
    font-size: 11px;
    opacity: 0.7;
  }

  .index-title {
    font-family: var(--font-display, "Outfit", sans-serif);
    font-size: 1.2rem;
    font-weight: 500;
  }

  .index-sub {
    font-size: 12.5px;
    color: #64748b;
  }

  .index-row-btn.active .index-sub {
    color: #cbd5e1;
  }

  .editorial-reading-panel {
    padding: 2.5rem;
    border: 1px solid rgba(255, 255, 255, 0.12);
    border-radius: 16px;
    background: radial-gradient(
      600px circle at var(--mx, 50%) var(--my, 50%),
      rgba(255, 255, 255, 0.05),
      transparent 40%
    ), rgba(255, 255, 255, 0.025);
    min-height: 380px;
    position: relative;
    box-sizing: border-box;
  }

  .panel-meta {
    display: flex;
    justify-content: space-between;
    font-size: 11px;
    color: #64748b;
    margin-bottom: 1.25rem;
  }

  .panel-heading {
    font-family: var(--font-display, "Outfit", sans-serif);
    font-size: 2rem;
    font-weight: 600;
    color: #ffffff;
    margin: 0 0 1rem;
  }

  .panel-prose {
    font-size: 1rem;
    line-height: 1.7;
    color: #cbd5e1;
    margin: 0 0 2rem;
  }

  .panel-rule {
    padding-top: 1.25rem;
    border-top: 1px solid rgba(255, 255, 255, 0.1);
  }

  .rule-caption {
    display: block;
    font-size: 10.5px;
    color: #64748b;
    margin-bottom: 0.4rem;
  }

  .rule-statement {
    font-size: 0.98rem;
    color: #f8fafc;
    line-height: 1.5;
    margin: 0;
  }

  /* ═════════════════════════════════════════════════════════════
     SHARED SPLIT GRID (CARDS 3, 4, 5)
     ═════════════════════════════════════════════════════════════ */
  .split-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 4rem;
    align-items: center;
  }

  .split-visual-col,
  .split-info-col {
    min-width: 0;
    max-width: 100%;
  }

  /* ── CARD 3: LAUNCHPAD & INSTITUTIONAL SESSIONS ──────── */
  .mode-pill-switch {
    display: inline-flex;
    gap: 0.35rem;
    padding: 0.3rem;
    border-radius: 9999px;
    background: rgba(0, 0, 0, 0.05);
    border: 1px solid rgba(0, 0, 0, 0.08);
    margin-bottom: 1.25rem;
    width: fit-content;
  }

  .mode-pill-btn {
    min-height: 44px;
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
    padding: 0.48rem 1rem;
    border-radius: 9999px;
    border: none;
    background: transparent;
    color: #475569;
    font-size: 13px;
    font-weight: 500;
    cursor: pointer;
    transition:
      background-color 0.2s ease,
      color 0.2s ease,
      transform 0.18s cubic-bezier(0.16, 1, 0.3, 1);
  }

  .mode-pill-btn.active {
    background: #09090b;
    color: #ffffff;
  }

  .mode-pill-btn:active {
    transform: scale(0.98);
  }

  .track-tabs {
    display: flex;
    flex-direction: column;
    border-top: 1px solid rgba(0, 0, 0, 0.1);
  }

  .track-tab-row {
    position: relative;
    display: grid;
    grid-template-columns: auto 1fr auto;
    align-items: center;
    gap: 0.85rem;
    padding: 1rem 0.75rem;
    background: transparent;
    border: none;
    border-bottom: 1px solid rgba(0, 0, 0, 0.1);
    color: #64748b;
    text-align: left;
    cursor: pointer;
    transition:
      color 0.2s ease,
      background-color 0.2s ease,
      border-color 0.2s ease,
      transform 0.24s cubic-bezier(0.16, 1, 0.3, 1);
  }

  .track-tab-row::before {
    content: "";
    position: absolute;
    left: 0;
    top: 50%;
    transform: translateY(-50%) scaleY(0);
    width: 2px;
    height: 56%;
    background: #09090b;
    border-radius: 2px;
    transition:
      transform 0.24s cubic-bezier(0.16, 1, 0.3, 1),
      opacity 0.2s ease;
    opacity: 0;
  }

  .track-tab-row:hover {
    color: #09090b;
    transform: translateX(4px);
  }

  .track-tab-row.active {
    color: #09090b;
    transform: translateX(6px);
  }

  .track-tab-row.active::before {
    transform: translateY(-50%) scaleY(1);
    opacity: 1;
  }

  .track-tab-row:active {
    transform: translateX(4px) scale(0.985);
  }

  .track-num {
    font-size: 10.5px;
  }

  .track-name {
    font-family: var(--font-display, "Outfit", sans-serif);
    font-size: 1.05rem;
    font-weight: 500;
  }

  .track-dur {
    font-size: 10.5px;
    white-space: nowrap;
  }

  .syllabus-card {
    background: radial-gradient(
      600px circle at var(--mx, 50%) var(--my, 50%),
      rgba(9, 9, 11, 0.035),
      transparent 40%
    ), #ffffff;
    border: 1px solid rgba(0, 0, 0, 0.09);
    border-radius: 16px;
    padding: 2.25rem;
    box-shadow: 0 8px 30px rgba(0, 0, 0, 0.03);
    min-height: 380px;
    position: relative;
    box-sizing: border-box;
    transition:
      border-color 0.25s ease,
      box-shadow 0.25s ease;
  }

  .syllabus-top {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 0.75rem;
    font-size: 11px;
    color: #64748b;
    margin-bottom: 1rem;
  }

  .costing-pill {
    padding: 0.25rem 0.65rem;
    border-radius: 9999px;
    background: #09090b;
    color: #ffffff;
    font-size: 10.5px;
    font-weight: 500;
  }

  .syllabus-title {
    font-family: var(--font-display, "Outfit", sans-serif);
    font-size: 1.5rem;
    font-weight: 600;
    color: #09090b;
    margin: 0 0 0.75rem;
  }

  .syllabus-focus {
    font-size: 0.95rem;
    line-height: 1.6;
    color: #475569;
    margin: 0 0 1.5rem;
  }

  .syllabus-divider {
    height: 1px;
    background: rgba(0, 0, 0, 0.08);
    margin-bottom: 1.25rem;
  }

  .deliverables-label {
    display: block;
    font-size: 10.5px;
    color: #64748b;
    margin-bottom: 0.85rem;
  }

  .deliverables-list {
    list-style: none;
    padding: 0;
    margin: 0 0 1.5rem;
    display: flex;
    flex-direction: column;
    gap: 0.65rem;
  }

  .deliverables-list li {
    display: flex;
    align-items: center;
    gap: 0.6rem;
    font-size: 0.92rem;
    color: #1e293b;
  }

  .syllabus-outcome,
  .syllabus-outcome-link {
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
    font-size: 11.5px;
    color: #09090b;
    padding-top: 1rem;
    border-top: 1px solid rgba(0, 0, 0, 0.06);
    width: 100%;
    text-decoration: none;
  }

  .syllabus-outcome-link:hover {
    text-decoration: underline;
  }

  /* ── CARD 4: SELFOS ARCHITECTURE ─────────────────────── */
  .arch-toggle-group {
    display: inline-flex;
    gap: 0.5rem;
    padding: 0.3rem;
    border-radius: 9999px;
    background: rgba(255, 255, 255, 0.06);
    border: 1px solid rgba(255, 255, 255, 0.1);
    margin-bottom: 1.5rem;
    width: fit-content;
  }

  .arch-toggle-btn {
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
    padding: 0.5rem 1rem;
    border-radius: 9999px;
    border: none;
    background: transparent;
    color: #94a3b8;
    font-size: 13px;
    font-weight: 500;
    cursor: pointer;
    transition:
      background-color 0.2s ease,
      color 0.2s ease;
  }

  .arch-toggle-btn.active {
    background: #ffffff;
    color: #09090b;
  }

  .arch-comparison-table {
    border-top: 1px solid rgba(255, 255, 255, 0.1);
  }

  .comp-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0.9rem 0;
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    gap: 1rem;
  }

  .comp-label {
    font-size: 11px;
    color: #64748b;
  }

  .comp-value {
    font-size: 0.95rem;
    color: #f8fafc;
    text-align: right;
  }

  .comp-row.muted .comp-value {
    color: #64748b;
  }

  .schema-panel {
    background: rgba(255, 255, 255, 0.03);
    border: 1px solid rgba(255, 255, 255, 0.12);
    border-radius: 16px;
    padding: 1.75rem;
  }

  .schema-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 11px;
    color: #94a3b8;
    padding-bottom: 1rem;
    border-bottom: 1px solid rgba(255, 255, 255, 0.08);
    margin-bottom: 1.25rem;
  }

  .schema-action-btn {
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
    padding: 0.3rem 0.7rem;
    border-radius: 9999px;
    background: rgba(255, 255, 255, 0.08);
    border: 1px solid rgba(255, 255, 255, 0.14);
    color: #f8fafc;
    font-size: 11px;
    cursor: pointer;
    transition:
      background-color 0.2s ease,
      transform 0.15s ease;
  }

  .schema-action-btn:hover {
    background: rgba(255, 255, 255, 0.16);
    transform: translateY(-1px);
  }

  .schema-code {
    margin: 0 0 1rem;
    font-size: 12.5px;
    line-height: 1.65;
    color: #e2e8f0;
    overflow-x: auto;
  }

  .schema-commit-bar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0.65rem 0.9rem;
    border-radius: 8px;
    background: rgba(255, 255, 255, 0.05);
    font-size: 11.5px;
    color: #cbd5e1;
    margin-bottom: 1rem;
  }

  .commit-time {
    color: #38bdf8;
  }

  .schema-footer {
    display: flex;
    gap: 0.65rem;
    flex-wrap: wrap;
    font-size: 11px;
    color: #64748b;
    padding-top: 1rem;
    border-top: 1px solid rgba(255, 255, 255, 0.08);
  }

  /* ── CARD 5: INNERCIRCLE CHAPTERS ────────────────────── */
  .chapter-list {
    display: flex;
    flex-direction: column;
    border-top: 1px solid rgba(0, 0, 0, 0.1);
  }

  .chapter-row-btn {
    display: grid;
    grid-template-columns: 44px 1fr auto;
    align-items: center;
    gap: 0.85rem;
    padding: 1rem 0.5rem;
    background: transparent;
    border: none;
    border-bottom: 1px solid rgba(0, 0, 0, 0.1);
    text-align: left;
    cursor: pointer;
    color: #64748b;
    transition:
      color 0.2s ease,
      padding-left 0.2s ease;
  }

  .chapter-row-btn:hover,
  .chapter-row-btn.active {
    color: #09090b;
    transform: translateX(6px);
  }

  .chapter-code {
    font-size: 11px;
    font-weight: 600;
  }

  .chapter-info {
    display: flex;
    flex-direction: column;
    gap: 0.15rem;
  }

  .chapter-name {
    font-family: var(--font-display, "Outfit", sans-serif);
    font-size: 1.1rem;
    font-weight: 500;
    color: inherit;
  }

  .chapter-cadence {
    font-size: 11px;
    color: #64748b;
  }

  .guild-panel {
    background: #f8fafc;
    border: 1px solid rgba(0, 0, 0, 0.08);
    border-radius: 16px;
    padding: 2rem;
  }

  .guild-geometry {
    width: 100%;
    height: auto;
    max-height: 180px;
    margin-bottom: 1.25rem;
  }

  .svg-pulse-ring {
    transform-box: fill-box;
    transform-origin: center;
    animation: ring-breathe 2.4s ease-in-out infinite;
  }

  @keyframes ring-breathe {
    0%,
    100% {
      transform: scale(1);
      opacity: 0.25;
    }
    50% {
      transform: scale(1.25);
      opacity: 0.6;
    }
  }

  .guild-detail-block {
    background: #ffffff;
    border: 1px solid rgba(0, 0, 0, 0.08);
    border-radius: 12px;
    padding: 1.25rem;
  }

  .guild-detail-meta {
    display: flex;
    justify-content: space-between;
    font-size: 11px;
    color: #64748b;
    margin-bottom: 0.65rem;
  }

  .guild-detail-focus {
    font-size: 0.95rem;
    line-height: 1.6;
    color: #09090b;
    margin: 0 0 0.5rem;
  }

  .guild-detail-standard {
    font-size: 0.85rem;
    color: #475569;
    margin: 0;
  }

  /* ═════════════════════════════════════════════════════════════
     CARD 6: FOUNDER'S DIRECTIVE & PATHWAYS
     ═════════════════════════════════════════════════════════════ */
  .covenant-stack {
    display: flex;
    flex-direction: column;
    gap: 3rem;
  }

  .covenant-header {
    max-width: 820px;
  }

  .covenant-quote {
    font-family: var(--font-display, "Outfit", sans-serif);
    font-size: clamp(1.45rem, 2.6vw, 2.15rem);
    font-weight: 500;
    line-height: 1.38;
    color: #ffffff;
    margin: 0 0 1.25rem;
    font-style: normal;
  }

  .covenant-author {
    display: block;
    font-size: 11.5px;
    color: #64748b;
  }

  .pathways-table {
    display: flex;
    flex-direction: column;
    border-top: 1px solid rgba(255, 255, 255, 0.12);
  }

  .pathway-row {
    display: grid;
    grid-template-columns: 44px 1.2fr 1.6fr auto;
    align-items: center;
    gap: 1.5rem;
    padding: 1.35rem 0.5rem;
    border-bottom: 1px solid rgba(255, 255, 255, 0.12);
    text-decoration: none;
    color: #cbd5e1;
    transition:
      color 0.2s ease,
      transform 0.2s cubic-bezier(0.16, 1, 0.3, 1),
      border-color 0.2s ease;
  }

  .pathway-row:hover {
    color: #ffffff;
    transform: translateX(8px);
    border-bottom-color: rgba(255, 255, 255, 0.35);
  }

  .pathway-index {
    font-size: 11px;
    color: #64748b;
  }

  .pathway-title {
    font-family: var(--font-display, "Outfit", sans-serif);
    font-size: 1.15rem;
    font-weight: 500;
    color: #ffffff;
  }

  .pathway-desc {
    font-size: 0.92rem;
    color: #94a3b8;
  }

  /* ═════════════════════════════════════════════════════════════
     RESPONSIVE VIEWPORTS
     ═════════════════════════════════════════════════════════════ */
  @media (max-width: 960px) {
    .hero-split-stage,
    .principles-grid,
    .split-grid {
      grid-template-columns: 1fr;
      gap: 2.25rem;
    }

    .hero-visual-stage {
      min-height: 360px;
    }

    .pathway-row {
      grid-template-columns: 36px 1fr auto;
      gap: 0.75rem;
    }

    .pathway-desc {
      display: none;
    }
  }

  /* ── HERO THREE PILLARS STRIP & DARK FLAGSHIP OVERRIDES ─── */
  .hero-pillars-strip {
    margin-top: 2.5rem;
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 0.75rem;
    width: 100%;
    max-width: 680px;
  }

  .hero-pillar-chip {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 0.2rem;
    padding: 0.85rem 1rem;
    border: 1px solid #e4e4e7;
    border-radius: 10px;
    background: rgba(255, 255, 255, 0.86);
    text-decoration: none;
    color: #09090b;
    transition:
      transform 0.2s ease,
      border-color 0.2s ease,
      box-shadow 0.2s ease;
  }

  .hero-pillar-chip:hover {
    transform: translateY(-2px);
    border-color: #09090b;
    box-shadow: 0 8px 20px rgba(9, 9, 11, 0.06);
  }

  .hero-pillar-chip:active {
    transform: scale(0.98);
  }

  .pillar-chip-code {
    font-size: 0.68rem;
    letter-spacing: 0.1em;
    color: #71717a;
  }

  .pillar-chip-name {
    font-family: var(--font-display, "Outfit", sans-serif);
    font-weight: 600;
    font-size: 0.98rem;
  }

  .pillar-chip-sub {
    font-size: 0.78rem;
    color: #52525b;
  }

  .dark-tab-row {
    background: rgba(255, 255, 255, 0.03) !important;
    border-color: #27272a !important;
    color: #e4e4e7 !important;
  }

  .dark-tab-row::before {
    background: #ffffff !important;
  }

  .dark-tab-row:hover {
    background: rgba(255, 255, 255, 0.06) !important;
    border-color: #3f3f46 !important;
    color: #ffffff !important;
  }

  .dark-tab-row.active {
    background: rgba(255, 255, 255, 0.09) !important;
    border-color: #f8fafc !important;
    color: #ffffff !important;
  }

  .dark-secondary {
    color: #f8fafc !important;
    border-color: #3f3f46 !important;
  }

  .dark-syllabus-card {
    background: radial-gradient(
      600px circle at var(--mx, 50%) var(--my, 50%),
      rgba(255, 255, 255, 0.06),
      transparent 40%
    ), #111114 !important;
    border-color: #27272a !important;
    color: #f8fafc !important;
  }

  .dark-syllabus-card .syllabus-title {
    color: #ffffff !important;
  }

  .dark-syllabus-card .syllabus-code,
  .dark-syllabus-card .deliverables-label {
    color: #a1a1aa !important;
  }

  .dark-syllabus-card .syllabus-focus,
  .dark-syllabus-card .deliverables-list li {
    color: #d4d4d8 !important;
  }

  .dark-costing-pill {
    background: rgba(255, 255, 255, 0.08) !important;
    color: #f8fafc !important;
    border-color: #3f3f46 !important;
  }

  .dark-divider {
    background: #27272a !important;
  }

  .dark-outcome-link {
    color: #ffffff !important;
  }

  .arch-toggle-btn:active,
  .schema-action-btn:active,
  .rail-dot-btn:active {
    transform: scale(0.98);
  }

  .chapter-row-btn:active {
    transform: translateX(4px) scale(0.985);
  }

  .pathway-row:active {
    transform: translateX(5px) scale(0.99);
  }

  /* ── TILT SHEEN & CARD INDEX RAIL ──────────────────────── */

  .tilt-surface {
    position: relative;
    transition:
      transform 0.22s cubic-bezier(0.16, 1, 0.3, 1),
      border-color 0.25s ease,
      box-shadow 0.25s ease;
    will-change: transform;
  }

  .tilt-surface::after {
    content: "";
    position: absolute;
    inset: -1px;
    border-radius: inherit;
    pointer-events: none;
    opacity: 0;
    padding: 1px;
    background: radial-gradient(
      420px circle at var(--mx, 50%) var(--my, 50%),
      rgba(9, 9, 11, 0.12),
      transparent 65%
    );
    -webkit-mask:
      linear-gradient(#fff 0 0) content-box,
      linear-gradient(#fff 0 0);
    -webkit-mask-composite: xor;
    mask-composite: exclude;
    transition: opacity 0.25s ease;
  }

  .tilt-surface:hover::after {
    opacity: 1;
  }

  .dark-syllabus-card.tilt-surface::after,
  .editorial-reading-panel.tilt-surface::after {
    background: radial-gradient(
      480px circle at var(--mx, 50%) var(--my, 50%),
      rgba(255, 255, 255, 0.22),
      transparent 65%
    );
  }

  .card-index-rail {
    position: fixed;
    right: 1.25rem;
    top: 50%;
    transform: translateY(-50%);
    z-index: 60;
    display: none;
    flex-direction: column;
    align-items: flex-end;
    gap: 0.55rem;
  }

  @media (min-width: 1360px) {
    .card-index-rail {
      display: flex;
    }
  }

  .rail-dot-btn {
    display: inline-flex;
    align-items: center;
    gap: 0.6rem;
    background: transparent;
    border: none;
    padding: 0.2rem 0.25rem;
    cursor: pointer;
  }

  .rail-tooltip {
    font-size: 0.68rem;
    letter-spacing: 0.08em;
    color: #52525b;
    background: rgba(255, 255, 255, 0.92);
    border: 1px solid #e4e4e7;
    padding: 0.2rem 0.5rem;
    border-radius: 6px;
    opacity: 0;
    transform: translateX(6px);
    pointer-events: none;
    transition:
      opacity 0.2s ease,
      transform 0.2s ease;
    white-space: nowrap;
  }

  .rail-dark .rail-tooltip {
    color: #e4e4e7;
    background: rgba(17, 17, 20, 0.92);
    border-color: #27272a;
  }

  .rail-dot-btn:hover .rail-tooltip,
  .rail-dot-btn:focus-visible .rail-tooltip {
    opacity: 1;
    transform: translateX(0);
  }

  .rail-dot {
    width: 8px;
    height: 8px;
    border-radius: 9999px;
    background: rgba(9, 9, 11, 0.24);
    transition:
      transform 0.25s ease,
      background-color 0.25s ease,
      height 0.25s ease;
  }

  .rail-dark .rail-dot {
    background: rgba(255, 255, 255, 0.28);
  }

  .rail-dot-btn.active .rail-dot {
    background: #09090b;
    height: 20px;
  }

  .rail-dark .rail-dot-btn.active .rail-dot {
    background: #ffffff;
  }

  @media (max-width: 768px) {
    .hero-telemetry-bar {
      font-size: 0.65rem;
      letter-spacing: 0.05em;
      white-space: normal;
      text-align: center;
    }

    .dpdp-checks-grid {
      grid-template-columns: 1fr;
    }

    .cohort-segmented {
      width: 100%;
    }

    .cohort-seg-btn {
      flex: 1 1 auto;
      text-align: center;
    }

    .hero-pillars-strip {
      grid-template-columns: 1fr;
    }

    .fullscreen-card {
      padding: 4.75rem 1.25rem 2.25rem;
      min-height: auto;
    }

    .card-bottom-bar {
      position: static;
      margin-top: 2.5rem;
      left: 0;
      right: 0;
      width: 100%;
    }

    .editorial-reading-panel,
    .syllabus-card,
    .schema-panel,
    .guild-panel {
      padding: 1.5rem;
    }
  }
</style>
