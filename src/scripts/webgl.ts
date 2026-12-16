import * as THREE from 'three';

/**
 * Create a Three.js renderer only when a WebGL context is actually available.
 * Creating the context ourselves keeps unsupported browsers quiet: no thrown
 * constructor error and no console noise while the SVG fallback stays visible.
 */
export function createRenderer(canvas: HTMLCanvasElement): THREE.WebGLRenderer | null {
  const attributes: WebGLContextAttributes = {
    alpha: true,
    antialias: window.devicePixelRatio <= 1.5,
    powerPreference: 'high-performance',
  };

  try {
    const context =
      canvas.getContext('webgl2', attributes) ?? canvas.getContext('webgl', attributes);
    if (!context) return null;
    return new THREE.WebGLRenderer({ canvas, context });
  } catch {
    return null;
  }
}
