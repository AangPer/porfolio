import { useEffect, useRef, type RefObject } from 'react'
import * as THREE from 'three'
import { vortexSignal } from '@/lib/vortexSignal'
import type { GlobeTheme } from './globeThemes'

const CAMERA_DISTANCE = 1600
const ARC_COUNT = 230
const ARC_SEGMENTS = 40
const PIXEL_COUNT = 620
const INNER_RADIUS = 285

// Every particle follows the same orbit: a disc that spins faster near the
// planet, tilted by uRotation and centred on the planet's DOM position.
const orbitChunk = /* glsl */ `
  attribute vec4 aOrbit; // radius, phase, length, speed
  attribute vec4 aLook;  // height, size, tint, seed
  uniform mat3 uRotation;
  uniform vec3 uCenter;
  uniform vec2 uResolution;
  uniform float uSpin;
  uniform float uStretch;
  varying float vDepth;
  varying float vTint;
  varying float vFade;

  vec3 orbit(float radius, float angle, float height) {
    return uRotation * vec3(cos(angle) * radius, sin(angle) * radius, height);
  }
  vec4 project(vec3 local) {
    return projectionMatrix * viewMatrix * vec4(uCenter + local, 1.0);
  }
`

const colorChunk = /* glsl */ `
  uniform vec3 uBase;
  uniform vec3 uAccent;
  uniform vec3 uPlanet; // centre and radius, in drawing-buffer pixels
  uniform float uOpacity;
  varying float vDepth;
  varying float vTint;
  varying float vFade;

  // Whatever is behind the planet is hidden by it
  void hideBehindPlanet() {
    if (vDepth < 0.0 && distance(gl_FragCoord.xy, uPlanet.xy) < uPlanet.z) discard;
  }
  vec4 shade(float alpha) {
    vec3 color = vTint < 0.5 ? uBase : vTint < 1.5 ? uAccent : vec3(0.098, 0.867, 0.98);
    float depth = mix(0.3, 1.0, smoothstep(-700.0, 300.0, vDepth));
    return vec4(color, alpha * depth * vFade * uOpacity);
  }
`

const arcVertex = /* glsl */ `
  ${orbitChunk}
  varying vec2 vArc;
  vec3 pointAt(float t) {
    float tail = 1.0 - t;
    float angle = aOrbit.y + uSpin * aOrbit.w - aOrbit.z * uStretch * tail;
    return orbit(aOrbit.x * (1.0 + 0.12 * tail * aOrbit.z), angle, aLook.x);
  }
  void main() {
    vec3 local = pointAt(position.x);
    vec4 clip = project(local);
    vec4 ahead = project(pointAt(position.x + 0.01));
    vec2 dir = (ahead.xy / ahead.w - clip.xy / clip.w) * uResolution;
    vec2 normal = normalize(vec2(-dir.y, dir.x) + 1e-6);
    float width = aLook.y * ${CAMERA_DISTANCE.toFixed(1)} / clip.w;
    clip.xy += normal * position.y * width / uResolution * 2.0 * clip.w;
    vDepth = local.z;
    vTint = aLook.z;
    vFade = 1.0 - smoothstep(850.0, 1350.0, aOrbit.x);
    vArc = position.xy;
    gl_Position = clip;
  }
`

const arcFragment = /* glsl */ `
  ${colorChunk}
  varying vec2 vArc;
  void main() {
    hideBehindPlanet();
    float edge = 1.0 - smoothstep(0.45, 1.0, abs(vArc.y));
    float tail = pow(vArc.x, 1.6) * (1.0 - smoothstep(0.985, 1.0, vArc.x));
    gl_FragColor = shade(edge * tail);
  }
`

const pixelVertex = /* glsl */ `
  ${orbitChunk}
  varying vec2 vCorner;
  void main() {
    vec3 local = orbit(aOrbit.x, aOrbit.y + uSpin * aOrbit.w, aLook.x);
    vec4 clip = project(local);
    float turn = aLook.w * 6.283 + uSpin * (aLook.w - 0.5) * 2.0;
    vec2 corner = mat2(cos(turn), sin(turn), -sin(turn), cos(turn)) * position.xy;
    float size = aLook.y * ${CAMERA_DISTANCE.toFixed(1)} / clip.w;
    clip.xy += corner * size / uResolution * 2.0 * clip.w;
    vDepth = local.z;
    vTint = aLook.z;
    vFade = 1.0 - smoothstep(850.0, 1350.0, aOrbit.x);
    vCorner = position.xy;
    gl_Position = clip;
  }
`

const pixelFragment = /* glsl */ `
  ${colorChunk}
  varying vec2 vCorner;
  void main() {
    hideBehindPlanet();
    // Rounded square, like the ones in the logo artwork
    vec2 q = abs(vCorner) - 0.6;
    float d = length(max(q, 0.0)) - 0.35;
    gl_FragColor = shade(0.9 * (1.0 - smoothstep(-0.05, 0.05, d)));
  }
`

function makeInstances(
  base: THREE.BufferGeometry,
  count: number,
  kind: 'arc' | 'pixel'
) {
  const geometry = new THREE.InstancedBufferGeometry()
  geometry.index = base.index
  geometry.setAttribute('position', base.getAttribute('position'))
  geometry.instanceCount = count

  const orbit = new Float32Array(count * 4)
  const look = new Float32Array(count * 4)
  for (let i = 0; i < count; i++) {
    const radius = INNER_RADIUS + 1050 * Math.random() ** 1.5
    const isBigPixel = kind === 'pixel' && Math.random() < 0.13
    const accentChance = kind === 'arc' ? 0.28 : 0.4
    const tint =
      Math.random() < accentChance
        ? 1
        : isBigPixel && Math.random() < 0.4
          ? 2
          : 0
    const size =
      kind === 'arc'
        ? 1 + Math.random() * 1.6
        : isBigPixel
          ? 5 + Math.random() * 8
          : 0.9 + Math.random() * 1.2
    orbit.set(
      [
        radius,
        Math.random() * Math.PI * 2,
        0.2 + Math.random() * 0.9,
        1.6 * (INNER_RADIUS / radius) ** 1.2
      ],
      i * 4
    )
    look.set(
      [(Math.random() - 0.5) * radius * 0.12, size, tint, Math.random()],
      i * 4
    )
  }
  geometry.setAttribute('aOrbit', new THREE.InstancedBufferAttribute(orbit, 4))
  geometry.setAttribute('aLook', new THREE.InstancedBufferAttribute(look, 4))
  return geometry
}

interface VortexSceneProps {
  theme: GlobeTheme
  planetRef: RefObject<HTMLDivElement | null>
}

export default function VortexScene({ theme, planetRef }: VortexSceneProps) {
  const hostRef = useRef<HTMLDivElement>(null)
  const vortexRef = useRef(theme.vortex)

  useEffect(() => {
    vortexRef.current = theme.vortex
    vortexSignal.burst = 1
  }, [theme.vortex])

  useEffect(() => {
    const host = hostRef.current
    if (!host) return

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
    } catch {
      return // No WebGL: the page works the same without the vortex
    }
    // Colours are plain CSS values, so they skip three's colour conversion
    renderer.outputColorSpace = THREE.LinearSRGBColorSpace
    const cssColor = (value: string, target: THREE.Color) =>
      target.setStyle(value, THREE.LinearSRGBColorSpace)

    const ratio = Math.min(window.devicePixelRatio, 1.75)
    renderer.setPixelRatio(ratio)
    host.appendChild(renderer.domElement)

    const start = vortexRef.current
    const uniforms = {
      uRotation: { value: new THREE.Matrix3() },
      uCenter: { value: new THREE.Vector3() },
      uResolution: { value: new THREE.Vector2(1, 1) },
      uSpin: { value: 0 },
      uStretch: { value: 1 },
      uBase: { value: cssColor(start.base, new THREE.Color()) },
      uAccent: { value: cssColor(start.accent, new THREE.Color()) },
      uPlanet: { value: new THREE.Vector3() },
      uOpacity: { value: 0 }
    }

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(50, 1, 10, 6000)
    camera.position.z = CAMERA_DISTANCE

    // x runs along the arc (0 to 1), y across it (-1 to 1)
    const strip = new THREE.PlaneGeometry(1, 2, ARC_SEGMENTS, 1)
    strip.translate(0.5, 0, 0)
    const quad = new THREE.PlaneGeometry(2, 2)

    const layers = [
      {
        geometry: makeInstances(strip, ARC_COUNT, 'arc'),
        vertexShader: arcVertex,
        fragmentShader: arcFragment
      },
      {
        geometry: makeInstances(quad, PIXEL_COUNT, 'pixel'),
        vertexShader: pixelVertex,
        fragmentShader: pixelFragment
      }
    ].map(({ geometry, vertexShader, fragmentShader }) => {
      const material = new THREE.ShaderMaterial({
        uniforms,
        vertexShader,
        fragmentShader,
        transparent: true,
        depthTest: false,
        depthWrite: false,
        side: THREE.DoubleSide
      })
      const mesh = new THREE.Mesh(geometry, material)
      mesh.frustumCulled = false
      scene.add(mesh)
      return { geometry, material }
    })

    const resize = () => {
      const { clientWidth: width, clientHeight: height } = host
      renderer.setSize(width, height)
      // At z = 0, one world unit is one CSS pixel
      camera.aspect = width / height
      camera.fov = THREE.MathUtils.radToDeg(
        2 * Math.atan(height / 2 / CAMERA_DISTANCE)
      )
      camera.updateProjectionMatrix()
      uniforms.uResolution.value.set(width, height)
    }
    resize()
    window.addEventListener('resize', resize)

    const pointer = { x: 0, y: 0 }
    const onPointerMove = (event: PointerEvent) => {
      pointer.x = (event.clientX / window.innerWidth) * 2 - 1
      pointer.y = (event.clientY / window.innerHeight) * 2 - 1
    }
    window.addEventListener('pointermove', onPointerMove)

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const smallScreen = window.matchMedia('(max-width: 1023px)')
    const look = { tilt: start.tilt, x: 0, y: 0 }
    const target = new THREE.Color()
    const euler = new THREE.Euler()
    const matrix = new THREE.Matrix4()
    let last = performance.now()

    renderer.setAnimationLoop(() => {
      const now = performance.now()
      const delta = Math.min((now - last) / 1000, 0.05)
      last = now
      const vortex = vortexRef.current
      const still = reducedMotion.matches
      const ease = 1 - Math.exp(-delta * 4)

      vortexSignal.burst *= Math.exp(-delta * 2.6)
      const burst = still ? 0 : vortexSignal.burst
      uniforms.uSpin.value += still ? 0 : delta * (0.11 + burst * 1.5)
      uniforms.uStretch.value = 1 + burst * 1.1

      look.tilt += (vortex.tilt - look.tilt) * ease
      look.x += ((still ? 0 : pointer.x) - look.x) * ease * 0.6
      look.y += ((still ? 0 : pointer.y) - look.y) * ease * 0.6
      euler.set(
        THREE.MathUtils.degToRad(-look.tilt + look.y * 7),
        THREE.MathUtils.degToRad(look.x * 9),
        THREE.MathUtils.degToRad(-16),
        'ZYX'
      )
      uniforms.uRotation.value.setFromMatrix4(
        matrix.makeRotationFromEuler(euler)
      )

      uniforms.uBase.value.lerp(cssColor(vortex.base, target), ease)
      uniforms.uAccent.value.lerp(
        cssColor(vortexSignal.accent ?? vortex.accent, target),
        ease
      )
      uniforms.uOpacity.value +=
        (vortex.opacity - uniforms.uOpacity.value) * ease

      // The planet moves with CSS transitions, so follow its real position
      const planet = planetRef.current?.getBoundingClientRect()
      if (planet) {
        const { x: width, y: height } = uniforms.uResolution.value
        const x = planet.left + planet.width / 2
        const y = planet.top + planet.height / 2
        const isHidden = vortex.planetHiddenOnSmall && smallScreen.matches
        uniforms.uCenter.value.set(x - width / 2, height / 2 - y, 0)
        uniforms.uPlanet.value.set(
          x * ratio,
          (height - y) * ratio,
          isHidden ? 0 : (planet.width / 2) * ratio
        )
      }
      renderer.render(scene, camera)
    })

    return () => {
      renderer.setAnimationLoop(null)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onPointerMove)
      layers.forEach(({ geometry, material }) => {
        geometry.dispose()
        material.dispose()
      })
      strip.dispose()
      quad.dispose()
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [planetRef])

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0"
    />
  )
}
