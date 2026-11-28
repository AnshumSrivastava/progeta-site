<script lang="ts">
  import { page } from "$app/state";
  import { afterNavigate } from "$app/navigation";
  import { onMount } from "svelte";
  import Icon from "$lib/components/ui/Icon.svelte";

  let mobileMenuOpen = $state(false);
  let flyoutOpen = $state(false);
  let flyoutTimeout: ReturnType<typeof setTimeout> | null = null;

  // Dynamic Scroll Morphing State
  let scrollY = $state(0);
  let isScrolled = $derived(scrollY > 30);

  // Reactive Nav Theming for Dark/Light Sections via IntersectionObserver
  let currentTheme = $state<"light" | "dark">("light");
  let isDarkTheme = $derived(currentTheme === "dark");
  let activeSection = $state<string | null>(null);
  let themeObserver: IntersectionObserver | null = null;
  let sectionObserver: IntersectionObserver | null = null;

  function observeThemes() {
    if (typeof window === "undefined") return;
    themeObserver?.disconnect();

    const themedElements = document.querySelectorAll<HTMLElement>("[data-theme]");
    if (themedElements.length === 0) {
      currentTheme = "light";
      return;
    }

    themeObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const theme = entry.target.getAttribute("data-theme");
            if (theme === "light" || theme === "dark") {
              currentTheme = theme;
            }
          }
        }
      },
      {
        rootMargin: "-68px 0px -88% 0px",
        threshold: 0
      }
    );

    themedElements.forEach((el) => themeObserver?.observe(el));
  }

  function observeSections() {
    if (typeof window === "undefined") return;
    sectionObserver?.disconnect();

    if (page.url.pathname !== "/") {
      activeSection = null;
      return;
    }

    const sectionIds = ["foundation", "dpdp", "ai-cybersecurity", "launchpad"];
    const targets = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (targets.length === 0) {
      activeSection = null;
      return;
    }

    sectionObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            if (id === "foundation") activeSection = null;
            else if (id === "launchpad") activeSection = "ecosystem";
            else activeSection = id;
          }
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: 0
      }
    );

    targets.forEach((el) => sectionObserver?.observe(el));
  }

  $effect(() => {
    if (typeof document === "undefined") return;
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  });

  onMount(() => {
    observeThemes();
    observeSections();
    return () => {
      themeObserver?.disconnect();
      sectionObserver?.disconnect();
    };
  });

  afterNavigate(() => {
    closeAll();
    requestAnimationFrame(() => {
      observeThemes();
      observeSections();
    });
  });

  // Sliding hover pill coordinates
  let pillLeft = $state(0);
  let pillWidth = $state(0);
  let pillOpacity = $state(0);
  let navListEl: HTMLElement | null = $state(null);

  const navLinks = [
    { id: "ecosystem", label: "Ecosystem", href: "/#launchpad", hasFlyout: true },
    { id: "dpdp", label: "DPDP Corporate", href: "/dpdp" },
    { id: "ai-cybersecurity", label: "AI Cybersecurity", href: "/ai-cybersecurity" },
    { id: "intel", label: "Research", href: "/intel" },
    { id: "about", label: "About", href: "/about" }
  ];

  const initiatives = [
    {
      id: "launchpad",
      code: "STAGE 01",
      title: "LaunchPad",
      category: "Cybersecurity Academics",
      desc: "Six-month operational specialisations in CTI, Cloud Defense, and SOC Engineering. Live-fire threat sandboxes.",
      icon: "terminal",
      href: "/launchpad"
    },
    {
      id: "selfos",
      code: "AGENCY 02",
      title: "SelfOS",
      category: "Personal Operating Architecture",
      desc: "Local-first personal operating system with embedded SQLite and zero server telemetry.",
      icon: "memory",
      href: "/selfos"
    },
    {
      id: "innercircle",
      code: "GUILD 03",
      title: "InnerCircle",
      category: "Sovereign Guild & Peerage",
      desc: "Private, vetted collective of technical founders and researchers. Quarterly Bangalore summits.",
      icon: "hub",
      href: "/innercircle"
    }
  ];

  function handleLinkHover(e: MouseEvent) {
    const target = e.currentTarget as HTMLElement;
    if (navListEl) {
      const navRect = navListEl.getBoundingClientRect();
      const targetRect = target.getBoundingClientRect();
      pillLeft = targetRect.left - navRect.left;
      pillWidth = targetRect.width;
      pillOpacity = 1;
    }
  }

  function handleNavLeave() {
    pillOpacity = 0;
  }

  function openFlyout() {
    if (flyoutTimeout) clearTimeout(flyoutTimeout);
    flyoutOpen = true;
  }

  function scheduleCloseFlyout() {
    flyoutTimeout = setTimeout(() => {
      flyoutOpen = false;
    }, 180);
  }

  function toggleMobileMenu() {
    mobileMenuOpen = !mobileMenuOpen;
    if (mobileMenuOpen) flyoutOpen = false;
  }

  function closeAll() {
    mobileMenuOpen = false;
    flyoutOpen = false;
  }

  function handleWindowKeydown(e: KeyboardEvent) {
    if (e.key === "Escape") {
      closeAll();
    }
  }

  function isCurrent(href: string): boolean {
    const path = page.url.pathname;
    if (href === "/") return path === "/";
    if (href.startsWith("#")) return false;
    return path.startsWith(href);
  }
</script>

<svelte:window bind:scrollY={scrollY} onkeydown={handleWindowKeydown} />

<!-- ═════════════════════════════════════════════════════════════
     FLOATING DYNAMIC ISLAND NAVIGATION
     Scroll-morphing edge-to-edge header to floating capsule island
     Reactive theming: Smoothly inverts to dark mode on dark cards
     ═════════════════════════════════════════════════════════════ -->
<div class="nav-island-wrapper" class:is-scrolled={isScrolled} class:is-dark-theme={isDarkTheme}>
  <nav class="nav-island" class:is-scrolled={isScrolled} class:is-dark-theme={isDarkTheme} aria-label="Main navigation">
    <!-- Brand Identity -->
    <a href="/" class="nav-brand" onclick={closeAll} aria-label="Progeta Technologies Home">
      <img
        src="/full_official.svg"
        alt="Progeta Technologies"
        class="brand-logo-mark"
        width="136"
        height="24"
      />
    </a>

    <!-- Desktop Nav Links with Sliding Highlight Pill -->
    <!-- svelte-ignore a11y_no_static_element_interactions -->
    <div 
      class="nav-links-track" 
      bind:this={navListEl}
      onmouseleave={handleNavLeave}
    >
      <!-- Sliding Magnetic Highlight Pill -->
      <div 
        class="sliding-pill" 
        style="transform: translateX({pillLeft}px); width: {pillWidth}px; opacity: {pillOpacity};"
        aria-hidden="true"
      ></div>

      {#each navLinks as link}
        {#if link.hasFlyout}
          <!-- svelte-ignore a11y_no_static_element_interactions -->
          <div 
            class="nav-item-flyout-wrap"
            onmouseenter={openFlyout}
            onmouseleave={scheduleCloseFlyout}
            onfocusout={(e) => {
              const next = e.relatedTarget as Node | null;
              if (!next || !(e.currentTarget as HTMLElement).contains(next)) {
                flyoutOpen = false;
              }
            }}
          >
            <button
              type="button"
              class="nav-link-pill nav-disclosure-btn"
              class:active={flyoutOpen || activeSection === "ecosystem"}
              onmouseenter={handleLinkHover}
              onclick={() => (flyoutOpen = !flyoutOpen)}
              aria-expanded={flyoutOpen}
              aria-controls="ecosystem-flyout"
              aria-current={activeSection === "ecosystem" ? "location" : undefined}
            >
              <span>{link.label}</span>
              <span class="chevron-arrow" class:rotate={flyoutOpen} aria-hidden="true">
                <Icon name="expand_more" size={16} weight={flyoutOpen ? 500 : 400} />
              </span>
            </button>

            <!-- Dynamic Animated Ecosystem Flyout Drawer -->
            {#if flyoutOpen}
              <!-- svelte-ignore a11y_no_static_element_interactions -->
              <div 
                id="ecosystem-flyout"
                class="ecosystem-flyout"
                data-theme={isDarkTheme ? "dark" : "light"}
                tabindex="-1"
                onmouseenter={openFlyout}
                onmouseleave={scheduleCloseFlyout}
              >
                <div class="flyout-inner">
                  <div class="flyout-header">
                    <span class="flyout-header-tag mono">PROGETA ECOSYSTEM CONTINUUM</span>
                    <a href="/about" class="flyout-header-link" onclick={closeAll}>
                      <span>Overview</span>
                      <Icon name="arrow_forward" size={14} />
                    </a>
                  </div>

                  <div class="flyout-grid">
                    {#each initiatives as item}
                      <a 
                        href={item.href} 
                        class="flyout-card" 
                        onclick={closeAll}
                      >
                        <div class="flyout-card-top">
                          <span class="flyout-icon-box" aria-hidden="true">
                            <Icon name={item.icon} size={20} />
                          </span>
                          <span class="flyout-card-code mono">{item.code}</span>
                        </div>
                        <h4 class="flyout-card-title">{item.title}</h4>
                        <p class="flyout-card-cat mono">{item.category}</p>
                        <p class="flyout-card-desc">{item.desc}</p>
                      </a>
                    {/each}
                  </div>

                  <div class="flyout-offerings">
                    <a href="/dpdp" class="flyout-offering-link" onclick={closeAll}>
                      <span class="mono flyout-offering-code">CORPORATE · 01</span>
                      <span class="flyout-offering-title">DPDP Corporate Sessions</span>
                      <Icon name="arrow_forward" size={14} />
                    </a>
                    <a href="/ai-cybersecurity" class="flyout-offering-link" onclick={closeAll}>
                      <span class="mono flyout-offering-code">COLLEGES · 02</span>
                      <span class="flyout-offering-title">AI Cybersecurity for Colleges</span>
                      <Icon name="arrow_forward" size={14} />
                    </a>
                  </div>

                  <div class="flyout-footer">
                    <div class="flyout-footer-left">
                      <span class="mono flyout-coord">Bangalore, India</span>
                    </div>
                    <a href="/verify" class="flyout-verify-link" onclick={closeAll}>
                      <Icon name="verified" size={16} />
                      <span>Verify Cryptographic Credentials</span>
                    </a>
                  </div>
                </div>
              </div>
            {/if}
          </div>
        {:else}
          {@const isRouteActive = isCurrent(link.href)}
          {@const isSectionActive = page.url.pathname === "/" && activeSection === link.id}
          <a
            href={link.href}
            class="nav-link-pill"
            class:active={isRouteActive || isSectionActive}
            aria-current={isRouteActive ? "page" : isSectionActive ? "location" : undefined}
            onmouseenter={handleLinkHover}
            onclick={closeAll}
          >
            <span>{link.label}</span>
          </a>
        {/if}
      {/each}
    </div>

    <!-- Right Controls: Contact CTA & Mobile Toggle -->
    <div class="nav-controls">
      <!-- Contact / Intake CTA Pill -->
      <a href="/contact" class="nav-cta-pill" onclick={closeAll}>
        <span>Connect</span>
        <Icon name="arrow_forward" size={15} />
      </a>

      <!-- Mobile Hamburger Toggle -->
      <button 
        type="button" 
        class="mobile-toggle-btn"
        aria-label="Toggle navigation drawer"
        aria-expanded={mobileMenuOpen}
        onclick={toggleMobileMenu}
      >
        <span class="bar" class:open={mobileMenuOpen}></span>
        <span class="bar" class:open={mobileMenuOpen}></span>
      </button>
    </div>
  </nav>
</div>

<!-- ═════════════════════════════════════════════════════════════
     MOBILE NAVIGATION DRAWER
     Full-height sliding overlay with staggered items
     ═════════════════════════════════════════════════════════════ -->
{#if mobileMenuOpen}
  <div class="mobile-drawer-overlay" onclick={closeAll} role="presentation">
    <!-- svelte-ignore a11y_click_events_have_key_events -->
    <div
      class="mobile-drawer-panel"
      data-theme={isDarkTheme ? "dark" : "light"}
      onclick={(e) => e.stopPropagation()}
      role="dialog"
      aria-modal="true"
      aria-label="Site navigation"
      tabindex="-1"
    >
      <div class="mobile-drawer-header">
        <a href="/" class="nav-brand" onclick={closeAll} aria-label="Progeta Technologies Home">
          <img src="/mainLogo.svg" alt="" class="drawer-logo-mark" width="24" height="20" aria-hidden="true" />
          <span class="brand-name">PROGETA</span>
        </a>
        <button type="button" class="drawer-close-btn" onclick={closeAll} aria-label="Close menu">
          <Icon name="close" size={20} />
        </button>
      </div>

      <div class="mobile-drawer-body">
        <div class="drawer-section">
          <span class="drawer-section-label mono">ECOSYSTEM CONTINUUM</span>
          <div class="drawer-links-stack">
            {#each initiatives as item}
              <a href={item.href} class="drawer-link-card" onclick={closeAll}>
                <div class="drawer-card-icon" aria-hidden="true">
                  <Icon name={item.icon} size={22} />
                </div>
                <div class="drawer-card-info">
                  <span class="drawer-card-code mono">{item.code}</span>
                  <h4 class="drawer-card-name">{item.title}</h4>
                  <p class="drawer-card-sub">{item.category}</p>
                </div>
              </a>
            {/each}
          </div>
        </div>

        <div class="drawer-section">
          <span class="drawer-section-label mono">FLAGSHIP OFFERINGS</span>
          <div class="drawer-simple-links">
            <a href="/dpdp" class="drawer-simple-link" onclick={closeAll}>
              <span>DPDP Corporate Sessions</span>
              <Icon name="arrow_forward" size={16} />
            </a>
            <a href="/ai-cybersecurity" class="drawer-simple-link" onclick={closeAll}>
              <span>AI Cybersecurity for Colleges</span>
              <Icon name="arrow_forward" size={16} />
            </a>
          </div>
        </div>

        <div class="drawer-section">
          <span class="drawer-section-label mono">NAVIGATION SECTIONS</span>
          <div class="drawer-simple-links">
            <a href="/workshops" class="drawer-simple-link" onclick={closeAll}>
              <span>Workshops & Technical Labs</span>
              <Icon name="arrow_forward" size={16} />
            </a>
            <a href="/intel" class="drawer-simple-link" onclick={closeAll}>
              <span>Research & Threat Intelligence</span>
              <Icon name="arrow_forward" size={16} />
            </a>
            <a href="/community" class="drawer-simple-link" onclick={closeAll}>
              <span>Community & Guild Network</span>
              <Icon name="arrow_forward" size={16} />
            </a>
            <a href="/about" class="drawer-simple-link" onclick={closeAll}>
              <span>The Mission & Philosophy</span>
              <Icon name="arrow_forward" size={16} />
            </a>
            <a href="/verify" class="drawer-simple-link" onclick={closeAll}>
              <span>Cryptographic Verification</span>
              <Icon name="arrow_forward" size={16} />
            </a>
            <a href="/contact" class="drawer-simple-link" onclick={closeAll}>
              <span>Connect & Leadership Intake</span>
              <Icon name="arrow_forward" size={16} />
            </a>
          </div>
        </div>
      </div>

      <div class="mobile-drawer-footer">
        <span class="mono drawer-coords">Bangalore HQ · India</span>
      </div>
    </div>
  </div>
{/if}

<style>
  /* ═════════════════════════════════════════════════════════════
     FLOATING DYNAMIC ISLAND STYLING
     Morphs smoothly from edge-to-edge top header to floating island
     ═════════════════════════════════════════════════════════════ */
  .nav-island-wrapper {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    z-index: 1000;
    padding: 0;
    pointer-events: none; /* Let clicks through wrapper */
    will-change: top, padding;
    transition: top 0.45s cubic-bezier(0.2, 0.9, 0.2, 1),
                padding 0.45s cubic-bezier(0.2, 0.9, 0.2, 1);
    view-transition-name: corporate-nav;
  }

  .nav-island-wrapper.is-scrolled {
    top: 1.15rem;
    padding: 0 1.25rem;
  }

  .nav-island {
    pointer-events: auto; /* Re-enable for island */
    width: 100%;
    max-width: 100%;
    margin: 0 auto;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    padding: 0.75rem 1.5rem;
    border-radius: 0;
    background-color: rgba(255, 255, 255, 0.88);
    backdrop-filter: blur(16px) saturate(180%);
    -webkit-backdrop-filter: blur(16px) saturate(180%);
    border: none;
    border-bottom: 1px solid var(--border-subtle, rgba(0, 0, 0, 0.09));
    box-shadow: none;
    will-change: max-width, border-radius, padding, box-shadow, transform;
    transition: max-width 0.45s cubic-bezier(0.2, 0.9, 0.2, 1),
                border-radius 0.45s cubic-bezier(0.2, 0.9, 0.2, 1),
                padding 0.45s cubic-bezier(0.2, 0.9, 0.2, 1),
                background-color 0.3s ease,
                border 0.3s ease,
                box-shadow 0.45s cubic-bezier(0.2, 0.9, 0.2, 1);
  }

  .nav-island.is-scrolled {
    max-width: 1120px;
    border-radius: var(--curve-pill, 9999px);
    padding: 0.45rem 0.65rem 0.45rem 1.25rem;
    background-color: rgba(255, 255, 255, 0.94);
    backdrop-filter: blur(16px) saturate(180%);
    -webkit-backdrop-filter: blur(16px) saturate(180%);
    border: 1px solid var(--border-subtle, rgba(0, 0, 0, 0.12));
    box-shadow: 
      0 8px 32px -4px rgba(0, 0, 0, 0.09),
      0 2px 6px rgba(0, 0, 0, 0.04);
  }

  /* ═════════════════════════════════════════════════════════════
     REACTIVE DARK THEME (INVERTED NAVBAR ON DARK CARDS)
     ═════════════════════════════════════════════════════════════ */
  .nav-island.is-dark-theme {
    background-color: rgba(9, 9, 11, 0.88);
    border-bottom: 1px solid var(--void-border, rgba(255, 255, 255, 0.14));
  }

  .nav-island.is-scrolled.is-dark-theme {
    background-color: rgba(9, 9, 11, 0.92);
    border: 1px solid var(--void-border, rgba(255, 255, 255, 0.18));
    box-shadow: 
      0 12px 36px -4px rgba(0, 0, 0, 0.65),
      0 2px 8px rgba(0, 0, 0, 0.4),
      0 0 0 1px rgba(255, 255, 255, 0.08);
  }

  .nav-island.is-dark-theme .nav-brand {
    border-right-color: rgba(255, 255, 255, 0.14);
  }

  .nav-island.is-dark-theme .brand-logo-mark {
    filter: invert(1);
  }

  .nav-island.is-dark-theme .nav-link-pill {
    color: rgba(255, 255, 255, 0.78);
  }

  .nav-island.is-dark-theme .nav-link-pill:hover,
  .nav-island.is-dark-theme .nav-link-pill.active {
    color: #FFFFFF;
  }

  .nav-island.is-dark-theme .nav-link-pill::after {
    background-color: #FFFFFF;
  }

  .nav-island.is-dark-theme .chevron-arrow {
    color: rgba(255, 255, 255, 0.5);
  }

  .nav-island.is-dark-theme .sliding-pill {
    background-color: rgba(255, 255, 255, 0.14);
  }

  .nav-island.is-dark-theme .nav-cta-pill {
    background-color: #FFFFFF;
    color: #09090B;
  }

  .nav-island.is-dark-theme .nav-cta-pill:hover {
    background-color: #E2E8F0;
    box-shadow: 0 4px 16px rgba(255, 255, 255, 0.25);
  }

  .nav-island.is-dark-theme .mobile-toggle-btn span {
    background-color: #FFFFFF;
  }

  .nav-island.is-dark-theme .mobile-toggle-btn {
    border-color: rgba(255, 255, 255, 0.18);
    background-color: rgba(255, 255, 255, 0.08);
  }

  @media (max-width: 859px) {
    .nav-island {
      padding: 0.75rem 1.25rem;
    }
    .nav-island-wrapper.is-scrolled {
      top: 0.65rem;
      padding: 0 0.85rem;
    }
    .nav-island.is-scrolled {
      padding: 0.5rem 0.85rem;
    }
  }

  .mono {
    font-family: var(--font-mono, 'DM Mono', monospace);
    letter-spacing: 0.06em;
  }

  /* ── BRAND ────────────────────────────────────────── */
  .nav-brand {
    display: flex;
    align-items: center;
    gap: 0.55rem;
    min-height: 44px;
    text-decoration: none;
    color: #09090b;
    flex-shrink: 0;
  }

  @media (min-width: 1024px) {
    .nav-brand {
      padding-right: 1.1rem;
      border-right: 1px solid rgba(0, 0, 0, 0.08);
    }
  }

  .brand-logo-mark {
    height: 24px;
    width: auto;
    object-fit: contain;
    display: block;
    transition: filter 0.3s ease, transform 0.25s cubic-bezier(0.16, 1, 0.3, 1);
  }

  .nav-brand:hover .brand-logo-mark {
    transform: translateY(-1px);
  }

  .drawer-logo-mark {
    width: 24px;
    height: 20px;
    object-fit: contain;
    display: block;
  }

  .mobile-drawer-panel[data-theme="dark"] .drawer-logo-mark {
    filter: invert(1);
  }

  .brand-name {
    font-family: var(--font-display, 'Outfit', sans-serif);
    font-size: 14.5px;
    font-weight: 700;
    letter-spacing: 0.05em;
    color: #09090b;
  }

  .mobile-drawer-panel[data-theme="dark"] .brand-name {
    color: #ffffff;
  }

  /* ── DESKTOP NAV LINKS TRACK ──────────────────────── */
  .nav-links-track {
    position: relative;
    display: none;
    align-items: center;
    gap: 0.2rem;
  }

  @media (min-width: 1024px) {
    .nav-links-track {
      display: flex;
    }
  }

  /* Sliding Magnetic Highlight Pill */
  .sliding-pill {
    position: absolute;
    top: 4px;
    bottom: 4px;
    left: 0;
    border-radius: 9999px;
    background-color: rgba(0, 0, 0, 0.06);
    pointer-events: none;
    transition: transform 0.22s cubic-bezier(0.16, 1, 0.3, 1), 
                width 0.22s cubic-bezier(0.16, 1, 0.3, 1), 
                opacity 0.18s ease;
  }

  .nav-item-flyout-wrap {
    position: relative;
  }

  .nav-link-pill {
    position: relative;
    z-index: 2;
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
    min-height: 44px;
    padding: 0.45rem 0.85rem;
    border-radius: 9999px;
    color: #334155;
    font-family: var(--font-body, 'Inter', sans-serif);
    font-size: 13.5px;
    font-weight: 500;
    text-decoration: none;
    white-space: nowrap;
    transition: color 0.15s ease;
  }

  .nav-link-pill::after {
    content: "";
    position: absolute;
    left: 0.85rem;
    right: 0.85rem;
    bottom: 7px;
    height: 2px;
    border-radius: 9999px;
    background-color: #09090b;
    transform: scaleX(0);
    transform-origin: center;
    opacity: 0;
    pointer-events: none;
    transition: transform 0.2s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.2s ease;
  }

  .nav-link-pill:hover,
  .nav-link-pill.active {
    color: #09090b;
  }

  .nav-link-pill.active::after {
    transform: scaleX(1);
    opacity: 1;
  }

  .chevron-arrow {
    display: inline-flex;
    align-items: center;
    color: #94a3b8;
    transition: transform 0.2s cubic-bezier(0.16, 1, 0.3, 1);
  }

  .chevron-arrow.rotate {
    transform: rotate(180deg);
  }

  .nav-disclosure-btn {
    background: transparent;
    border: none;
    cursor: pointer;
  }

  /* ── DYNAMIC ECOSYSTEM FLYOUT DRAWER ──────────────── */
  .ecosystem-flyout {
    position: absolute;
    top: calc(100% + 1rem);
    left: 50%;
    transform: translateX(-50%);
    width: min(740px, calc(100vw - 2rem));
    background-color: var(--surface-glass, rgba(255, 255, 255, 0.94));
    backdrop-filter: blur(28px) saturate(200%);
    -webkit-backdrop-filter: blur(28px) saturate(200%);
    border-radius: 20px;
    border: 1px solid var(--border-subtle, rgba(0, 0, 0, 0.09));
    box-shadow: 
      0 20px 45px -8px rgba(0, 0, 0, 0.12),
      0 4px 12px rgba(0, 0, 0, 0.04);
    padding: 1.5rem;
    animation: flyoutFadeIn 0.2s cubic-bezier(0.16, 1, 0.3, 1);
    z-index: 1001;
    color: var(--ink-1);
  }

  .ecosystem-flyout[data-theme="dark"] {
    background-color: rgba(13, 14, 18, 0.96);
    border-color: rgba(255, 255, 255, 0.14);
    box-shadow: 0 24px 56px -12px rgba(0, 0, 0, 0.7);
  }

  .ecosystem-flyout[data-theme="dark"] .flyout-card {
    background-color: rgba(255, 255, 255, 0.04);
    border-color: rgba(255, 255, 255, 0.08);
  }

  .ecosystem-flyout[data-theme="dark"] .flyout-card:hover {
    background-color: rgba(255, 255, 255, 0.08);
    border-color: rgba(255, 255, 255, 0.2);
  }

  .ecosystem-flyout[data-theme="dark"] .flyout-card-title,
  .ecosystem-flyout[data-theme="dark"] .flyout-header-link,
  .ecosystem-flyout[data-theme="dark"] .flyout-verify-link {
    color: #ffffff;
  }

  .ecosystem-flyout[data-theme="dark"] .flyout-card-desc {
    color: #a1a1aa;
  }

  @keyframes flyoutFadeIn {
    from {
      opacity: 0;
      transform: translateX(-50%) translateY(-6px);
    }
    to {
      opacity: 1;
      transform: translateX(-50%) translateY(0);
    }
  }

  .flyout-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-bottom: 1rem;
    margin-bottom: 1rem;
    border-bottom: 1px solid rgba(0, 0, 0, 0.07);
  }

  .flyout-header-tag {
    font-size: 10.5px;
    font-weight: 600;
    color: #64748b;
  }

  .flyout-header-link {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    min-height: 44px;
    font-size: 12.5px;
    font-weight: 600;
    color: #09090b;
    text-decoration: none;
  }

  .flyout-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1rem;
    margin-bottom: 1.25rem;
  }

  .flyout-card {
    display: flex;
    flex-direction: column;
    padding: 1.15rem;
    background-color: #ffffff;
    border: 1px solid rgba(0, 0, 0, 0.06);
    border-radius: 12px;
    text-decoration: none;
    color: inherit;
    transition: transform 0.18s ease, border-color 0.18s ease, box-shadow 0.18s ease;
  }

  .flyout-card:hover {
    transform: translateY(-2px);
    border-color: rgba(0, 0, 0, 0.16);
    box-shadow: 0 8px 16px -4px rgba(0, 0, 0, 0.06);
  }

  .flyout-card-top {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 0.75rem;
  }

  .flyout-icon-box {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 32px;
    height: 32px;
    border-radius: 8px;
    background-color: #f8fafc;
    color: #09090b;
  }

  .flyout-card-code {
    font-size: 9.5px;
    color: #64748b;
  }

  .flyout-card-title {
    font-family: var(--font-display, 'Outfit', sans-serif);
    font-size: 15px;
    font-weight: 700;
    color: #09090b;
    margin-bottom: 0.2rem;
  }

  .flyout-card-cat {
    font-size: 10px;
    color: #94a3b8;
    margin-bottom: 0.5rem;
  }

  .flyout-card-desc {
    font-size: 12.5px;
    line-height: 1.5;
    color: #475569;
  }

  .flyout-offerings {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 0.75rem;
    margin-bottom: 1rem;
  }

  .flyout-offering-link {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.5rem;
    min-height: 44px;
    padding: 0.5rem 0.9rem;
    border-radius: 10px;
    background-color: #f8fafc;
    border: 1px solid rgba(0, 0, 0, 0.06);
    text-decoration: none;
    color: #09090b;
    transition: border-color 0.15s ease, background-color 0.15s ease;
  }

  .flyout-offering-link:hover {
    border-color: rgba(0, 0, 0, 0.16);
    background-color: #f1f5f9;
  }

  .flyout-offering-code {
    font-size: 9.5px;
    color: #64748b;
  }

  .flyout-offering-title {
    font-size: 12.5px;
    font-weight: 600;
    margin-right: auto;
  }

  .ecosystem-flyout[data-theme="dark"] .flyout-offering-link {
    background-color: rgba(255, 255, 255, 0.04);
    border-color: rgba(255, 255, 255, 0.08);
    color: #ffffff;
  }

  .ecosystem-flyout[data-theme="dark"] .flyout-offering-link:hover {
    background-color: rgba(255, 255, 255, 0.08);
    border-color: rgba(255, 255, 255, 0.2);
  }

  .flyout-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-top: 1rem;
    border-top: 1px solid rgba(0, 0, 0, 0.07);
    font-size: 11px;
  }

  .flyout-coord {
    color: #94a3b8;
  }

  .flyout-verify-link {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    min-height: 44px;
    color: #09090b;
    font-weight: 500;
    text-decoration: none;
  }

  /* ── RIGHT CONTROLS ───────────────────────────────── */
  .nav-controls {
    display: flex;
    align-items: center;
    gap: 0.65rem;
  }

  .nav-cta-pill {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    min-height: 44px;
    padding: 0.48rem 1.05rem;
    border-radius: 9999px;
    background-color: #09090b;
    color: #ffffff;
    font-size: 13px;
    font-weight: 600;
    text-decoration: none;
    white-space: nowrap;
    transition: transform 0.15s ease, background-color 0.15s ease;
  }

  .nav-cta-pill:hover {
    background-color: #27272a;
    transform: translateY(-1px);
  }

  /* ── MOBILE HAMBURGER TOGGLE ──────────────────────── */
  .mobile-toggle-btn {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 5px;
    width: 44px;
    height: 44px;
    border-radius: 50%;
    border: 1px solid rgba(0, 0, 0, 0.08);
    background-color: #f8fafc;
    cursor: pointer;
    padding: 0;
  }

  @media (min-width: 1024px) {
    .mobile-toggle-btn {
      display: none;
    }
  }

  .mobile-toggle-btn .bar {
    width: 16px;
    height: 1.5px;
    background-color: #09090b;
    border-radius: 1px;
    transition: transform 0.2s ease, opacity 0.2s ease;
  }

  .mobile-toggle-btn .bar:first-child.open {
    transform: translateY(3.25px) rotate(45deg);
  }

  .mobile-toggle-btn .bar:last-child.open {
    transform: translateY(-3.25px) rotate(-45deg);
  }

  /* ═════════════════════════════════════════════════════════════
     MOBILE DRAWER OVERLAY
     ═════════════════════════════════════════════════════════════ */
  .mobile-drawer-overlay {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: rgba(9, 9, 11, 0.4);
    backdrop-filter: blur(12px);
    z-index: 1100;
    animation: drawerFadeIn 0.2s ease;
  }

  @keyframes drawerFadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
  }

  .mobile-drawer-panel {
    position: absolute;
    top: 1rem;
    left: 1rem;
    right: 1rem;
    max-height: calc(100dvh - 2rem);
    overflow-y: auto;
    overscroll-behavior: contain;
    background-color: var(--ground, #ffffff);
    color: var(--ink-1, #09090b);
    border: 1px solid var(--border-subtle, rgba(0, 0, 0, 0.08));
    border-radius: 24px;
    padding: 1.5rem;
    padding-bottom: max(1.5rem, env(safe-area-inset-bottom));
    box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
    animation: drawerSlideDown 0.25s cubic-bezier(0.16, 1, 0.3, 1);
  }

  .mobile-drawer-panel[data-theme="dark"] .brand-name,
  .mobile-drawer-panel[data-theme="dark"] .drawer-simple-link {
    color: #ffffff;
  }

  .mobile-drawer-panel[data-theme="dark"] .drawer-close-btn {
    background-color: rgba(255, 255, 255, 0.08);
    border-color: rgba(255, 255, 255, 0.16);
    color: #ffffff;
  }

  @keyframes drawerSlideDown {
    from {
      opacity: 0;
      transform: translateY(-12px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  .mobile-drawer-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-bottom: 1.25rem;
    border-bottom: 1px solid var(--border-hairline, rgba(0, 0, 0, 0.08));
    margin-bottom: 1.5rem;
  }

  .drawer-close-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 44px;
    height: 44px;
    border-radius: 50%;
    border: 1px solid rgba(0, 0, 0, 0.08);
    background-color: #f8fafc;
    color: #09090b;
    cursor: pointer;
  }

  .drawer-section {
    margin-bottom: 1.75rem;
  }

  .drawer-section-label {
    display: block;
    font-size: 10.5px;
    font-weight: 600;
    color: #94a3b8;
    margin-bottom: 0.75rem;
  }

  .drawer-links-stack {
    display: flex;
    flex-direction: column;
    gap: 0.65rem;
  }

  .drawer-link-card {
    display: flex;
    align-items: center;
    gap: 1rem;
    padding: 0.95rem;
    border-radius: 12px;
    background-color: #f8fafc;
    text-decoration: none;
    color: inherit;
    border: 1px solid rgba(0, 0, 0, 0.06);
  }

  .drawer-card-icon {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 36px;
    height: 36px;
    border-radius: 8px;
    background-color: #ffffff;
    color: #09090b;
  }

  .drawer-card-code {
    font-size: 9.5px;
    color: #64748b;
  }

  .drawer-card-name {
    font-family: var(--font-display, 'Outfit', sans-serif);
    font-size: 15px;
    font-weight: 700;
    color: #09090b;
  }

  .drawer-card-sub {
    font-size: 11.5px;
    color: #64748b;
  }

  .drawer-simple-links {
    display: flex;
    flex-direction: column;
  }

  .drawer-simple-link {
    display: flex;
    justify-content: space-between;
    align-items: center;
    min-height: 44px;
    padding: 0.75rem 0;
    border-bottom: 1px solid rgba(0, 0, 0, 0.06);
    color: #09090b;
    text-decoration: none;
    font-size: 14.5px;
  }

  .mobile-drawer-panel[data-theme="dark"] .drawer-link-card {
    background-color: #141418;
    border-color: rgba(255, 255, 255, 0.1);
  }

  .mobile-drawer-panel[data-theme="dark"] .drawer-card-icon {
    background-color: #1e1e24;
    color: #ffffff;
  }

  .mobile-drawer-panel[data-theme="dark"] .drawer-card-name,
  .mobile-drawer-panel[data-theme="dark"] .drawer-simple-link {
    color: #f8fafc;
    border-bottom-color: rgba(255, 255, 255, 0.08);
  }

  .mobile-drawer-footer {
    padding-top: 1.25rem;
    border-top: 1px solid rgba(0, 0, 0, 0.08);
    font-size: 10.5px;
    color: #94a3b8;
  }
</style>
