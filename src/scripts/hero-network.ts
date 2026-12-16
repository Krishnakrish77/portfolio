import * as THREE from 'three';
import { getGlowTexture } from './glow-texture';
import { createRenderer } from './webgl';

/**
 * Decorative six-layer neural mesh for the hero panel.
 * - All motion is deterministic; no API calls, no user data.
 * - Runs only while visible; respects prefers-reduced-motion and a pause button.
 * - The static SVG fallback remains underneath until the first frame renders.
 */
export function mountHeroNetwork(container: HTMLElement): void {
  const canvas = container.querySelector<HTMLCanvasElement>('[data-hero-canvas]');
  if (!canvas) return;

  const renderer = createRenderer(canvas);
  if (!renderer) return;
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
  camera.position.set(0, 0, 13.8);

  const root = new THREE.Group();
  root.rotation.set(0.06, -0.55, 0);
  scene.add(root);

  const glowTexture = getGlowTexture();

  const layerCounts = [5, 6, 7, 7, 6, 5];
  const layerXs = [-4.4, -2.64, -0.88, 0.88, 2.64, 4.4];
  const layerColors = ['#8ecbff', '#62b6ff', '#3d93f5', '#7cc4ff', '#a5b4fc', '#ffc56e'].map(
    (hex) => new THREE.Color(hex),
  );

  const nodes: THREE.Vector3[][] = [];
  const nodePositions: number[] = [];
  const nodeColors: number[] = [];

  const ringMaterial = new THREE.LineBasicMaterial({
    color: 0x4c9aff,
    transparent: true,
    opacity: 0.075,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });

  for (let layerIndex = 0; layerIndex < layerCounts.length; layerIndex++) {
    const count = layerCounts[layerIndex] ?? 6;
    const layer: THREE.Vector3[] = [];
    const radius = layerIndex === 0 || layerIndex === layerCounts.length - 1 ? 1.55 : 1.95;
    const color = layerColors[layerIndex] ?? layerColors[0]!;

    for (let nodeIndex = 0; nodeIndex < count; nodeIndex++) {
      const angle = (nodeIndex / count) * Math.PI * 2 + layerIndex * 0.4;
      const point = new THREE.Vector3(
        layerXs[layerIndex] ?? 0,
        Math.sin(angle) * radius,
        Math.cos(angle) * radius * 1.05,
      );
      layer.push(point);
      nodePositions.push(point.x, point.y, point.z);
      nodeColors.push(color.r, color.g, color.b);
    }
    nodes.push(layer);

    const ringPoints: THREE.Vector3[] = [];
    for (let sample = 0; sample < 64; sample++) {
      const angle = (sample / 64) * Math.PI * 2;
      ringPoints.push(
        new THREE.Vector3(
          layerXs[layerIndex] ?? 0,
          Math.sin(angle) * radius,
          Math.cos(angle) * radius * 1.05,
        ),
      );
    }
    const ringGeometry = new THREE.BufferGeometry().setFromPoints(ringPoints);
    root.add(new THREE.LineLoop(ringGeometry, ringMaterial));
  }

  const nodeGeometry = new THREE.BufferGeometry();
  nodeGeometry.setAttribute('position', new THREE.Float32BufferAttribute(nodePositions, 3));
  nodeGeometry.setAttribute('color', new THREE.Float32BufferAttribute(nodeColors, 3));
  const nodeMaterial = new THREE.PointsMaterial({
    size: 0.66,
    map: glowTexture,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexColors: true,
    sizeAttenuation: true,
  });
  root.add(new THREE.Points(nodeGeometry, nodeMaterial));

  type Edge = { a: THREE.Vector3; b: THREE.Vector3; layer: number };
  const edges: Edge[] = [];
  for (let layerIndex = 0; layerIndex < nodes.length - 1; layerIndex++) {
    const from = nodes[layerIndex];
    const to = nodes[layerIndex + 1];
    if (!from || !to) continue;

    from.forEach((a, nodeIndex) => {
      const nearest = to
        .map((b, targetIndex) => ({ b, distance: a.distanceTo(b), targetIndex }))
        .sort((x, y) => x.distance - y.distance)
        .slice(0, nodeIndex % 3 === 0 ? 2 : 1);

      for (const { b } of nearest) {
        edges.push({ a, b, layer: layerIndex });
      }
    });
  }

  const edgePositions: number[] = [];
  const edgeColors: number[] = [];
  for (const edge of edges) {
    edgePositions.push(edge.a.x, edge.a.y, edge.a.z, edge.b.x, edge.b.y, edge.b.z);
    const startColor = layerColors[edge.layer] ?? layerColors[0]!;
    const endColor = layerColors[edge.layer + 1] ?? startColor;
    edgeColors.push(
      startColor.r,
      startColor.g,
      startColor.b,
      endColor.r,
      endColor.g,
      endColor.b,
    );
  }

  const edgeGeometry = new THREE.BufferGeometry();
  edgeGeometry.setAttribute('position', new THREE.Float32BufferAttribute(edgePositions, 3));
  edgeGeometry.setAttribute('color', new THREE.Float32BufferAttribute(edgeColors, 3));
  const edgeMaterial = new THREE.LineBasicMaterial({
    vertexColors: true,
    transparent: true,
    opacity: 0.32,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  root.add(new THREE.LineSegments(edgeGeometry, edgeMaterial));

  // Pulses travel along curved paths between layers.
  const pulses: Array<{ curve: THREE.QuadraticBezierCurve3; speed: number; offset: number }> = [];
  edges.forEach((edge, index) => {
    if (index % 3 === 1) return;
    const midpoint = edge.a.clone().add(edge.b).multiplyScalar(0.5);
    midpoint.y += Math.sin(index * 2.17) * 0.4;
    midpoint.z += Math.cos(index * 1.53) * 0.5;
    pulses.push({
      curve: new THREE.QuadraticBezierCurve3(edge.a.clone(), midpoint, edge.b.clone()),
      speed: 0.22 + (index % 5) * 0.04,
      offset: (index * 0.137) % 1,
    });
  });

  const pulsePositions = new Float32Array(pulses.length * 3);
  const pulseColors = new Float32Array(pulses.length * 3);
  const pulseAccent = new THREE.Color('#ffd38a');
  const pulseWhite = new THREE.Color('#ffffff');
  const pulseAqua = new THREE.Color('#9ed4ff');

  pulses.forEach((_, index) => {
    const color = index % 4 === 0 ? pulseAccent : index % 3 === 0 ? pulseWhite : pulseAqua;
    pulseColors[index * 3] = color.r;
    pulseColors[index * 3 + 1] = color.g;
    pulseColors[index * 3 + 2] = color.b;
  });

  const pulseGeometry = new THREE.BufferGeometry();
  pulseGeometry.setAttribute('position', new THREE.BufferAttribute(pulsePositions, 3));
  pulseGeometry.setAttribute('color', new THREE.BufferAttribute(pulseColors, 3));
  const pulseAttribute = pulseGeometry.getAttribute('position') as THREE.BufferAttribute;
  const pulseMaterial = new THREE.PointsMaterial({
    size: 0.34,
    map: glowTexture,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexColors: true,
    sizeAttenuation: true,
  });
  root.add(new THREE.Points(pulseGeometry, pulseMaterial));

  // Sparse dust for depth.
  let seed = 7;
  const random = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const dustCount = 260;
  const dustPositions = new Float32Array(dustCount * 3);
  for (let index = 0; index < dustCount; index++) {
    dustPositions[index * 3] = (random() - 0.5) * 22;
    dustPositions[index * 3 + 1] = (random() - 0.5) * 11;
    dustPositions[index * 3 + 2] = -8 + random() * 10;
  }
  const dustGeometry = new THREE.BufferGeometry();
  dustGeometry.setAttribute('position', new THREE.BufferAttribute(dustPositions, 3));
  const dustMaterial = new THREE.PointsMaterial({
    size: 0.14,
    map: glowTexture,
    color: 0x8ccfff,
    transparent: true,
    opacity: 0.5,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    sizeAttenuation: true,
  });
  const dust = new THREE.Points(dustGeometry, dustMaterial);
  scene.add(dust);

  const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
  const temp = new THREE.Vector3();
  const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const toggle = document.querySelector<HTMLButtonElement>('[data-motion-toggle]');

  type ScenePalette = {
    layers: string[];
    pulses: string[];
    ring: number;
    ringOpacity: number;
    edgeOpacity: number;
    dust: number;
    dustOpacity: number;
    nodeSize: number;
    pulseSize: number;
    blending: THREE.Blending;
  };

  const palettes: { dark: ScenePalette; light: ScenePalette } = {
    dark: {
      layers: ['#8ecbff', '#62b6ff', '#3d93f5', '#7cc4ff', '#a5b4fc', '#ffc56e'],
      pulses: ['#ffd38a', '#ffffff', '#9ed4ff'],
      ring: 0x4c9aff,
      ringOpacity: 0.075,
      edgeOpacity: 0.32,
      dust: 0x8ccfff,
      dustOpacity: 0.5,
      nodeSize: 0.66,
      pulseSize: 0.34,
      blending: THREE.AdditiveBlending,
    },
    light: {
      layers: ['#084fb0', '#0b63d6', '#1d6fe8', '#0b63d6', '#4f46e5', '#b45309'],
      pulses: ['#b45309', '#0b63d6', '#0369a1'],
      ring: 0x0b63d6,
      ringOpacity: 0.16,
      edgeOpacity: 0.24,
      dust: 0x0b63d6,
      dustOpacity: 0.3,
      nodeSize: 0.7,
      pulseSize: 0.42,
      blending: THREE.NormalBlending,
    },
  };

  const applyPalette = (palette: ScenePalette) => {
    const colors = palette.layers.map((hex) => new THREE.Color(hex));
    const nodeAttribute = nodeGeometry.getAttribute('color') as THREE.BufferAttribute;
    let nodeIndex = 0;
    nodes.forEach((layer, layerIndex) => {
      const color = colors[layerIndex] ?? colors[0]!;
      layer.forEach(() => {
        nodeAttribute.setXYZ(nodeIndex++, color.r, color.g, color.b);
      });
    });
    nodeAttribute.needsUpdate = true;

    const edgeAttribute = edgeGeometry.getAttribute('color') as THREE.BufferAttribute;
    edges.forEach((edge, index) => {
      const start = colors[edge.layer] ?? colors[0]!;
      const end = colors[edge.layer + 1] ?? start;
      edgeAttribute.setXYZ(index * 2, start.r, start.g, start.b);
      edgeAttribute.setXYZ(index * 2 + 1, end.r, end.g, end.b);
    });
    edgeAttribute.needsUpdate = true;

    const pulsePalette = palette.pulses.map((hex) => new THREE.Color(hex));
    const pulseAttributeColor = pulseGeometry.getAttribute('color') as THREE.BufferAttribute;
    pulses.forEach((_, index) => {
      const color =
        index % 4 === 0
          ? pulsePalette[0]!
          : index % 3 === 0
            ? pulsePalette[1]!
            : pulsePalette[2]!;
      pulseAttributeColor.setXYZ(index, color.r, color.g, color.b);
    });
    pulseAttributeColor.needsUpdate = true;

    ringMaterial.color.setHex(palette.ring);
    ringMaterial.opacity = palette.ringOpacity;
    ringMaterial.blending = palette.blending;
    ringMaterial.needsUpdate = true;

    edgeMaterial.opacity = palette.edgeOpacity;
    edgeMaterial.blending = palette.blending;
    edgeMaterial.needsUpdate = true;

    nodeMaterial.blending = palette.blending;
    nodeMaterial.size = palette.nodeSize;
    nodeMaterial.needsUpdate = true;

    pulseMaterial.blending = palette.blending;
    pulseMaterial.size = palette.pulseSize;
    pulseMaterial.needsUpdate = true;

    dustMaterial.color.setHex(palette.dust);
    dustMaterial.opacity = palette.dustOpacity;
    dustMaterial.blending = palette.blending;
    dustMaterial.needsUpdate = true;
  };

  let inView = false;
  let userPaused = false;
  let paused = motionQuery.matches;
  let animationFrame = 0;
  let lastTime = 0;
  let elapsed = 0;
  let renderedOnce = false;

  const renderScene = () => renderer.render(scene, camera);

  const resize = () => {
    const rect = container.getBoundingClientRect();
    const width = Math.max(1, Math.floor(rect.width));
    const height = Math.max(1, Math.floor(rect.height));

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    root.scale.setScalar(camera.aspect < 1.02 ? 0.8 : camera.aspect < 1.2 ? 0.92 : 1);
    renderScene();
  };

  const stop = () => {
    if (animationFrame) {
      cancelAnimationFrame(animationFrame);
      animationFrame = 0;
    }
  };

  const frame = (now: number) => {
    animationFrame = 0;
    if (paused || !inView || document.hidden) return;

    const delta = Math.min(now - lastTime, 48);
    lastTime = now;
    elapsed += delta;

    pointer.x += (pointer.targetX - pointer.x) * 0.045;
    pointer.y += (pointer.targetY - pointer.y) * 0.045;

    root.rotation.y = -0.55 + Math.sin(elapsed * 0.00016) * 0.24 + pointer.x * 0.2;
    root.rotation.x = 0.06 + Math.sin(elapsed * 0.00012) * 0.07 - pointer.y * 0.14;

    for (let index = 0; index < pulses.length; index++) {
      const pulse = pulses[index];
      if (!pulse) continue;
      const progress = (elapsed * 0.001 * pulse.speed + pulse.offset) % 1;
      pulse.curve.getPoint(progress, temp);
      pulsePositions[index * 3] = temp.x;
      pulsePositions[index * 3 + 1] = temp.y;
      pulsePositions[index * 3 + 2] = temp.z;
    }
    pulseAttribute.needsUpdate = true;

    dust.rotation.y = elapsed * 0.000018;
    dust.rotation.x = Math.sin(elapsed * 0.00002) * 0.05;

    renderScene();

    if (!renderedOnce) {
      renderedOnce = true;
      container.classList.add('is-live');
    }

    animationFrame = requestAnimationFrame(frame);
  };

  const start = () => {
    if (animationFrame || paused || !inView || document.hidden) return;
    lastTime = performance.now();
    animationFrame = requestAnimationFrame(frame);
  };

  const sync = () => {
    if (inView && !paused && !document.hidden) start();
    else stop();
  };

  const updateToggle = () => {
    if (!toggle) return;
    const label = userPaused ? 'Play motion' : 'Pause motion';
    toggle.hidden = motionQuery.matches;
    toggle.setAttribute('aria-pressed', String(userPaused));
    toggle.setAttribute('aria-label', label);
    toggle.setAttribute('title', label);
  };

  const applyPausedState = () => {
    paused = userPaused || motionQuery.matches;
    document.documentElement.classList.toggle('motion-paused', userPaused);
    if (paused) {
      stop();
      renderScene();
      if (motionQuery.matches) container.classList.remove('is-live');
    }
    updateToggle();
    sync();
  };

  toggle?.addEventListener('click', () => {
    userPaused = !userPaused;
    applyPausedState();
  });

  motionQuery.addEventListener('change', applyPausedState);

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stop();
    else sync();
  });

  container.addEventListener('pointermove', (event) => {
    if (event.pointerType === 'touch') return;
    const rect = container.getBoundingClientRect();
    pointer.targetX = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
    pointer.targetY = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
  });
  container.addEventListener('pointerleave', () => {
    pointer.targetX = 0;
    pointer.targetY = 0;
  });

  const applyTheme = () => {
    const isDark = document.documentElement.dataset.theme === 'dark';
    applyPalette(isDark ? palettes.dark : palettes.light);
    renderScene();
  };

  const themeObserver = new MutationObserver(applyTheme);
  themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

  applyTheme();
  resize();
  updateToggle();

  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(container);

  const intersectionObserver = new IntersectionObserver(
    (entries) => {
      const entry = entries[0];
      if (!entry) return;
      inView = entry.isIntersecting;
      if (inView) sync();
      else stop();
    },
    { rootMargin: '120px' },
  );
  intersectionObserver.observe(container);
}
