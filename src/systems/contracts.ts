export const qualityModes = ['FULL', 'STANDARD', 'LITE'] as const
export type QualityMode = (typeof qualityModes)[number]

export const introPhases = [
  'DARK',
  'LOGO',
  'EYES',
  'PARKING_LIGHTS',
  'UNDERGLOW',
  'GARAGE_LIGHTS',
  'WALL_NEON',
  'UI',
  'READY',
] as const
export type IntroPhase = (typeof introPhases)[number]

export type SceneId =
  | 'home'
  | 'exterior-wash'
  | 'vacuum'
  | 'wet-cleaning'
  | 'polish-wax'
  | 'finished-car'

export interface EnvironmentSnapshot {
  activeScene: SceneId
  dustIntensity: number
  waterIntensity: number
  quality: QualityMode
  reducedMotion: boolean
}

export type ExperienceEvent =
  | { type: 'scene/changed'; scene: SceneId }
  | { type: 'quality/changed'; quality: QualityMode }
  | { type: 'environment/updated'; environment: EnvironmentSnapshot }

export function clampIntensity(value: number): number {
  return Math.min(1, Math.max(0, value))
}
