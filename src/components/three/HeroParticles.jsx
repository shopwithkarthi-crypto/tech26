import { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  Color,
  NormalBlending,
  ShaderMaterial,
} from 'three'
import {
  fragmentShader,
  seeds,
  spherePositions,
  textPositions,
  vertexShader,
} from './particleField.js'
import { palette } from '@/config/theme.js'

const MORPH_DELAY = 0.9
const MORPH_DURATION = 2.6
const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)

function Particles({ count, theme, sway, progressRef, pointerRef }) {
  const groupRef = useRef(null)
  const { gl, size } = useThree()

  const geometry = useMemo(() => {
    const sphere = spherePositions(count)
    const geo = new BufferGeometry()
    geo.setAttribute('position', new BufferAttribute(sphere.slice(), 3))
    geo.setAttribute('aSphere', new BufferAttribute(sphere, 3))
    geo.setAttribute('aText', new BufferAttribute(textPositions('26', count), 3))
    geo.setAttribute('aSeed', new BufferAttribute(seeds(count), 1))
    return geo
  }, [count])

  const material = useMemo(
    () =>
      new ShaderMaterial({
        vertexShader,
        fragmentShader,
        transparent: true,
        depthWrite: false,
        uniforms: {
          uTime: { value: 0 },
          uMorph: { value: 0 },
          uScatter: { value: 0 },
          uSize: { value: 26 },
          uPixelRatio: { value: Math.min(gl.getPixelRatio(), 1.75) },
          uOpacity: { value: 1 },
          uColorA: { value: new Color(palette.electric) },
          uColorB: { value: new Color(palette.violet) },
        },
      }),
    [gl],
  )

  useEffect(() => {
    const light = theme === 'light'
    material.blending = light ? NormalBlending : AdditiveBlending
    material.uniforms.uColorA.value.set(light ? palette.primary : palette.electric)
    material.uniforms.uColorB.value.set(palette.violet)
    material.uniforms.uOpacity.value = light ? 0.85 : 0.9
    material.needsUpdate = true
  }, [material, theme])

  // Points are sized in pixels, so shrink them with the canvas to keep the
  // "26" crisp on small screens.
  useEffect(() => {
    const fit = Math.min(1, Math.max(0.5, size.height / 600))
    material.uniforms.uSize.value = (theme === 'light' ? 30 : 26) * fit
  }, [material, theme, size.height])

  useEffect(
    () => () => {
      geometry.dispose()
      material.dispose()
    },
    [geometry, material],
  )

  useFrame((state, delta) => {
    const time = state.clock.elapsedTime
    const scroll = progressRef.current ?? 0
    const intro = easeInOut(Math.min(1, Math.max(0, (time - MORPH_DELAY) / MORPH_DURATION)))
    const uniforms = material.uniforms

    uniforms.uTime.value = time
    uniforms.uMorph.value = intro * (1 - Math.min(1, scroll * 1.6))
    uniforms.uScatter.value = scroll * 1.4

    const group = groupRef.current
    if (group) {
      // Without a mouse to follow, the scene rocks gently by itself.
      const pointer = sway
        ? { x: Math.sin(time * 0.55) * 0.9, y: Math.sin(time * 0.4) * 0.5 }
        : pointerRef.current
      const ease = 1 - Math.pow(0.001, delta)
      group.rotation.y += (pointer.x * 0.35 - group.rotation.y) * ease * 0.6
      group.rotation.x += (-pointer.y * 0.22 - group.rotation.x) * ease * 0.6
    }
  })

  return (
    <group ref={groupRef}>
      <points geometry={geometry} material={material} frustumCulled={false} />
    </group>
  )
}

/**
 * Interactive WebGL hero. Loaded lazily, only on capable devices, and paused
 * whenever it scrolls out of view.
 */
export default function HeroParticles({
  className,
  theme,
  active,
  progressRef,
  count,
  sway = false,
  onReady,
}) {
  const pointerRef = useRef({ x: 0, y: 0 })

  useEffect(() => {
    if (sway) return undefined
    const onMove = (event) => {
      pointerRef.current.x = (event.clientX / window.innerWidth) * 2 - 1
      pointerRef.current.y = (event.clientY / window.innerHeight) * 2 - 1
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [sway])

  return (
    <div className={className}>
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 6.2], fov: 42 }}
        gl={{ antialias: false, alpha: true, powerPreference: 'high-performance' }}
        frameloop={active ? 'always' : 'never'}
        onCreated={() => onReady?.()}
        style={{ pointerEvents: 'none' }}
      >
        <Particles
          count={count}
          theme={theme}
          sway={sway}
          progressRef={progressRef}
          pointerRef={pointerRef}
        />
      </Canvas>
    </div>
  )
}
