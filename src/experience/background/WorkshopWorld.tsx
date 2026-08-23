import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import * as THREE from 'three'
import { CatModel3D } from '../../characters/cat/CatModel3D'
import type { IntroPhase } from '../../systems/contracts'

interface WorkshopWorldProps { phase: IntroPhase }
const order: IntroPhase[] = ['DARK', 'LOGO', 'EYES', 'PARKING_LIGHTS', 'UNDERGLOW', 'GARAGE_LIGHTS', 'WALL_NEON', 'UI', 'READY']
const reached = (phase: IntroPhase, target: IntroPhase) => order.indexOf(phase) >= order.indexOf(target)

function AnimatedLights({ phase }: WorkshopWorldProps) {
  const drls = [useRef<THREE.PointLight>(null), useRef<THREE.PointLight>(null)]
  const underglow = useRef<THREE.PointLight>(null)
  const overhead = useRef<THREE.SpotLight>(null)
  const workbench = useRef<THREE.PointLight>(null)
  const neon = useRef<THREE.PointLight>(null)
  useFrame(() => {
    const drl = reached(phase, 'PARKING_LIGHTS') ? 9 : 0
    drls.forEach(ref => { if (ref.current) ref.current.intensity = THREE.MathUtils.lerp(ref.current.intensity, drl, .09) })
    if (underglow.current) underglow.current.intensity = THREE.MathUtils.lerp(underglow.current.intensity, reached(phase, 'UNDERGLOW') ? 18 : 0, .075)
    if (overhead.current) overhead.current.intensity = THREE.MathUtils.lerp(overhead.current.intensity, reached(phase, 'GARAGE_LIGHTS') ? 105 : 0, .045)
    if (workbench.current) workbench.current.intensity = THREE.MathUtils.lerp(workbench.current.intensity, reached(phase, 'GARAGE_LIGHTS') ? 38 : 0, .045)
    if (neon.current) neon.current.intensity = THREE.MathUtils.lerp(neon.current.intensity, reached(phase, 'WALL_NEON') ? 12 : 0, .06)
  })
  return <>
    <pointLight ref={drls[0]} position={[1.05, -.2, 3.18]} color="#f3fff0" distance={5} decay={2.1} />
    <pointLight ref={drls[1]} position={[3.08, -.2, 2.92]} color="#f3fff0" distance={5} decay={2.1} />
    <pointLight ref={underglow} position={[2.05, -1.12, .35]} color="#62ed41" distance={7} decay={2.1} />
    <spotLight ref={overhead} position={[.5, 5.3, 2.2]} color="#e8f0e5" angle={.95} penumbra={.8} distance={18} decay={1.6} castShadow />
    <pointLight ref={workbench} position={[-4.3, 1.5, 1.7]} color="#d9e8d6" distance={8} decay={1.8} />
    <pointLight ref={neon} position={[-2.8, 2.1, -3.15]} color="#69e24c" distance={7} decay={2} />
  </>
}

function Wheel({ position }: { position: [number, number, number] }) {
  return <group position={position} rotation={[0, 0, Math.PI / 2]}>
    <mesh castShadow><cylinderGeometry args={[.54, .54, .34, 28]} /><meshStandardMaterial color="#050606" roughness={.88} /></mesh>
    <mesh position={[0, .18, 0]}><cylinderGeometry args={[.31, .31, .03, 18]} /><meshStandardMaterial color="#7c8581" metalness={.82} roughness={.22} /></mesh>
  </group>
}

function Car({ phase }: WorkshopWorldProps) {
  const lit = reached(phase, 'PARKING_LIGHTS')
  const glow = reached(phase, 'UNDERGLOW')
  return <group position={[2.05, -.34, .15]} rotation={[0, -.06, 0]}>
    <mesh castShadow receiveShadow position={[0, .08, 0]} scale={[1.58, .48, 3.12]}><sphereGeometry args={[1, 48, 28]} /><meshPhysicalMaterial color="#0b261e" metalness={.86} roughness={.17} clearcoat={1} clearcoatRoughness={.09} /></mesh>
    <mesh castShadow position={[0, .68, -.34]} scale={[1.3, .62, 1.68]}><sphereGeometry args={[1, 40, 24]} /><meshPhysicalMaterial color="#0b261e" metalness={.86} roughness={.17} clearcoat={1} clearcoatRoughness={.09} /></mesh>
    <mesh position={[0, .73, .55]} rotation={[-.22, 0, 0]} scale={[1.18, .45, .035]}><boxGeometry args={[1, 1, 1]} /><meshPhysicalMaterial color="#09100f" metalness={.25} roughness={.08} transmission={.08} /></mesh>
    <mesh position={[0, -.04, 3.03]} scale={[.9, .22, .08]}><boxGeometry args={[1, 1, 1]} /><meshStandardMaterial color="#050807" metalness={.55} roughness={.28} /></mesh>
    {[-1, 1].map(x => <group key={x} position={[x * .92, .02, 3.08]} rotation={[0, 0, x * .08]}><mesh scale={[.46, .14, .05]}><capsuleGeometry args={[1, 1.1, 8, 20]} /><meshStandardMaterial color="#eaffdf" emissive="#eaffdf" emissiveIntensity={lit ? 6 : 0} /></mesh></group>)}
    <Wheel position={[-1.36, -.48, 1.65]} /><Wheel position={[1.36, -.48, 1.65]} /><Wheel position={[-1.36, -.48, -1.65]} /><Wheel position={[1.36, -.48, -1.65]} />
    <mesh position={[0, -1.02, .05]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[3.3, 5.5]} /><meshBasicMaterial color="#58ed35" transparent opacity={glow ? .22 : 0} blending={THREE.AdditiveBlending} depthWrite={false} /></mesh>
  </group>
}

function CabinetAndProps() {
  const bottles = ['#e3e9df', '#6f9e54', '#cbd6ce', '#303b36', '#aab8ae']
  return <group position={[-4.35, -.55, -.65]}>
    <mesh castShadow receiveShadow><boxGeometry args={[2.35, 1.75, 1.25]} /><meshStandardMaterial color="#151b18" metalness={.38} roughness={.48} /></mesh>
    {[.28, -.24, -.72].map(y => <mesh key={y} position={[0, y, .64]}><boxGeometry args={[2.05, .04, .03]} /><meshStandardMaterial color="#626b66" metalness={.7} /></mesh>)}
    {bottles.map((color, i) => <group key={i} position={[-.88 + i * .44, 1.2, 0]}><mesh castShadow><cylinderGeometry args={[.12, .16, .66, 16]} /><meshStandardMaterial color={color} roughness={.4} /></mesh><mesh position={[0, .39, 0]}><cylinderGeometry args={[.07, .09, .16, 12]} /><meshStandardMaterial color="#0d100f" /></mesh></group>)}
  </group>
}

function Shelves() {
  return <group position={[5.05, .25, -2.28]}>
    {[-.7, .55, 1.8].map(y => <mesh key={y} castShadow position={[0, y, 0]}><boxGeometry args={[2.1, .1, .85]} /><meshStandardMaterial color="#252c29" metalness={.52} roughness={.42} /></mesh>)}
    {[-.92, .92].map(x => <mesh key={x} position={[x, .55, 0]}><boxGeometry args={[.09, 3.3, .75]} /><meshStandardMaterial color="#1d2320" metalness={.5} /></mesh>)}
    {[-.62, 0, .62].map((x, i) => <mesh key={x} castShadow position={[x, .96, .05]}><cylinderGeometry args={[.16, .2, .72, 14]} /><meshStandardMaterial color={['#677b6a', '#d5dbd5', '#49703f'][i]} /></mesh>)}
  </group>
}

function GarageShell() {
  return <>
    <mesh receiveShadow position={[0, -1.4, 0]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[20, 20]} /><meshPhysicalMaterial color="#0b0f0d" roughness={.3} metalness={.18} /></mesh>
    <mesh receiveShadow position={[0, 2.5, -3.4]}><planeGeometry args={[18, 8]} /><meshStandardMaterial color="#090d0b" roughness={.82} /></mesh>
    <mesh receiveShadow position={[-6.25, 2.1, 1]} rotation={[0, Math.PI / 2, 0]}><planeGeometry args={[9, 7]} /><meshStandardMaterial color="#0b0f0d" roughness={.8} /></mesh>
    <mesh receiveShadow position={[6.25, 2.1, 1]} rotation={[0, -Math.PI / 2, 0]}><planeGeometry args={[9, 7]} /><meshStandardMaterial color="#0b0f0d" roughness={.8} /></mesh>
    <mesh position={[0, 5.35, .4]} rotation={[Math.PI / 2, 0, 0]}><planeGeometry args={[14, 9]} /><meshStandardMaterial color="#060807" /></mesh>
    {[-4.8, -1.6, 1.6, 4.8].map(x => <mesh key={x} position={[x, 2.2, -3.32]}><boxGeometry args={[.08, 6.4, .12]} /><meshStandardMaterial color="#1d2420" metalness={.45} /></mesh>)}
    {[.1, 1.35, 2.6, 3.85].map(y => <mesh key={y} position={[2.4, y, -3.27]}><boxGeometry args={[6.7, .07, .1]} /><meshStandardMaterial color="#1d2420" metalness={.45} /></mesh>)}
  </>
}

export function WorkshopWorld({ phase }: WorkshopWorldProps) {
  const wallOn = reached(phase, 'WALL_NEON')
  const garageOn = reached(phase, 'GARAGE_LIGHTS')
  return <>
    <ambientLight intensity={garageOn ? .07 : .006} color="#7e8a80" />
    <AnimatedLights phase={phase} /><GarageShell /><Car phase={phase} /><CabinetAndProps /><Shelves />
    <CatModel3D phase={phase} position={[-4.35, 1.22, -.48]} rotation={[0, .22, 0]} scale={.48} />
    {[-3.2, 0, 3.2].map(x => <mesh key={x} position={[x, 5.18, .5]} rotation={[Math.PI / 2, 0, 0]}><planeGeometry args={[2.4, .16]} /><meshStandardMaterial color="#eef5e9" emissive="#eef5e9" emissiveIntensity={garageOn ? 4.5 : 0} /></mesh>)}
    <mesh position={[-2.8, 2.35, -3.28]}><planeGeometry args={[3.25, .82]} /><meshStandardMaterial color="#75e752" emissive="#75e752" emissiveIntensity={wallOn ? 3.6 : 0} transparent opacity={wallOn ? .68 : .025} /></mesh>
  </>
}
