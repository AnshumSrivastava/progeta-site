<script lang="ts">
  interface Props {
    theme?: 'dark' | 'light';
    size?: number;
    interactive?: boolean;
  }

  let { theme = 'dark', size, interactive = true }: Props = $props();

  let containerEl: HTMLDivElement | undefined = $state();
  let canvasEl: HTMLCanvasElement | undefined = $state();
  let isDragging = $state(false);
  let prefersReduced = $state(false);

  // --- Pure 3D Geometry Construction (Module-level, zero runtime alloc) ---
  type Vec3 = [number, number, number];
  type Face = [number, number, number];
  type Edge = [number, number];

  function normalize(v: Vec3): Vec3 {
    const len = Math.hypot(v[0], v[1], v[2]) || 1;
    return [v[0] / len, v[1] / len, v[2] / len];
  }

  function buildGeodesic(): { vertices: Vec3[]; edges: Edge[]; faces: Face[] } {
    const PHI = (1 + Math.sqrt(5)) / 2;
    const baseVerts: Vec3[] = [
      [-1, PHI, 0], [1, PHI, 0], [-1, -PHI, 0], [1, -PHI, 0],
      [0, -1, PHI], [0, 1, PHI], [0, -1, -PHI], [0, 1, -PHI],
      [PHI, 0, -1], [PHI, 0, 1], [-PHI, 0, -1], [-PHI, 0, 1]
    ].map((v) => normalize(v as Vec3));

    const baseFaces: Face[] = [
      [0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11],
      [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8],
      [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9],
      [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1]
    ];

    const vertices: Vec3[] = [...baseVerts];
    const midpointCache = new Map<string, number>();

    function getMidpoint(a: number, b: number): number {
      const key = a < b ? `${a}:${b}` : `${b}:${a}`;
      const cached = midpointCache.get(key);
      if (cached !== undefined) return cached;

      const va = vertices[a];
      const vb = vertices[b];
      const mid = normalize([
        (va[0] + vb[0]) * 0.5,
        (va[1] + vb[1]) * 0.5,
        (va[2] + vb[2]) * 0.5
      ]);
      const idx = vertices.push(mid) - 1;
      midpointCache.set(key, idx);
      return idx;
    }

    const faces: Face[] = [];
    for (const [a, b, c] of baseFaces) {
      const ab = getMidpoint(a, b);
      const bc = getMidpoint(b, c);
      const ca = getMidpoint(c, a);
      faces.push([a, ab, ca], [b, bc, ab], [c, ca, bc], [ab, bc, ca]);
    }

    const edgeSet = new Set<string>();
    const edges: Edge[] = [];
    for (const [a, b, c] of faces) {
      const pairs: Edge[] = [[a, b], [b, c], [c, a]];
      for (const [u, v] of pairs) {
        const key = u < v ? `${u}:${v}` : `${v}:${u}`;
        if (!edgeSet.has(key)) {
          edgeSet.add(key);
          edges.push([u, v]);
        }
      }
    }

    return { vertices, edges, faces };
  }

  const GEODESIC = buildGeodesic();

  const OCTA_VERTICES: Vec3[] = [
    [0, 0.44, 0],
    [0, -0.44, 0],
    [0.44, 0, 0],
    [-0.44, 0, 0],
    [0, 0, 0.44],
    [0, 0, -0.44]
  ];

  const OCTA_EDGES: Edge[] = [
    [0, 2], [0, 3], [0, 4], [0, 5],
    [1, 2], [1, 3], [1, 4], [1, 5],
    [2, 4], [4, 3], [3, 5], [5, 2]
  ];

  const OCTA_FACES: Face[] = [
    [0, 4, 2], [0, 2, 5], [0, 5, 3], [0, 3, 4],
    [1, 2, 4], [1, 5, 2], [1, 3, 5], [1, 4, 3]
  ];

  const RING_SEGMENTS = 64;
  function buildRingPoints(radius: number): Vec3[] {
    const pts: Vec3[] = [];
    for (let i = 0; i < RING_SEGMENTS; i++) {
      const angle = (i / RING_SEGMENTS) * Math.PI * 2;
      pts.push([Math.cos(angle) * radius, 0, Math.sin(angle) * radius]);
    }
    return pts;
  }

  const RING_1 = buildRingPoints(1.26);
  const RING_2 = buildRingPoints(1.42);
  const LIGHT_DIR = normalize([0.45, -0.55, 0.7]);

  function rotatePoint(v: Vec3, rx: number, ry: number, rz = 0): Vec3 {
    let [x, y, z] = v;

    if (rz !== 0) {
      const cz = Math.cos(rz);
      const sz = Math.sin(rz);
      const nx = x * cz - y * sz;
      const ny = x * sz + y * cz;
      x = nx;
      y = ny;
    }

    const cx = Math.cos(rx);
    const sx = Math.sin(rx);
    const y1 = y * cx - z * sx;
    const z1 = y * sx + z * cx;
    y = y1;
    z = z1;

    const cy = Math.cos(ry);
    const sy = Math.sin(ry);
    const x2 = x * cy + z * sy;
    const z2 = -x * sy + z * cy;

    return [x2, y, z2];
  }

  type RenderItem =
    | {
        kind: 'face';
        z: number;
        pts: [number, number][];
        shade: number;
        isCore: boolean;
      }
    | {
        kind: 'edge';
        z: number;
        x1: number;
        y1: number;
        x2: number;
        y2: number;
        layer: 'geodesic' | 'core' | 'ring';
      }
    | {
        kind: 'node';
        z: number;
        x: number;
        y: number;
        radius: number;
        layer: 'geodesic' | 'core' | 'ring';
      };

  $effect(() => {
    const canvas = canvasEl;
    const container = containerEl;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let frameId = 0;
    let isVisible = true;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const finePointerQuery = window.matchMedia('(pointer: fine)');
    prefersReduced = motionQuery.matches;

    // Rotation & pointer inertia state
    let rotX = 0.34;
    let rotY = -0.52;
    let coreSpin = 0;
    let ring1Spin = 0;
    let ring2Spin = 0;

    let velX = 0;
    let velY = 0;
    let hoverTargetX = 0;
    let hoverTargetY = 0;
    let hoverX = 0;
    let hoverY = 0;

    let activePointerId: number | null = null;
    let lastPointerX = 0;
    let lastPointerY = 0;

    function project(v: Vec3, cx: number, cy: number, scale: number): [number, number, number] {
      const fov = 3.4;
      const p = fov / (fov - v[2]);
      return [cx + v[0] * scale * p, cy + v[1] * scale * p, v[2]];
    }

    function drawFrame() {
      if (!ctx || width === 0 || height === 0) return;

      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.5;
      const cy = height * 0.5;
      const scale = Math.min(width, height) * 0.28;
      const isDark = theme === 'dark';

      const effRotX = rotX + hoverX;
      const effRotY = rotY + hoverY;

      const items: RenderItem[] = [];

      // 1. Transform & queue Geodesic Shell
      const geoWorld = GEODESIC.vertices.map((v) => rotatePoint(v, effRotX, effRotY));
      const geoProj = geoWorld.map((v) => project(v, cx, cy, scale));

      for (const [a, b, c] of GEODESIC.faces) {
        const va = geoWorld[a];
        const vb = geoWorld[b];
        const vc = geoWorld[c];

        // Face normal for back-face culling + directional shading
        const ux = vb[0] - va[0];
        const uy = vb[1] - va[1];
        const uz = vb[2] - va[2];
        const vx = vc[0] - va[0];
        const vy = vc[1] - va[1];
        const vz = vc[2] - va[2];

        const nx = uy * vz - uz * vy;
        const ny = uz * vx - ux * vz;
        const nz = ux * vy - uy * vx;
        const nLen = Math.hypot(nx, ny, nz) || 1;

        if (nz > 0) {
          const shade = Math.max(
            0,
            (nx * LIGHT_DIR[0] + ny * LIGHT_DIR[1] + nz * LIGHT_DIR[2]) / nLen
          );
          const avgZ = (va[2] + vb[2] + vc[2]) / 3;
          items.push({
            kind: 'face',
            z: avgZ - 0.02,
            pts: [
              [geoProj[a][0], geoProj[a][1]],
              [geoProj[b][0], geoProj[b][1]],
              [geoProj[c][0], geoProj[c][1]]
            ],
            shade,
            isCore: false
          });
        }
      }

      for (const [a, b] of GEODESIC.edges) {
        const pa = geoProj[a];
        const pb = geoProj[b];
        items.push({
          kind: 'edge',
          z: (pa[2] + pb[2]) * 0.5,
          x1: pa[0],
          y1: pa[1],
          x2: pb[0],
          y2: pb[1],
          layer: 'geodesic'
        });
      }

      for (let i = 0; i < geoProj.length; i++) {
        const p = geoProj[i];
        // Emphasize primary icosahedron vertices (first 12)
        const isPrimary = i < 12;
        items.push({
          kind: 'node',
          z: p[2] + 0.01,
          x: p[0],
          y: p[1],
          radius: isPrimary ? 2.2 : 1.25,
          layer: 'geodesic'
        });
      }

      // 2. Transform & queue Inner Octahedron Core
      const coreWorld = OCTA_VERTICES.map((v) =>
        rotatePoint(v, effRotX * 1.2 - coreSpin * 0.7, effRotY * 1.2 + coreSpin, coreSpin * 0.35)
      );
      const coreProj = coreWorld.map((v) => project(v, cx, cy, scale));

      for (const [a, b, c] of OCTA_FACES) {
        const va = coreWorld[a];
        const vb = coreWorld[b];
        const vc = coreWorld[c];
        const ux = vb[0] - va[0];
        const uy = vb[1] - va[1];
        const uz = vb[2] - va[2];
        const vx = vc[0] - va[0];
        const vy = vc[1] - va[1];
        const vz = vc[2] - va[2];
        const nx = uy * vz - uz * vy;
        const ny = uz * vx - ux * vz;
        const nz = ux * vy - uy * vx;
        const nLen = Math.hypot(nx, ny, nz) || 1;
        const shade = Math.max(
          0,
          Math.abs(nx * LIGHT_DIR[0] + ny * LIGHT_DIR[1] + nz * LIGHT_DIR[2]) / nLen
        );
        items.push({
          kind: 'face',
          z: (va[2] + vb[2] + vc[2]) / 3 - 0.01,
          pts: [
            [coreProj[a][0], coreProj[a][1]],
            [coreProj[b][0], coreProj[b][1]],
            [coreProj[c][0], coreProj[c][1]]
          ],
          shade,
          isCore: true
        });
      }

      for (const [a, b] of OCTA_EDGES) {
        const pa = coreProj[a];
        const pb = coreProj[b];
        items.push({
          kind: 'edge',
          z: (pa[2] + pb[2]) * 0.5,
          x1: pa[0],
          y1: pa[1],
          x2: pb[0],
          y2: pb[1],
          layer: 'core'
        });
      }

      for (const p of coreProj) {
        items.push({
          kind: 'node',
          z: p[2] + 0.015,
          x: p[0],
          y: p[1],
          radius: 2.3,
          layer: 'core'
        });
      }

      // 3. Transform & queue Two Tilted 3D Orbital Rings
      const queueRing = (
        pts: Vec3[],
        tiltX: number,
        tiltZ: number,
        spin: number
      ) => {
        const proj = pts.map((v) => {
          const spun = rotatePoint(v, 0, spin, 0);
          const tilted = rotatePoint(spun, tiltX, 0, tiltZ);
          const world = rotatePoint(tilted, effRotX * 0.65, effRotY * 0.65);
          return project(world, cx, cy, scale);
        });

        for (let i = 0; i < proj.length; i++) {
          const next = (i + 1) % proj.length;
          const pa = proj[i];
          const pb = proj[next];
          items.push({
            kind: 'edge',
            z: (pa[2] + pb[2]) * 0.5,
            x1: pa[0],
            y1: pa[1],
            x2: pb[0],
            y2: pb[1],
            layer: 'ring'
          });

          // Cardinal orbital nodes
          if (i % 16 === 0) {
            items.push({
              kind: 'node',
              z: pa[2] + 0.01,
              x: pa[0],
              y: pa[1],
              radius: 2.4,
              layer: 'ring'
            });
          }
        }
      };

      queueRing(RING_1, 0.46, 0.32, ring1Spin);
      queueRing(RING_2, -0.58, -0.38, ring2Spin);

      // 4. Depth-sort back-to-front (painter's algorithm)
      items.sort((a, b) => a.z - b.z);

      const inkRgb = isDark ? '244, 244, 245' : '9, 9, 11';
      const accentRgb = isDark ? '255, 255, 255' : '24, 24, 27';

      for (const item of items) {
        const depth = Math.max(0, Math.min(1, (item.z + 1.45) / 2.9));

        if (item.kind === 'face') {
          const alpha = item.isCore
            ? 0.04 + item.shade * (isDark ? 0.14 : 0.1)
            : 0.012 + item.shade * (isDark ? 0.065 : 0.05);
          ctx.fillStyle = `rgba(${inkRgb}, ${alpha.toFixed(4)})`;
          ctx.beginPath();
          ctx.moveTo(item.pts[0][0], item.pts[0][1]);
          ctx.lineTo(item.pts[1][0], item.pts[1][1]);
          ctx.lineTo(item.pts[2][0], item.pts[2][1]);
          ctx.closePath();
          ctx.fill();
        } else if (item.kind === 'edge') {
          let alpha: number;
          let lineWidth: number;
          if (item.layer === 'core') {
            alpha = 0.22 + depth * 0.65;
            lineWidth = 1.15;
          } else if (item.layer === 'ring') {
            alpha = 0.08 + depth * 0.34;
            lineWidth = 0.8 + depth * 0.45;
          } else {
            alpha = 0.06 + depth * 0.42;
            lineWidth = 0.65 + depth * 0.55;
          }

          ctx.strokeStyle = `rgba(${inkRgb}, ${alpha.toFixed(3)})`;
          ctx.lineWidth = lineWidth;
          ctx.beginPath();
          ctx.moveTo(item.x1, item.y1);
          ctx.lineTo(item.x2, item.y2);
          ctx.stroke();
        } else {
          const alpha =
            item.layer === 'core'
              ? 0.35 + depth * 0.65
              : item.layer === 'ring'
                ? 0.25 + depth * 0.65
                : 0.14 + depth * 0.72;
          ctx.fillStyle = `rgba(${accentRgb}, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(item.x, item.y, item.radius * (0.75 + depth * 0.35), 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    function tick() {
      frameId = 0;
      if (!isVisible || prefersReduced) return;

      // Ambient rotation + inertia damping
      if (!isDragging) {
        rotY += 0.0028 + velY;
        rotX += 0.0009 + velX;
        velX *= 0.93;
        velY *= 0.93;
        if (Math.abs(velX) < 0.00005) velX = 0;
        if (Math.abs(velY) < 0.00005) velY = 0;
      }

      coreSpin += 0.0045;
      ring1Spin += 0.0032;
      ring2Spin -= 0.0026;

      hoverX += (hoverTargetX - hoverX) * 0.08;
      hoverY += (hoverTargetY - hoverY) * 0.08;

      drawFrame();
      frameId = requestAnimationFrame(tick);
    }

    function startLoop() {
      if (prefersReduced) {
        drawFrame();
        return;
      }
      if (!frameId && isVisible) {
        frameId = requestAnimationFrame(tick);
      }
    }

    function stopLoop() {
      if (frameId) {
        cancelAnimationFrame(frameId);
        frameId = 0;
      }
    }

    function resize() {
      if (!container || !canvas || !ctx) return;
      const rect = container.getBoundingClientRect();
      width = Math.max(0, Math.floor(rect.width));
      height = Math.max(0, Math.floor(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      drawFrame();
    }

    const resizeObserver = new ResizeObserver(() => {
      resize();
    });
    resizeObserver.observe(container);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        isVisible = entry.isIntersecting;
        if (isVisible) {
          startLoop();
        } else {
          stopLoop();
        }
      },
      { threshold: 0.05 }
    );
    intersectionObserver.observe(container);

    function handleMotionChange(e: MediaQueryListEvent) {
      prefersReduced = e.matches;
      if (prefersReduced) {
        stopLoop();
        drawFrame();
      } else {
        startLoop();
      }
    }
    motionQuery.addEventListener('change', handleMotionChange);

    // Interactive pointer drag & hover tilt on fine-pointer devices
    function onPointerDown(e: PointerEvent) {
      if (!interactive || prefersReduced) return;
      if (e.pointerType !== 'mouse' && !finePointerQuery.matches) return;
      activePointerId = e.pointerId;
      isDragging = true;
      lastPointerX = e.clientX;
      lastPointerY = e.clientY;
      velX = 0;
      velY = 0;
      canvas?.setPointerCapture(e.pointerId);
    }

    function onPointerMove(e: PointerEvent) {
      if (!interactive || prefersReduced) return;
      if (e.pointerType !== 'mouse' && !finePointerQuery.matches) return;

      if (isDragging && activePointerId === e.pointerId) {
        const dx = e.clientX - lastPointerX;
        const dy = e.clientY - lastPointerY;
        lastPointerX = e.clientX;
        lastPointerY = e.clientY;

        velY = dx * 0.0055;
        velX = dy * 0.0055;
        rotY += velY;
        rotX += velX;
      } else if (container) {
        const rect = container.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) {
          const nx = (e.clientX - rect.left) / rect.width - 0.5;
          const ny = (e.clientY - rect.top) / rect.height - 0.5;
          hoverTargetY = nx * 0.28;
          hoverTargetX = ny * 0.22;
        }
      }
    }

    function endDrag(e: PointerEvent) {
      if (activePointerId === e.pointerId) {
        if (canvas?.hasPointerCapture(e.pointerId)) {
          canvas.releasePointerCapture(e.pointerId);
        }
        activePointerId = null;
        isDragging = false;
      }
    }

    function onPointerLeave() {
      hoverTargetX = 0;
      hoverTargetY = 0;
    }

    canvas.addEventListener('pointerdown', onPointerDown);
    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerup', endDrag);
    canvas.addEventListener('pointercancel', endDrag);
    canvas.addEventListener('pointerleave', onPointerLeave);

    resize();
    startLoop();

    return () => {
      stopLoop();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      motionQuery.removeEventListener('change', handleMotionChange);
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerup', endDrag);
      canvas.removeEventListener('pointercancel', endDrag);
      canvas.removeEventListener('pointerleave', onPointerLeave);
    };
  });
</script>

<div
  bind:this={containerEl}
  class="sovereign-core-3d"
  class:is-interactive={interactive && !prefersReduced}
  class:is-dragging={isDragging}
  style:max-width={size ? `${size}px` : undefined}
  style:max-height={size ? `${size}px` : undefined}
  style:aspect-ratio={size ? '1 / 1' : undefined}
>
  <canvas
    bind:this={canvasEl}
    aria-label="Interactive 3D geodesic core visualization"
  ></canvas>
</div>

<style>
  .sovereign-core-3d {
    position: relative;
    width: 100%;
    height: 100%;
    min-height: 220px;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    user-select: none;
  }

  .sovereign-core-3d canvas {
    display: block;
    width: 100%;
    height: 100%;
    touch-action: pan-y;
  }

  @media (pointer: fine) {
    .sovereign-core-3d.is-interactive canvas {
      cursor: grab;
    }

    .sovereign-core-3d.is-interactive.is-dragging canvas {
      cursor: grabbing;
    }
  }
</style>
