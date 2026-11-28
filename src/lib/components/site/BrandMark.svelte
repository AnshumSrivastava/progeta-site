<script lang="ts">
  type Size = "sm" | "md" | "lg" | "xl";
  let { size = "md", href = "/" }: { size?: Size; href?: string } = $props();

  const sizes: Record<Size, { main: string; sub: string; logo: string }> = {
    sm: { main: "16px", sub: "7px", logo: "18px" },
    md: { main: "22px", sub: "8px", logo: "24px" },
    lg: { main: "34px", sub: "12px", logo: "38px" },
    xl: { main: "52px", sub: "18px", logo: "58px" },
  };
</script>

<a {href} class="brandmark" data-size={size}>
  <img
    src="/logo_icon.svg"
    alt="Progeta"
    class="brandmark__logo"
    style="height: {sizes[size].logo};"
  />
  <div class="brandmark__text">
    <span class="brandmark__main" style="font-size: {sizes[size].main}"
      >PROGETA</span
    >
    <span class="brandmark__sub" style="font-size: {sizes[size].sub}"
      >Technologies</span
    >
  </div>
</a>

<style>
  .brandmark {
    display: inline-flex;
    flex-direction: row;
    align-items: center;
    gap: 10px;
    text-decoration: none;
    height: fit-content;
  }

  .brandmark__logo {
    display: block;
    width: auto;
    object-fit: contain;
    opacity: 0.9;
    transition: opacity 0.2s;
  }

  .brandmark:hover .brandmark__logo {
    opacity: 1;
  }

  .brandmark__text {
    display: inline-flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 2px;
    line-height: 1;
  }

  .brandmark__main {
    font-family: 'Inter', system-ui, sans-serif;
    font-weight: 600;
    letter-spacing: 0.10em;
    color: var(--ink-1);
    line-height: 1;
    transition: color 0.2s;
  }

  .brandmark__sub {
    font-family: var(--font-mono);
    font-weight: 300;
    letter-spacing: 0.18em;
    color: var(--ink-5);
    line-height: 1;
    text-transform: uppercase;
    transition: color 0.2s;
  }

  .brandmark:hover .brandmark__main {
    color: var(--ink-1);
  }

  .brandmark:hover .brandmark__sub {
    color: var(--ink-4);
  }
</style>
