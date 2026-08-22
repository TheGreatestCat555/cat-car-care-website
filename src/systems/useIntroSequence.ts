import { useEffect, useState } from 'react'
import type { IntroPhase } from './contracts'

const sequence: Array<[IntroPhase, number]> = [
  ['LOGO', 220],
  ['EYES', 1150],
  ['PARKING_LIGHTS', 2750],
  ['UNDERGLOW', 2950],
  ['GARAGE_LIGHTS', 3350],
  ['WALL_NEON', 3800],
  ['UI', 4800],
  ['READY', 5700],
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
