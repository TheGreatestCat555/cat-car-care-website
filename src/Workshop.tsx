import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import type { IntroPhase } from './systems/contracts'
import { WorkshopWorld } from './experience/background/WorkshopWorld'

interface WorkshopProps { phase: IntroPhase }

export function Workshop({ phase }: WorkshopProps) {
  return <div className="workshop workshop-3d" aria-hidden="true">
    <Canvas dpr={[1, 1.6]} camera={{ position: [0, 2.8, 11], fov: 42 }} gl={{ antialias: true, alpha: false }} onCreated={({ gl }) => { gl.toneMappingExposure = 1.35 }} shadows>
      <color attach="background" args={['#010202']} />
      <fog attach="fog" args={['#010202', 9, 24]} />
      <Suspense fallback={null}><WorkshopWorld phase={phase} /></Suspense>
    </Canvas>
    <div className="garage-neon-sign">CAT CAR CARE</div>
  </div>
}
