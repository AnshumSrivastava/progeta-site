<script lang="ts">
  import { browser } from '$app/environment';

  interface Props {
    cellSize?: number;
    showCrosshairs?: boolean;
    idleWaveInterval?: number;
    class?: string;
  }

  let {
    cellSize = 48,
    showCrosshairs = true,
    idleWaveInterval = 4000,
    class: className = ''
  }: Props = $props();

  let canvasEl: HTMLCanvasElement | null = $state(null);
  let containerEl: HTMLElement | null = $state(null);

  interface Cell {
    col: number;
    row: number;
    centerX: number;
    centerY: number;
    size: number;
    rotX: number;
    rotY: number;
    targetRotX: number;
    targetRotY: number;
    intensity: number;
    targetIntensity: number;
    revealed: boolean;
  }

  $effect(() => {
    if (!browser || !canvasEl || !containerEl) return;

    const ctx = canvasEl.getContext('2d');
    if (!ctx) return;

    let width = containerEl.clientWidth || 800;
    let height = containerEl.clientHeight || 600;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    let cells: Cell[] = [];
    let mouse = { x: -1000, y: -1000, active: false };
    let rafId: number | null = null;
    let isVisible = true;
    let lastWaveTime = performance.now();

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function resize() {
      if (!canvasEl || !containerEl) return;
      width = containerEl.clientWidth || 800;
      height = containerEl.clientHeight || 600;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvasEl.width = width * dpr;
      canvasEl.height = height * dpr;
      canvasEl.style.width = `${width}px`;
      canvasEl.style.height = `${height}px`;

      initCells();
      if (prefersReducedMotion) {
        renderStatic();
      }
    }

    function initCells() {
      cells = [];
      const cols = Math.ceil(width / cellSize) + 1;
      const rows = Math.ceil(height / cellSize) + 1;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          cells.push({
            col: c,
            row: r,
            centerX: c * cellSize + cellSize / 2,
            centerY: r * cellSize + cellSize / 2,
            size: cellSize,
            rotX: 0,
            rotY: 0,
            targetRotX: 0,
            targetRotY: 0,
            intensity: 0.05,
            targetIntensity: 0.05,
            revealed: false
          });
        }
      }
    }

    function triggerRippleWave(time: number) {
      const originX = (Math.sin(time * 0.0005) * 0.5 + 0.5) * width;
      const originY = (Math.cos(time * 0.0003) * 0.5 + 0.5) * height;

      for (let i = 0; i < cells.length; i++) {
        const cell = cells[i];
        const dist = Math.hypot(cell.centerX - originX, cell.centerY - originY);
        if (dist < 260) {
          const factor = 1 - dist / 260;
          cell.targetIntensity = Math.max(cell.targetIntensity, 0.05 + factor * 0.45);
          cell.targetRotX = (Math.random() - 0.5) * 0.4 * factor;
          cell.targetRotY = (Math.random() - 0.5) * 0.4 * factor;
        }
      }
    }

    function handleMouseMove(e: MouseEvent) {
      if (!containerEl) return;
      const rect = containerEl.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.active = true;
    }

    function handleMouseLeave() {
      mouse.active = false;
      mouse.x = -1000;
      mouse.y = -1000;
    }

    function handleClick(e: MouseEvent) {
      if (!containerEl) return;
      const rect = containerEl.getBoundingClientRect();
      const clickX = e.clientX - rect.left;
      const clickY = e.clientY - rect.top;

      // Full 180 flip wave on click
      for (let i = 0; i < cells.length; i++) {
        const cell = cells[i];
        const dist = Math.hypot(cell.centerX - clickX, cell.centerY - clickY);
        if (dist < 320) {
          const factor = 1 - dist / 320;
          cell.targetRotY += Math.PI * (factor > 0.5 ? 1 : 0.5);
          cell.targetIntensity = 0.9;
          cell.revealed = !cell.revealed;
        }
      }
    }

    function renderStatic() {
      if (!ctx) return;
      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, width, height);
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.06)';
      ctx.lineWidth = 1;

      for (let i = 0; i < cells.length; i++) {
        const c = cells[i];
        const half = c.size / 2 - 2;
        ctx.strokeRect(c.centerX - half, c.centerY - half, c.size - 4, c.size - 4);
      }
      ctx.restore();
    }

    function loop(now: number) {
      if (!ctx || !isVisible) {
        rafId = requestAnimationFrame(loop);
        return;
      }

      // Check idle wave
      if (now - lastWaveTime > idleWaveInterval && !mouse.active) {
        triggerRippleWave(now);
        lastWaveTime = now;
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, width, height);

      const hoverRadius = 140;

      for (let i = 0; i < cells.length; i++) {
        const cell = cells[i];

        // Interaction calculation
        if (mouse.active) {
          const dx = cell.centerX - mouse.x;
          const dy = cell.centerY - mouse.y;
          const dist = Math.hypot(dx, dy);

          if (dist < hoverRadius) {
            const factor = 1 - dist / hoverRadius;
            cell.targetIntensity = 0.15 + factor * 0.75;
            cell.targetRotX = (dy / hoverRadius) * 0.6;
            cell.targetRotY = (-dx / hoverRadius) * 0.6;
          } else {
            cell.targetIntensity = 0.05;
            cell.targetRotX *= 0.88;
            cell.targetRotY *= 0.88;
          }
        } else {
          cell.targetIntensity = Math.max(0.04, cell.targetIntensity * 0.96);
          cell.targetRotX *= 0.92;
          cell.targetRotY *= 0.92;
        }

        // Smooth easing towards targets
        cell.intensity += (cell.targetIntensity - cell.intensity) * 0.12;
        cell.rotX += (cell.targetRotX - cell.rotX) * 0.1;
        cell.rotY += (cell.targetRotY - cell.rotY) * 0.1;

        // Compute 3D quad projection
        const half = (cell.size - 4) / 2;
        const cosY = Math.cos(cell.rotY);
        const sinY = Math.sin(cell.rotY);
        const cosX = Math.cos(cell.rotX);
        const sinX = Math.sin(cell.rotX);

        // 4 corners relative to center
        const p1 = project(-half, -half, cosX, sinX, cosY, sinY, cell.centerX, cell.centerY);
        const p2 = project(half, -half, cosX, sinX, cosY, sinY, cell.centerX, cell.centerY);
        const p3 = project(half, half, cosX, sinX, cosY, sinY, cell.centerX, cell.centerY);
        const p4 = project(-half, half, cosX, sinX, cosY, sinY, cell.centerX, cell.centerY);

        // Draw rotated square
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.lineTo(p3.x, p3.y);
        ctx.lineTo(p4.x, p4.y);
        ctx.closePath();

        // Stroke styling
        const alpha = Math.min(1, Math.max(0.03, cell.intensity));
        ctx.strokeStyle = `rgba(255, 255, 255, ${alpha})`;
        ctx.lineWidth = cell.intensity > 0.3 ? 1.5 : 1;
        ctx.stroke();

        // Fill on active highlight
        if (cell.intensity > 0.18) {
          ctx.fillStyle = `rgba(255, 255, 255, ${(cell.intensity - 0.18) * 0.15})`;
          ctx.fill();
        }

        // Optional technical crosshair at center
        if (showCrosshairs && cell.intensity > 0.1) {
          const crossSize = 3;
          ctx.strokeStyle = `rgba(255, 255, 255, ${alpha * 0.7})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(cell.centerX - crossSize, cell.centerY);
          ctx.lineTo(cell.centerX + crossSize, cell.centerY);
          ctx.moveTo(cell.centerX, cell.centerY - crossSize);
          ctx.lineTo(cell.centerX, cell.centerY + crossSize);
          ctx.stroke();
        }
      }

      ctx.restore();
      rafId = requestAnimationFrame(loop);
    }

    function project(
      localX: number,
      localY: number,
      cosX: number,
      sinX: number,
      cosY: number,
      sinY: number,
      centerX: number,
      centerY: number
    ) {
      // 3D rotation
      const xRotated = localX * cosY;
      const zAfterY = -localX * sinY;
      const yRotated = localY * cosX - zAfterY * sinX;

      return {
        x: centerX + xRotated,
        y: centerY + yRotated
      };
    }

    // Set up observers
    const resizeObserver = new ResizeObserver(() => resize());
    resizeObserver.observe(containerEl);

    const intersectionObserver = new IntersectionObserver((entries) => {
      isVisible = entries[0]?.isIntersecting ?? true;
    });
    intersectionObserver.observe(containerEl);

    containerEl.addEventListener('mousemove', handleMouseMove);
    containerEl.addEventListener('mouseleave', handleMouseLeave);
    containerEl.addEventListener('click', handleClick);

    resize();
    if (!prefersReducedMotion) {
      rafId = requestAnimationFrame(loop);
    }

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      if (containerEl) {
        containerEl.removeEventListener('mousemove', handleMouseMove);
        containerEl.removeEventListener('mouseleave', handleMouseLeave);
        containerEl.removeEventListener('click', handleClick);
      }
    };
  });
</script>

<div
  bind:this={containerEl}
  class="square-grid-container {className}"
  role="presentation"
  aria-hidden="true"
>
  <canvas bind:this={canvasEl} class="square-grid-canvas"></canvas>
</div>

<style>
  .square-grid-container {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    overflow: hidden;
    pointer-events: auto;
    z-index: 0;
  }

  .square-grid-canvas {
    display: block;
    width: 100%;
    height: 100%;
  }
</style>
