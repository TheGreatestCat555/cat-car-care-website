import type { EnvironmentSnapshot } from '../../systems/contracts'

export const catStates = [
  'SLEEPING',
  'IDLE',
  'WATCHING_CURSOR',
  'AVOIDING_WATER',
  'SNEEZING',
  'TRANSITIONING',
] as const

export type CatState = (typeof catStates)[number]

export interface CatContext {
  state: CatState
  environment: EnvironmentSnapshot
  cursorNearby: boolean
  busy: boolean
}

export type CatEvent =
  | { type: 'WAKE' }
  | { type: 'CURSOR_ENTERED' }
  | { type: 'CURSOR_LEFT' }
  | { type: 'WATER_DETECTED'; intensity: number }
  | { type: 'DUST_DETECTED'; intensity: number }
  | { type: 'ANIMATION_FINISHED' }

// Transition logic will be added with tests when the first real cat model exists.
