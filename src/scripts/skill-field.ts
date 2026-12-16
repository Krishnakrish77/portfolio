import * as THREE from 'three';
import { getGlowTexture } from './glow-texture';
import { createRenderer } from './webgl';

/**
 * Decorative four-cluster skill field (one cluster per skill group).
 * The readable skill lists live in HTML; this canvas is illustrative only.
 */
export function mountSkillField(container: HTMLElement): void {
  const canvas = container.querySelector<HTMLCanvasElement>('[data-skill-canvas]');
  if (!canvas) return;

  const renderer = createRenderer(canvas);
  if (!renderer) return;
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(44, 1, 0.1, 100);
  camera.position.set(0, 0, 9.6);

  const root = new THREE.Group();
  root.rotation.set(-0.08, 0.2, 0);
  scene.add(root);

  const glowTexture = getGlowTexture();

  const clusters = [
    { center: new THREE.Vector3(-1.85, 1.1, 0), color: new THREE.Color('#7cc4ff'), count: 34 },
    { center: new THREE.Vector3(1.85, 0.95, 0.35), color: new THREE.Color('#38bdf8'), count: 34 },
    { center: new THREE.Vector3(-1.55, -1.15, 0.3), color: new THREE.Color('#ffc56e'), count: 34 },
    { center: new THREE.Vector3(1.75, -1.05, -0.35), color: new THREE.Color('#a5b4fc'), count: 34 },
  ];

  let seed = 23;
  const random = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  const pointPositions: number[] = [];
  const pointColors: number[] = [];
  const linePositions: number[] = [];
  const lineColors: number[] = [];
  const centerPositions: number[] = [];
  const centerColors: number[] = [];
  const pointClusters: number[] = [];
  const pointShades: number[] = [];

  clusters.forEach((cluster, clusterIndex) => {
    centerPositions.push(cluster.center.x, cluster.center.y, cluster.center.z);
    centerColors.push(cluster.color.r, cluster.color.g, cluster.color.b);

    for (let index = 0; index < cluster.count; index++) {
      // Deterministic spherical-ish cloud around each hub.
      const theta = random() * Math.PI * 2;
      const phi = Math.acos(2 * random() - 1);
      const radius = 0.34 + Math.pow(random(), 0.65) * 0.72;
      const offset = new THREE.Vector3(
        Math.sin(phi) * Math.cos(theta) * radius,
        Math.cos(phi) * radius,
        Math.sin(phi) * Math.sin(theta) * radius * 0.9,
      );
      const point = cluster.center.clone().add(offset);
      pointPositions.push(point.x, point.y, point.z);

      const shade = 0.72 + random() * 0.28;
      pointClusters.push(clusterIndex);
      pointShades.push(shade);
      pointColors.push(
        cluster.color.r * shade,
        cluster.color.g * shade,
        cluster.color.b * shade,
      );

      const lineShade = 0.7;
      linePositions.push(
        cluster.center.x,
        cluster.center.y,
        cluster.center.z,
        point.x,
        point.y,
        point.z,
      );
      lineColors.push(
        cluster.color.r * lineShade,
        cluster.color.g * lineShade,
        cluster.color.b * lineShade,
        cluster.color.r * 0.25,
        cluster.color.g * 0.25,
        cluster.color.b * 0.25,
      );
    }
  });

  const pointGeometry = new THREE.BufferGeometry();
  pointGeometry.setAttribute('position', new THREE.Float32BufferAttribute(pointPositions, 3));
  pointGeometry.setAttribute('color', new THREE.Float32BufferAttribute(pointColors, 3));
  const pointMaterial = new THREE.PointsMaterial({
    size: 0.17,
    map: glowTexture,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexColors: true,
    sizeAttenuation: true,
  });
  root.add(new THREE.Points(pointGeometry, pointMaterial));

  const lineGeometry = new THREE.BufferGeometry();
  lineGeometry.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3));
  lineGeometry.setAttribute('color', new THREE.Float32BufferAttribute(lineColors, 3));
  const lineMaterial = new THREE.LineBasicMaterial({
    vertexColors: true,
    transparent: true,
    opacity: 0.26,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  root.add(new THREE.LineSegments(lineGeometry, lineMaterial));

  // Connections between cluster hubs.
  const linkPositions: number[] = [];
  for (let index = 0; index < clusters.length; index++) {
    const a = clusters[index]?.center;
    const b = clusters[(index + 1) % clusters.length]?.center;
    if (!a || !b) continue;
    linkPositions.push(a.x, a.y, a.z, b.x, b.y, b.z);
  }
  const linkGeometry = new THREE.BufferGeometry();
  linkGeometry.setAttribute('position', new THREE.Float32BufferAttribute(linkPositions, 3));
  const linkMaterial = new THREE.LineBasicMaterial({
    color: 0x9cc9ff,
    transparent: true,
    opacity: 0.12,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  root.add(new THREE.LineSegments(linkGeometry, linkMaterial));

  const centerGeometry = new THREE.BufferGeometry();
  centerGeometry.setAttribute('position', new THREE.Float32BufferAttribute(centerPositions, 3));
  centerGeometry.setAttribute('color', new THREE.Float32BufferAttribute(centerColors, 3));
  const centerMaterial = new THREE.PointsMaterial({
    size: 0.62,
    map: glowTexture,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexColors: true,
    sizeAttenuation: true,
  });
  root.add(new THREE.Points(centerGeometry, centerMaterial));

  // A little background dust for depth.
  const dustCount = 110;
  const dustPositions = new Float32Array(dustCount * 3);
  for (let index = 0; index < dustCount; index++) {
    dustPositions[index * 3] = (random() - 0.5) * 12;
    dustPositions[index * 3 + 1] = (random() - 0.5) * 8;
    dustPositions[index * 3 + 2] = -4 + random() * 5;
  }
  const dustGeometry = new THREE.BufferGeometry();
  dustGeometry.setAttribute('position', new THREE.BufferAttribute(dustPositions, 3));
  const dust = new THREE.Points(
    dustGeometry,
    new THREE.PointsMaterial({
      size: 0.11,
      map: glowTexture,
      color: 0x95c8ff,
      transparent: true,
      opacity: 0.42,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      sizeAttenuation: true,
    }),
  );
  scene.add(dust);

  type SkillPalette = {
    colors: string[];
    pointSize: number;
    centerSize: number;
    lineOpacity: number;
    link: number;
    linkOpacity: number;
    dust: number;
    dustOpacity: number;
    dustSize: number;
    blending: THREE.Blending;
  };

  const palettes: { dark: SkillPalette; light: SkillPalette } = {
    dark: {
      colors: ['#7cc4ff', '#38bdf8', '#ffc56e', '#a5b4fc'],
      pointSize: 0.17,
      centerSize: 0.62,
      lineOpacity: 0.26,
      link: 0x9cc9ff,
      linkOpacity: 0.12,
      dust: 0x95c8ff,
      dustOpacity: 0.42,
      dustSize: 0.11,
      blending: THREE.AdditiveBlending,
    },
    light: {
      colors: ['#0b63d6', '#0284c7', '#b45309', '#4f46e5'],
      pointSize: 0.2,
      centerSize: 0.68,
      lineOpacity: 0.22,
      link: 0x0b63d6,
      linkOpacity: 0.16,
      dust: 0x0b63d6,
      dustOpacity: 0.28,
      dustSize: 0.12,
      blending: THREE.NormalBlending,
    },
  };

  const applyPalette = (palette: SkillPalette) => {
    const colors = palette.colors.map((hex) => new THREE.Color(hex));

    const pointAttribute = pointGeometry.getAttribute('color') as THREE.BufferAttribute;
    pointClusters.forEach((clusterIndex, index) => {
      const color = colors[clusterIndex] ?? colors[0]!;
      const shade = pointShades[index] ?? 1;
      pointAttribute.setXYZ(index, color.r * shade, color.g * shade, color.b * shade);
    });
    pointAttribute.needsUpdate = true;

    const lineAttribute = lineGeometry.getAttribute('color') as THREE.BufferAttribute;
    pointClusters.forEach((clusterIndex, index) => {
      const color = colors[clusterIndex] ?? colors[0]!;
      lineAttribute.setXYZ(index * 2, color.r * 0.7, color.g * 0.7, color.b * 0.7);
      lineAttribute.setXYZ(index * 2 + 1, color.r * 0.25, color.g * 0.25, color.b * 0.25);
    });
    lineAttribute.needsUpdate = true;

    const centerAttribute = centerGeometry.getAttribute('color') as THREE.BufferAttribute;
    clusters.forEach((_, clusterIndex) => {
      const color = colors[clusterIndex] ?? colors[0]!;
      centerAttribute.setXYZ(clusterIndex, color.r, color.g, color.b);
    });
    centerAttribute.needsUpdate = true;

    pointMaterial.blending = palette.blending;
    pointMaterial.size = palette.pointSize;
    pointMaterial.needsUpdate = true;

    lineMaterial.blending = palette.blending;
    lineMaterial.opacity = palette.lineOpacity;
    lineMaterial.needsUpdate = true;

    linkMaterial.color.setHex(palette.link);
    linkMaterial.opacity = palette.linkOpacity;
    linkMaterial.blending = palette.blending;
    linkMaterial.needsUpdate = true;

    centerMaterial.blending = palette.blending;
    centerMaterial.size = palette.centerSize;
    centerMaterial.needsUpdate = true;

    const dustMaterial = dust.material as THREE.PointsMaterial;
    dustMaterial.color.setHex(palette.dust);
    dustMaterial.opacity = palette.dustOpacity;
    dustMaterial.size = palette.dustSize;
    dustMaterial.blending = palette.blending;
    dustMaterial.needsUpdate = true;
  };

  const applyTheme = () => {
    const isDark = document.documentElement.dataset.theme === 'dark';
    applyPalette(isDark ? palettes.dark : palettes.light);
    renderScene();
  };

  const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
  const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

  let inView = false;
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
    root.scale.setScalar(camera.aspect < 0.95 ? 0.8 : camera.aspect < 1.15 ? 0.9 : 1);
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
    if (!inView || document.hidden || motionQuery.matches) return;

    const delta = Math.min(now - lastTime, 48);
    lastTime = now;
    elapsed += delta;

    pointer.x += (pointer.targetX - pointer.x) * 0.04;
    pointer.y += (pointer.targetY - pointer.y) * 0.04;

    root.rotation.y = 0.2 + Math.sin(elapsed * 0.00016) * 0.34 + pointer.x * 0.28;
    root.rotation.x = -0.08 + Math.sin(elapsed * 0.00012) * 0.07 - pointer.y * 0.16;

    dust.rotation.y = elapsed * 0.00002;

    renderScene();

    if (!renderedOnce) {
      renderedOnce = true;
      container.classList.add('is-live');
    }

    animationFrame = requestAnimationFrame(frame);
  };

  const start = () => {
    if (animationFrame || !inView || document.hidden || motionQuery.matches) return;
    lastTime = performance.now();
    animationFrame = requestAnimationFrame(frame);
  };

  const sync = () => {
    if (inView && !document.hidden && !motionQuery.matches) start();
    else stop();
  };

  const handleMotionPreference = () => {
    if (motionQuery.matches) {
      stop();
      container.classList.remove('is-live');
    } else {
      sync();
    }
  };
  motionQuery.addEventListener('change', handleMotionPreference);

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

  applyTheme();
  resize();

  const themeObserver = new MutationObserver(applyTheme);
  themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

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
