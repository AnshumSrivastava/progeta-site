<script lang="ts">
  interface Props {
    name: string;
    size?: number;
    fill?: boolean | number;
    weight?: number;
    grade?: number;
    opsz?: number;
    class?: string;
    ariaLabel?: string;
  }

  let {
    name,
    size = 20,
    fill = false,
    weight = 400,
    grade = 0,
    opsz,
    class: className = "",
    ariaLabel
  }: Props = $props();

  const paths: Record<string, string> = {
    arrow_forward: "M5 12h14m-6-6 6 6-6 6",
    arrow_back: "M19 12H5m6 6-6-6 6-6",
    arrow_downward: "M12 5v14m6-6-6 6-6-6",
    arrow_outward: "M7 17 17 7M8 7h9v9",
    expand_more: "m6 9 6 6 6-6",
    keyboard_arrow_down: "m6 9 6 6 6-6",
    keyboard_arrow_up: "m18 15-6-6-6 6",
    chevron_right: "m9 18 6-6-6-6",
    check: "M5 12.5 9.5 17 19 7.5",
    check_circle: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Zm-3-9.5 2 2 4.5-4.5",
    mail: "M4 6h16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Zm0 2 8 5 8-5",
    close: "M18 6 6 18M6 6l12 12",
    add: "M12 5v14M5 12h14",
    search: "M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm10 2-4.35-4.35",
    location_on: "M12 21s7-5.3 7-11a7 7 0 1 0-14 0c0 5.7 7 11 7 11Zm0-8a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z",
    corporate_fare: "M3 21h18M5 21V5h8v16M13 11h6v10M8 8h2M8 12h2M8 16h2M16 14h1M16 17h1",
    verified: "M12 2 14.9 4.2l3.6-.3 1.1 3.4 3 2-1.1 3.4 1.1 3.4-3 2-1.1 3.4-3.6-.3L12 22l-2.9-2.2-3.6.3-1.1-3.4-3-2 1.1-3.4-1.1-3.4 3-2 1.1-3.4 3.6.3L12 2Zm-3 10.5 2 2 4.5-4.5",
    verified_user: "M12 2 4 5v6.1c0 5 3.4 9.7 8 10.9 4.6-1.2 8-5.9 8-10.9V5l-8-3Zm-2.5 10.5 2 2 4-4",
    school: "m12 3 10 5-10 5L2 8l10-5Zm-6 7.5v5c0 2 2.7 3.5 6 3.5s6-1.5 6-3.5v-5",
    terminal: "m4 17 6-6-6-6m8 14h8",
    schedule: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Zm0-14v5l3 2",
    psychology: "M12 3a6 6 0 0 0-6 6c0 2.2 1.2 4.1 3 5.2V18h6v-3.8c1.8-1.1 3-3 3-5.2a6 6 0 0 0-6-6Zm-2 18h4",
    progress_activity: "M12 3a9 9 0 1 0 9 9",
    more_horiz: "M5 12h.01M12 12h.01M19 12h.01",
    logout: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4m7 14 5-5-5-5m5 5H9",
    layers: "m12 2 9 4.5-9 4.5L3 6.5 12 2Zm-9 9 9 4.5 9-4.5M3 15.5 12 20l9-4.5",
    keyboard_command_key: "M18 3a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3H6a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3V6a3 3 0 0 0-3-3 3 3 0 0 0-3 3 3 3 0 0 0 3 3h12a3 3 0 0 0 3-3 3 3 0 0 0-3-3Z",
    hard_drive: "M3 6h18v12H3V6Zm0 6h18M7 15h.01M11 15h.01",
    grid_view: "M3 3h7v7H3V3Zm11 0h7v7h-7V3ZM3 14h7v7H3v-7Zm11 0h7v7h-7v-7Z",
    gavel: "m14 13-7.5 7.5a1.5 1.5 0 0 1-2.1-2.1L11.9 11M16 16l6-6M8 8l6-6M9 7l8 8",
    explore: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Zm3.5-13.5-2 5-5 2 2-5 5-2Z",
    error_outline: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Zm0-14v5m0 3.5h.01",
    error: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Zm0-14v5m0 3.5h.01",
    cloud_off: "M2 2l20 20M17.5 18H7a4 4 0 0 1-.5-8A6 6 0 0 1 18 9.2",
    calendar_today: "M4 5h16a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm0 4h16M8 3v4M16 3v4",
    tune: "M4 7h16M4 17h16M9 4v6M15 14v6",
  };

  let svgPath = $derived(paths[name]);
  let fillVal = $derived(typeof fill === "number" ? fill : fill ? 1 : 0);
  let opszVal = $derived(opsz ?? Math.min(24, Math.max(20, size)));
  let variationSettings = $derived(
    `'FILL' ${fillVal}, 'wght' ${weight}, 'GRAD' ${grade}, 'opsz' ${opszVal}`
  );
</script>

{#if svgPath}
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.85"
    stroke-linecap="round"
    stroke-linejoin="round"
    class="pg-icon {className}"
    style="flex-shrink: 0; display: inline-block; vertical-align: middle;"
    role={ariaLabel ? "img" : "presentation"}
    aria-label={ariaLabel}
    aria-hidden={!ariaLabel}
  >
    <path d={svgPath} />
  </svg>
{:else}
  <span
    class="material-symbols-rounded {className}"
    style="font-size: {size}px; width: {size}px; height: {size}px; font-variation-settings: {variationSettings};"
    role={ariaLabel ? "img" : "presentation"}
    aria-label={ariaLabel}
    aria-hidden={!ariaLabel}
  >
    {name}
  </span>
{/if}
