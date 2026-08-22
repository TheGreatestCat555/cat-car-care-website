import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import * as THREE from 'three'
import type { IntroPhase } from '../../systems/contracts'
import { CatModel3D } from '../../characters/cat/CatModel3D'

interface WorkshopWorldProps { phase: IntroPhase }
const order: IntroPhase[] = ['DARK', 'LOGO', 'EYES', 'PARKING_LIGHTS', 'UNDERGLOW', 'GARAGE_LIGHTS', 'WALL_NEON', 'UI', 'READY']
const reached = (phase: IntroPhase, target: IntroPhase) => order.indexOf(phase) >= order.indexOf(target)

function AnimatedLights({ phase }: WorkshopWorldProps) {
  const parking = useRef<THREE.SpotLight>(null)
  const under = useRef<THREE.PointLight>(null)
  const overhead = useRef<THREE.SpotLight>(null)
  const fill = useRef<THREE.PointLight>(null)
  const neon = useRef<THREE.PointLight>(null)
  useFrame(() => {
    if (parking.current) parking.current.intensity = THREE.MathUtils.lerp(parking.current.intensity, reached(phase, 'PARKING_LIGHTS') ? 18 : 0, .055)
    if (under.current) under.current.intensity = THREE.MathUtils.lerp(under.current.intensity, reached(phase, 'UNDERGLOW') ? 14 : 0, .06)
    if (overhead.current) overhead.current.intensity = THREE.MathUtils.lerp(overhead.current.intensity, reached(phase, 'GARAGE_LIGHTS') ? 180 : 0, .035)
    if (fill.current) fill.current.intensity = THREE.MathUtils.lerp(fill.current.intensity, reached(phase, 'GARAGE_LIGHTS') ? 75 : 0, .035)
    if (neon.current) neon.current.intensity = THREE.MathUtils.lerp(neon.current.intensity, reached(phase, 'WALL_NEON') ? 11 : 0, .045)
  })
  return <>
    <spotLight ref={parking} position={[2.2, .05, 4.7]} color="#f5fff0" angle={.32} penumbra={.8} distance={10} castShadow />
    <pointLight ref={under} position={[2.1, -1.2, .3]} color="#72e34e" distance={7} decay={2.2} />
    <spotLight ref={overhead} position={[1, 5.5, 4]} color="#e8f1e6" angle={1.05} penumbra={.82} distance={18} decay={1.55} castShadow />
    <pointLight ref={fill} position={[-2.4, 2.4, 4]} color="#dfe9dc" distance={13} decay={1.7} />
    <pointLight ref={neon} position={[-4.4, 1.5, -2.4]} color="#78dd54" distance={7} decay={2} />
  </>
}

function Car({ phase }: WorkshopWorldProps) {
  const lit = reached(phase, 'PARKING_LIGHTS')
  const glow = reached(phase, 'UNDERGLOW')
  return <group position={[2.25, -.72, .1]} rotation={[0, -.08, 0]}>
    <mesh castShadow receiveShadow scale={[5.2, 1.05, 2.18]}>
      <sphereGeometry args={[.5, 40, 24]} />
      <meshPhysicalMaterial color="#102e24" metalness={.82} roughness={.2} clearcoat={1} clearcoatRoughness={.12} />
    </mesh>
    <mesh position={[-.15, .7, 0]} castShadow scale={[2.7, .72, 1.75]}>
      <sphereGeometry args={[.5, 32, 20]} />
      <meshPhysicalMaterial color="#10241f" metalness={.65} roughness={.18} clearcoat={1} />
    </mesh>
    {[-1, 1].map(z => <mesh key={z} position={[2.58, .08, z * .64]} rotation={[0, Math.PI / 2, 0]}>
      <circleGeometry args={[.17, 24]} />
      <meshStandardMaterial color="#efffe8" emissive="#efffe8" emissiveIntensity={lit ? 7 : 0} />
    </mesh>)}
    <mesh position={[0, -1.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[4.8, 2.3]} />
      <meshBasicMaterial color="#58e438" transparent opacity={glow ? .3 : 0} blending={THREE.AdditiveBlending} />
    </mesh>
  </group>
}

function GarageProps() {
  const bottleColors = ['#6e934f', '#cad2c8', '#7b8e72', '#343d38']
  return <>
    <group position={[-4.4, -.65, -1.35]}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[2.1, 1.5, 1.2]} />
        <meshStandardMaterial color="#151a17" roughness={.58} metalness={.3} />
      </mesh>
      {bottleColors.map((color, index) => <group key={color} position={[-.68 + index * .45, 1.02, 0]}>
        <mesh castShadow><cylinderGeometry args={[.13, .17, .62, 16]} /><meshStandardMaterial color={color} roughness={.4} /></mesh>
        <mesh position={[0, .37, 0]}><cylinderGeometry args={[.08, .1, .14, 12]} /><meshStandardMaterial color="#161a18" /></mesh>
      </group>)}
    </group>
    <group position={[5.2, .4, -2.5]}>
      {[0, 1, 2].map(i => <mesh key={i} castShadow position={[0, i * 1.15, 0]}><boxGeometry args={[1.6, .09, .72]} /><meshStandardMaterial color="#222825" metalness={.45} roughness={.5} /></mesh>)}
    </group>
  </>
}

export function WorkshopWorld({ phase }: WorkshopWorldProps) {
  const wallOn = reached(phase, 'WALL_NEON')
  const garageOn = reached(phase, 'GARAGE_LIGHTS')
  return <>
    <ambientLight intensity={.012} color="#6d786e" />
    <AnimatedLights phase={phase} />
    <mesh receiveShadow position={[0, -1.5, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[28, 24]} />
      <meshPhysicalMaterial color="#0a0d0c" roughness={.27} metalness={.22} />
    </mesh>
    <mesh receiveShadow position={[0, 2.8, -3.2]}>
      <planeGeometry args={[22, 10]} /><meshStandardMaterial color="#080b0a" roughness={.8} />
    </mesh>
    <Car phase={phase} />
    <GarageProps />
    <CatModel3D phase={phase} />
    {[-3.6, 0, 3.6].map(x => <mesh key={x} position={[x, 4.7, 1]} rotation={[Math.PI / 2, 0, 0]}>
      <planeGeometry args={[2.8, .12]} />
      <meshStandardMaterial color="#eef5e9" emissive="#eef5e9" emissiveIntensity={garageOn ? 5 : 0} />
    </mesh>)}
    <mesh position={[-3.55, 1.95, -3.05]}>
      <planeGeometry args={[3.2, 1.05]} /><meshStandardMaterial color="#071007" transparent opacity={wallOn ? .12 : .015} />
    </mesh>
  </>
}
