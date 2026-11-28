<script lang="ts">
  import { onMount, onDestroy } from 'svelte';
  import { browser } from '$app/environment';

  let canvas: HTMLCanvasElement;
  let ctx: CanvasRenderingContext2D | null;
  let frameId: number;
  let width = 0;
  let height = 0;

  // Interaction state
  let mouse = { x: -9999, y: -9999, targetX: 0, targetY: 0 };
  let scrollY = 0;
  let isVisible = true;
  let prefersReducedMotion = false;

  // 3D Geometry (Icosahedron)
  const PHI = (1 + Math.sqrt(5)) / 2;
  const RAW_VERTICES = [
    [-1,  PHI, 0], [ 1,  PHI, 0], [-1, -PHI, 0], [ 1, -PHI, 0],
    [0, -1,  PHI], [0,  1,  PHI], [0, -1, -PHI], [0,  1, -PHI],
    [ PHI, 0, -1], [ PHI, 0,  1], [-PHI, 0, -1], [-PHI, 0,  1]
  ];

  // Normalize vertices to radius 1
  const VERTICES = RAW_VERTICES.map(v => {
    const len = Math.sqrt(v[0]*v[0] + v[1]*v[1] + v[2]*v[2]);
    return [v[0]/len, v[1]/len, v[2]/len];
  });

  const EDGES = [
    [0,11], [0,5], [0,1], [0,7], [0,10],
    [1,5], [1,9], [1,8], [1,7],
    [11,5], [11,4], [11,2], [11,10],
    [5,9], [5,4],
    [9,8], [9,3], [9,4],
    [8,7], [8,6], [8,3],
    [7,10], [7,6],
    [10,2], [10,6],
    [4,2], [4,3],
    [2,6], [2,3],
    [6,3]
  ];

  let rotation = { x: 0, y: 0, z: 0 };
  let targetRotation = { x: 0, y: 0 };

  function draw() {
    if (!ctx || !isVisible) {
      frameId = requestAnimationFrame(draw);
      return;
    }

    ctx.clearRect(0, 0, width, height);

    if (!prefersReducedMotion) {
      // Auto rotate
      rotation.y += 0.001;
      rotation.x += 0.0005;

      // Mouse influence (smooth damping)
      mouse.targetX += (mouse.x - mouse.targetX) * 0.05;
      mouse.targetY += (mouse.y - mouse.targetY) * 0.05;
      
      const mouseInfluenceX = (mouse.targetY - height / 2) * 0.00005;
      const mouseInfluenceY = (mouse.targetX - width / 2) * 0.00005;

      rotation.x += mouseInfluenceX;
      rotation.y += mouseInfluenceY;
    }

    const scale = Math.min(width, height) * 0.45;
    const cx = width / 2;
    
    // Offset Y based on scroll to create parallax
    const cy = (height / 2) - (scrollY * 0.2);

    // Render Grid Background (Engineered feel)
    drawGrid();

    // 3D Projection
    const projected: {x: number, y: number, z: number}[] = [];
    
    const cosX = Math.cos(rotation.x);
    const sinX = Math.sin(rotation.x);
    const cosY = Math.cos(rotation.y);
    const sinY = Math.sin(rotation.y);
    const cosZ = Math.cos(rotation.z);
    const sinZ = Math.sin(rotation.z);

    for (let i = 0; i < VERTICES.length; i++) {
      let [x, y, z] = VERTICES[i];

      // Rotate X
      let y1 = y * cosX - z * sinX;
      let z1 = y * sinX + z * cosX;
      
      // Rotate Y
      let x2 = x * cosY + z1 * sinY;
      let z2 = -x * sinY + z1 * cosY;
      
      // Rotate Z
      let x3 = x2 * cosZ - y1 * sinZ;
      let y3 = x2 * sinZ + y1 * cosZ;

      // Perspective projection
      const zOffset = 3;
      const zDepth = 1 / (z2 + zOffset);
      
      projected.push({
        x: cx + (x3 * scale * zDepth),
        y: cy + (y3 * scale * zDepth),
        z: z2 // Keep Z for depth sorting/opacity
      });
    }

    // Draw Edges
    ctx.lineWidth = 1;
    for (let i = 0; i < EDGES.length; i++) {
      const p1 = projected[EDGES[i][0]];
      const p2 = projected[EDGES[i][1]];

      // Depth based opacity - no neon, just solid engineered lines
      const avgZ = (p1.z + p2.z) / 2;
      // Z goes from -1 to 1. Closer (negative Z) is more opaque
      const opacity = Math.max(0.05, Math.min(0.4, (1 - avgZ) * 0.25));

      ctx.strokeStyle = `rgba(255, 255, 255, ${opacity})`;
      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
      ctx.stroke();
    }

    // Draw Vertices (Data Nodes)
    for (let i = 0; i < projected.length; i++) {
      const p = projected[i];
      const opacity = Math.max(0.1, Math.min(0.8, (1 - p.z) * 0.4));
      
      // Matte, sharp solid dots. No glowing radials.
      ctx.fillStyle = `rgba(255, 255, 255, ${opacity})`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
      ctx.fill();

      // Outer targeting ring for front-facing nodes
      if (p.z < 0) {
        ctx.strokeStyle = `rgba(255, 255, 255, ${opacity * 0.3})`;
        ctx.lineWidth = 0.5;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 6, 0, Math.PI * 2);
        ctx.stroke();
      }
    }

    frameId = requestAnimationFrame(draw);
  }

  function drawGrid() {
    if (!ctx) return;
    const GRID_SIZE = 100;
    
    // Very subtle, crisp architectural grid
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.02)';
    ctx.lineWidth = 1;
    
    const offsetX = (width / 2) % GRID_SIZE;
    const offsetY = ((height / 2) - scrollY * 0.05) % GRID_SIZE;

    ctx.beginPath();
    for (let x = offsetX; x < width; x += GRID_SIZE) {
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
    }
    for (let y = offsetY; y < height; y += GRID_SIZE) {
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
    }
    ctx.stroke();
  }

  function handleResize() {
    if (!canvas) return;
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * window.devicePixelRatio;
    canvas.height = height * window.devicePixelRatio;
    ctx?.scale(window.devicePixelRatio, window.devicePixelRatio);
  }

  function handleMouseMove(e: MouseEvent) {
    if (mouse.x === -9999) {
      mouse.targetX = e.clientX;
      mouse.targetY = e.clientY;
    }
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  }

  function handleScroll() {
    scrollY = window.scrollY;
  }

  function handleVisibility() {
    isVisible = document.visibilityState === 'visible';
  }

  onMount(() => {
    prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    ctx = canvas.getContext('2d');
    handleResize();

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    document.addEventListener('visibilitychange', handleVisibility);

    draw();
  });

  onDestroy(() => {
    if (browser) {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('visibilitychange', handleVisibility);
      cancelAnimationFrame(frameId);
    }
  });
</script>

<canvas
  bind:this={canvas}
  class="construct-canvas"
  style="width: {width}px; height: {height}px;"
  aria-hidden="true"
></canvas>

<style>
  .construct-canvas {
    position: fixed;
    top: 0;
    left: 0;
    z-index: -2;
    background: #000000;
    pointer-events: none;
  }
</style>
