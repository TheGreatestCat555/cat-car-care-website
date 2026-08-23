import { useEffect, useState } from 'react'
import type { IntroPhase } from './contracts'

const sequence: Array<[IntroPhase, number]> = [
  ['LOGO', 80],
  ['EYES', 450],
  ['PARKING_LIGHTS', 950],
  ['UNDERGLOW', 1100],
  ['GARAGE_LIGHTS', 1400],
  ['WALL_NEON', 1750],
  ['UI', 2100],
  ['READY', 2450],
]

export function useIntroSequence() {
  const [phase, setPhase] = useState<IntroPhase>('DARK')
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setPhase('READY'); return }
    const timers = sequence.map(([nextPhase, delay]) => window.setTimeout(() => setPhase(nextPhase), delay))
    return () => timers.forEach(window.clearTimeout)
  }, [])
  return { phase }
}
