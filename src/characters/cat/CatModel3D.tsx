import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import * as THREE from 'three'
import type { IntroPhase } from '../../systems/contracts'

interface CatModel3DProps {
  phase: IntroPhase
  position?: [number, number, number]
  rotation?: [number, number, number]
  scale?: number
}

const phaseOrder: IntroPhase[] = ['DARK', 'LOGO', 'EYES', 'PARKING_LIGHTS', 'UNDERGLOW', 'GARAGE_LIGHTS', 'WALL_NEON', 'UI', 'READY']

export function CatModel3D({ phase, position = [-3.1, -.95, .7], rotation = [0, .3, 0], scale = .82 }: CatModel3DProps) {
  const eyes = useRef<THREE.Group>(null)
  const head = useRef<THREE.Group>(null)
  const awake = phaseOrder.indexOf(phase) >= phaseOrder.indexOf('EYES')

  useFrame(({ clock, pointer }) => {
    if (!eyes.current || !head.current) return
    const blinkCycle = (clock.elapsedTime - 3.8) % 5.8
    const blink = awake && blinkCycle > 0 && blinkCycle < .18 ? .08 : 1
    eyes.current.scale.y = THREE.MathUtils.lerp(eyes.current.scale.y, awake ? blink : .03, .22)
    head.current.rotation.y = THREE.MathUtils.lerp(head.current.rotation.y, awake ? pointer.x * .13 : 0, .025)
    head.current.rotation.x = THREE.MathUtils.lerp(head.current.rotation.x, awake ? -pointer.y * .06 : 0, .025)
  })

  return <group position={position} rotation={rotation} scale={scale}>
    <mesh castShadow position={[0, .62, 0]} scale={[.72, 1.08, .68]}>
      <sphereGeometry args={[1, 32, 24]} />
      <meshStandardMaterial color="#36393a" roughness={.92} />
    </mesh>
    <mesh castShadow position={[0, -.1, -.12]} scale={[.82, .72, 1.3]} rotation={[.08, 0, 0]}>
      <sphereGeometry args={[1, 32, 24]} />
      <meshStandardMaterial color="#303334" roughness={.95} />
    </mesh>
    <group ref={head} position={[0, 1.42, .12]}>
      <mesh castShadow scale={[.86, .72, .7]}>
        <sphereGeometry args={[1, 32, 24]} />
        <meshStandardMaterial color="#393c3d" roughness={.9} />
      </mesh>
      <mesh castShadow position={[-.48, .62, 0]} rotation={[0, 0, -.16]}>
        <coneGeometry args={[.38, 1.02, 4]} />
        <meshStandardMaterial color="#343738" roughness={.94} />
      </mesh>
      <mesh castShadow position={[.48, .62, 0]} rotation={[0, 0, .16]}>
        <coneGeometry args={[.38, 1.02, 4]} />
        <meshStandardMaterial color="#343738" roughness={.94} />
      </mesh>
      <mesh position={[0, -.05, .67]} scale={[.24, .17, .12]}>
        <sphereGeometry args={[1, 20, 12]} />
        <meshStandardMaterial color="#17191a" roughness={.65} />
      </mesh>
      <group ref={eyes} position={[0, .12, .64]}>
        {[-.32, .32].map(x => <group key={x} position={[x, 0, 0]}>
          <mesh scale={[.18, .12, .055]}>
            <sphereGeometry args={[1, 20, 12]} />
            <meshStandardMaterial color="#c7df8b" emissive="#a9d86b" emissiveIntensity={awake ? 2.8 : 0} roughness={.25} />
          </mesh>
          <mesh position={[0, 0, .055]} scale={[.026, .11, .02]}>
            <sphereGeometry args={[1, 12, 8]} /><meshBasicMaterial color="#050706" />
          </mesh>
        </group>)}
      </group>
    </group>
    {[-.42, .42].map(x => <mesh key={x} castShadow position={[x, -.72, .45]} scale={[.24, .78, .24]}>
      <capsuleGeometry args={[1, 1.2, 8, 16]} /><meshStandardMaterial color="#343738" roughness={.95} />
    </mesh>)}
    <mesh castShadow position={[.7, -.08, -1]} rotation={[1.18, .1, -.35]}>
      <torusGeometry args={[1.25, .22, 14, 42, 4.5]} />
      <meshStandardMaterial color="#303334" roughness={.96} />
    </mesh>
  </group>
}
