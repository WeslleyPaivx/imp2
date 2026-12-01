/**
 * Hero 3D provisório da Impermapel: uma folha de papel seda ondulando no ar,
 * com gotas d'água que caem, ficam em pé como pérolas e escorrem devagar
 * sem molhar o papel. Gira com o scroll (spinRef: 0 → 1).
 *
 * Para trocar pelo hero definitivo (modelo .glb ou vídeo), substitua este
 * componente no Hero.tsx mantendo as mesmas props.
 */
import { MutableRefObject, useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Environment, Lightformer } from '@react-three/drei'
import * as THREE from 'three'

type Props = {
  spinRef: MutableRefObject<number>
  onReady?: () => void
  active?: boolean
}

/* ---------- números da cena ---------- */
const SHEET = { w: 3.4, h: 2.3, segX: 84, segY: 58 }
const POSE = { rotX: -1.02, rotY: 0.12, rotZ: 0.32, y: -0.05 }
const SPIN = { turn: 0.55, tilt: 0.26 } // giro (rad·π) e quanto a folha "levanta" no scroll
const CAMERA = { fov: 30, z: 6.2 }
const DROPS = { max: 11, every: 1.5, life: 10, slide: 0.035 }

const lowPowerDevice = () => {
  if (typeof window === 'undefined') return false
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const coarse = window.matchMedia('(pointer: coarse)').matches
  const cores = navigator.hardwareConcurrency || 4
  return reduced || (coarse && cores <= 6)
}

/* ondulação da folha: mesma função para a malha e para as gotas */
function wave(x: number, y: number, t: number) {
  const hw = SHEET.w / 2
  let z = 0.11 * Math.sin(1.25 * x + 0.65 * t) + 0.07 * Math.sin(1.8 * y - 0.5 * t + 0.4 * x)
  z += 0.02 * Math.sin(3.1 * x + 2.2 * y + 0.9 * t)
  z -= 0.1 * ((x * x) / (hw * hw)) // leve arco
  const cx = Math.max(0, x - (hw - 0.75))
  const cy = Math.max(0, -y - (SHEET.h / 2 - 0.7))
  z += 0.55 * cx * cx * (0.6 + cy) // canto levantando, como papel solto
  return z
}

/* textura de fibra de papel feita em canvas (sem baixar nada) */
function makeFiberTexture() {
  const s = 512
  const c = document.createElement('canvas')
  c.width = c.height = s
  const g = c.getContext('2d')!
  g.fillStyle = '#ffffff'
  g.fillRect(0, 0, s, s)
  for (let i = 0; i < 5200; i++) {
    const x = Math.random() * s, y = Math.random() * s
    const a = Math.random() * Math.PI
    const l = 4 + Math.random() * 18
    g.strokeStyle = `rgba(120,112,90,${0.05 + Math.random() * 0.1})`
    g.lineWidth = 0.4 + Math.random() * 0.8
    g.beginPath()
    g.moveTo(x, y)
    g.quadraticCurveTo(x + Math.cos(a) * l * 0.5 + (Math.random() - 0.5) * 4, y + Math.sin(a) * l * 0.5, x + Math.cos(a) * l, y + Math.sin(a) * l)
    g.stroke()
  }
  for (let i = 0; i < 1400; i++) {
    g.fillStyle = `rgba(110,100,80,${Math.random() * 0.05})`
    g.fillRect(Math.random() * s, Math.random() * s, 1.5, 1.5)
  }
  const tex = new THREE.CanvasTexture(c)
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping
  tex.repeat.set(2.2, 1.5)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.anisotropy = 4
  return tex
}

type Drop = {
  x: number; y: number; r: number
  born: number // segundos
  fall: boolean
  seed: number
}

function Scene({ spinRef, onReady, lowPower }: Props & { lowPower: boolean }) {
  const group = useRef<THREE.Group>(null!)
  const sheet = useRef<THREE.Mesh>(null!)
  const dropMeshes = useRef<(THREE.Mesh | null)[]>([])
  const frames = useRef(0)
  const spin = useRef(0)
  const aspect = useThree((st) => st.size.width / st.size.height)
  const fit = aspect < 1 ? 0.8 : 1 // tela em pé (celular): folha um pouco menor

  const geo = useMemo(() => new THREE.PlaneGeometry(SHEET.w, SHEET.h, SHEET.segX, SHEET.segY), [])
  const base = useMemo(() => Float32Array.from(geo.attributes.position.array as Float32Array), [geo])
  const fiber = useMemo(() => makeFiberTexture(), [])

  const sheetMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: '#ffffff',
        map: fiber,
        bumpMap: fiber,
        bumpScale: 1.4,
        roughness: 0.72,
        sheen: 0.7,
        sheenRoughness: 0.75,
        sheenColor: new THREE.Color('#ffffff'),
        side: THREE.DoubleSide,
        envMapIntensity: 0.55,
      }),
    [fiber],
  )

  const dropMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: '#b3c4c7',
        roughness: 0.02,
        metalness: 0,
        clearcoat: 1,
        clearcoatRoughness: 0.01,
        transmission: lowPower ? 0 : 0.6,
        thickness: 0.5,
        ior: 1.33,
        transparent: true,
        opacity: lowPower ? 0.58 : 0.78,
        envMapIntensity: 3.2,
        specularIntensity: 1,
      }),
    [lowPower],
  )
  // sombra suave de cada gota sobre o papel
  const shadowTex = useMemo(() => {
    const c = document.createElement('canvas')
    c.width = c.height = 128
    const g = c.getContext('2d')!
    const grd = g.createRadialGradient(64, 64, 6, 64, 64, 62)
    grd.addColorStop(0, 'rgba(60,70,72,0.55)')
    grd.addColorStop(0.55, 'rgba(60,70,72,0.22)')
    grd.addColorStop(1, 'rgba(60,70,72,0)')
    g.fillStyle = grd
    g.fillRect(0, 0, 128, 128)
    return new THREE.CanvasTexture(c)
  }, [])
  const shadowMat = useMemo(
    () => new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false, toneMapped: false }),
    [shadowTex],
  )
  const shadowGeo = useMemo(() => new THREE.PlaneGeometry(1, 1), [])
  const shadowMeshes = useRef<(THREE.Mesh | null)[]>([])
  const dropGeo = useMemo(() => new THREE.SphereGeometry(1, 40, 28), [])

  // gotas iniciais já pousadas, para o primeiro quadro ficar bonito
  const drops = useRef<Drop[]>([])
  if (drops.current.length === 0) {
    const seedSpots: [number, number, number][] = [
      [-0.55, 0.25, 0.11], [0.35, -0.1, 0.085], [0.95, 0.42, 0.07], [-1.05, -0.35, 0.075], [0.05, 0.6, 0.06], [-0.2, -0.55, 0.095],
    ]
    seedSpots.forEach(([x, y, r], i) => drops.current.push({ x, y, r, born: -3 - i * 1.2, fall: false, seed: Math.random() * 10 }))
  }
  const lastSpawn = useRef(0)

  useEffect(() => () => { geo.dispose(); fiber.dispose(); sheetMat.dispose(); dropMat.dispose(); dropGeo.dispose(); shadowTex.dispose(); shadowMat.dispose(); shadowGeo.dispose() }, [geo, fiber, sheetMat, dropMat, dropGeo, shadowTex, shadowMat, shadowGeo])

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime
    const pos = geo.attributes.position as THREE.BufferAttribute
    const arr = pos.array as Float32Array
    for (let i = 0; i < arr.length; i += 3) arr[i + 2] = wave(base[i], base[i + 1], t)
    pos.needsUpdate = true
    geo.computeVertexNormals()

    // giro com o scroll, amortecido
    const target = spinRef.current
    spin.current += (target - spin.current) * Math.min(1, delta * 6)
    const p = spin.current
    const e = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2
    group.current.rotation.set(POSE.rotX + e * SPIN.tilt, POSE.rotY, POSE.rotZ + e * Math.PI * SPIN.turn)
    group.current.position.y = POSE.y + (aspect < 1 ? 0.42 : 0) + Math.sin(t * 0.5) * 0.03

    // nascem gotas novas
    if (t - lastSpawn.current > DROPS.every) {
      lastSpawn.current = t
      if (drops.current.length >= DROPS.max) drops.current.shift()
      drops.current.push({
        x: (Math.random() - 0.5) * (SHEET.w - 0.9),
        y: (Math.random() - 0.5) * (SHEET.h - 0.7),
        r: 0.055 + Math.random() * 0.06,
        born: t,
        fall: true,
        seed: Math.random() * 10,
      })
    }

    // posiciona as gotas sobre a folha
    for (let i = 0; i < DROPS.max; i++) {
      const m = dropMeshes.current[i]
      const sh = shadowMeshes.current[i]
      if (!m || !sh) continue
      const d = drops.current[i]
      if (!d) { m.visible = false; sh.visible = false; continue }
      const age = t - d.born
      if (age > DROPS.life + 1) { m.visible = false; sh.visible = false; continue }
      m.visible = true
      sh.visible = true

      // escorre devagar: a água não entra, só desliza
      const slideAge = Math.max(0, age - 0.8)
      const y = d.y - slideAge * DROPS.slide * (0.6 + (d.r - 0.05) * 6)
      const x = d.x + Math.sin(slideAge * 0.7 + d.seed) * 0.015
      const surf = wave(x, y, t)

      let sx = 1, sz = 0.62, lift = 0
      if (d.fall && age < 0.55) {
        const k = age / 0.55
        lift = (1 - k * k) * 1.1 // cai do alto
        sx = 0.82 * (0.35 + 0.65 * k); sz = 1.15 * (0.35 + 0.65 * k)
      } else if (d.fall && age < 1.0) {
        const k = (age - 0.55) / 0.45 // impacto: achata e volta como pérola
        const wob = Math.sin(k * Math.PI * 2.5) * (1 - k)
        sx = 1 + 0.32 * (1 - k) + wob * 0.08
        sz = 0.62 - 0.28 * (1 - k) - wob * 0.08
      }
      const fade = age > DROPS.life ? Math.max(0, 1 - (age - DROPS.life)) : 1
      const r = d.r * fade
      m.scale.set(r * sx, r * sx * 0.96, r * sz)
      m.position.set(x, y, surf + r * sz * 0.92 + lift)
      const near = Math.max(0, 1 - lift / 1.1)
      sh.position.set(x + r * 0.35, y - r * 0.45, surf + 0.004)
      sh.scale.setScalar(r * (1.1 + 1.5 * near * near) * sx)
      sh.visible = near > 0.35
    }

    frames.current++
    if (frames.current === 3) onReady?.()
  })

  return (
    <>
      <ambientLight intensity={0.85} color="#fffaf0" />
      <directionalLight position={[-3.5, 5, 4]} intensity={2.7} color="#fff7ea" />
      <pointLight position={[1.2, 2.2, 3.2]} intensity={6} distance={12} color="#ffffff" />
      <directionalLight position={[4, -1, 3]} intensity={0.25} color="#e8eef0" />
      <Environment resolution={256} frames={1}>
        <Lightformer form="rect" intensity={3} position={[0, 4, 3]} scale={[8, 2.5, 1]} />
        <Lightformer form="rect" intensity={1.6} position={[-5, 1, 2]} rotation-y={Math.PI / 2} scale={[4, 6, 1]} />
        <Lightformer form="circle" intensity={2.2} position={[3, 3, 4]} scale={1.6} />
        <Lightformer form="rect" intensity={0.7} color="#f3efe6" position={[0, -4, 0]} rotation-x={-Math.PI / 2} scale={[10, 10, 1]} />
      </Environment>

      <group ref={group} position={[0, POSE.y, 0]} scale={fit}>
        <mesh ref={sheet} geometry={geo} material={sheetMat} />
        {Array.from({ length: DROPS.max }).map((_, i) => (
          <mesh key={`s${i}`} ref={(m) => { shadowMeshes.current[i] = m }} geometry={shadowGeo} material={shadowMat} visible={false} renderOrder={1} />
        ))}
        {Array.from({ length: DROPS.max }).map((_, i) => (
          <mesh
            key={i}
            ref={(m) => { dropMeshes.current[i] = m }}
            geometry={dropGeo}
            material={dropMat}
            visible={false}
          />
        ))}
      </group>
    </>
  )
}

export default function PaperSheet3D({ spinRef, onReady, active = true }: Props) {
  const lowPower = useMemo(lowPowerDevice, [])
  return (
    <Canvas
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      dpr={lowPower ? [1, 1.25] : [1, 1.75]}
      camera={{ fov: CAMERA.fov, position: [0, 0, CAMERA.z] }}
      frameloop={active ? 'always' : 'never'}
      flat
      style={{ background: 'transparent' }}
    >
      <Scene spinRef={spinRef} onReady={onReady} lowPower={lowPower} />
    </Canvas>
  )
}
