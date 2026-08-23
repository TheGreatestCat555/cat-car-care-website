import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import type { IntroPhase } from './systems/contracts'
import { WorkshopWorld } from './experience/background/WorkshopWorld'

interface WorkshopProps { phase: IntroPhase }

export function Workshop({ phase }: WorkshopProps) {
  return <div className="workshop workshop-3d" aria-hidden="true">
    <Canvas dpr={[1, 1.5]} camera={{ position: [0, 2.7, 11.8], fov: 43 }} gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }} onCreated={({ gl }) => { gl.toneMappingExposure = 1.25 }} shadows>
      <color attach="background" args={['#010202']} />
      <fog attach="fog" args={['#010202', 9, 24]} />
      <Suspense fallback={null}><WorkshopWorld phase={phase} /></Suspense>
    </Canvas>
    <div className="garage-neon-sign">CAT CAR CARE</div>
  </div>
}
