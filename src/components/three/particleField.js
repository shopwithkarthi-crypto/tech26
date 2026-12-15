/**
 * Geometry and shaders for the hero particle field: a sphere of points that
 * resolves into the number "26". Each particle stores both positions and the
 * vertex shader blends between them, so the morph costs nothing on the CPU.
 */

const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5))

export function spherePositions(count, radius = 1.9) {
  const positions = new Float32Array(count * 3)
  for (let i = 0; i < count; i += 1) {
    const y = 1 - (i / (count - 1)) * 2
    const ring = Math.sqrt(1 - y * y)
    const theta = GOLDEN_ANGLE * i
    const r = radius * (0.93 + Math.random() * 0.14)
    positions[i * 3] = Math.cos(theta) * ring * r
    positions[i * 3 + 1] = y * r
    positions[i * 3 + 2] = Math.sin(theta) * ring * r
  }
  return positions
}

/** Rasterise text on a 2D canvas and sample filled pixels as 3D points. */
export function textPositions(text, count, width = 4.4) {
  const W = 640
  const H = 320
  const canvas = document.createElement('canvas')
  canvas.width = W
  canvas.height = H
  const context = canvas.getContext('2d', { willReadFrequently: true })
  const positions = new Float32Array(count * 3)
  if (!context) return positions

  context.fillStyle = '#fff'
  context.textAlign = 'center'
  context.textBaseline = 'middle'
  context.font = '700 270px "Sora Variable", "Sora", system-ui, sans-serif'
  if ('letterSpacing' in context) context.letterSpacing = '-14px'
  context.fillText(text, W / 2, H / 2 + 12)

  const { data } = context.getImageData(0, 0, W, H)
  const filled = []
  for (let y = 0; y < H; y += 2) {
    for (let x = 0; x < W; x += 2) {
      if (data[(y * W + x) * 4 + 3] > 140) filled.push(x, y)
    }
  }

  const pointCount = filled.length / 2
  const scale = width / W
  for (let i = 0; i < count; i += 1) {
    const pick = pointCount ? Math.floor(Math.random() * pointCount) * 2 : 0
    const px = pointCount ? filled[pick] : W / 2
    const py = pointCount ? filled[pick + 1] : H / 2
    positions[i * 3] = (px - W / 2) * scale + (Math.random() - 0.5) * 0.015
    positions[i * 3 + 1] = -(py - H / 2) * scale + (Math.random() - 0.5) * 0.015
    positions[i * 3 + 2] = (Math.random() - 0.5) * 0.4
  }
  return positions
}

export function seeds(count) {
  const values = new Float32Array(count)
  for (let i = 0; i < count; i += 1) values[i] = Math.random()
  return values
}

export const vertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uMorph;
  uniform float uScatter;
  uniform float uSize;
  uniform float uPixelRatio;
  attribute vec3 aSphere;
  attribute vec3 aText;
  attribute float aSeed;
  varying float vSeed;
  varying float vFade;

  vec3 rotateY(vec3 p, float a) {
    float c = cos(a);
    float s = sin(a);
    return vec3(c * p.x + s * p.z, p.y, -s * p.x + c * p.z);
  }

  void main() {
    vSeed = aSeed;
    vec3 sphere = rotateY(aSphere, uTime * 0.12);
    float local = clamp(uMorph * 1.4 - aSeed * 0.4, 0.0, 1.0);
    float m = local * local * (3.0 - 2.0 * local);
    vec3 pos = mix(sphere, aText, m);

    pos += 0.03 * vec3(
      sin(uTime * 0.9 + aSeed * 40.0),
      cos(uTime * 0.7 + aSeed * 23.0),
      sin(uTime * 0.6 + aSeed * 11.0)
    );
    pos += normalize(aSphere + vec3(0.0001)) * uScatter * (0.5 + aSeed * 1.8);

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    gl_PointSize = uSize * uPixelRatio * (0.5 + aSeed * 0.9) / -mvPosition.z;
    vFade = clamp((-mvPosition.z - 4.0) / 4.0, 0.0, 1.0);
  }
`

export const fragmentShader = /* glsl */ `
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform float uOpacity;
  varying float vSeed;
  varying float vFade;

  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    float alpha = smoothstep(0.5, 0.0, d) * uOpacity * (1.0 - vFade * 0.6);
    gl_FragColor = vec4(mix(uColorA, uColorB, vSeed), alpha);
  }
`
