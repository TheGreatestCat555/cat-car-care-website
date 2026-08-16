import { catStates } from '../characters/cat/model'
import { qualityModes } from '../systems/contracts'

const areas = [
  ['Foreground', 'Customer-facing components and interaction states'],
  ['Backgrounds', 'Garage scenes and environmental presentation'],
  ['Cat', `${catStates.length} initial state contracts defined`],
  ['Rewards', 'UI and engine will be tested independently'],
  ['Performance', `${qualityModes.join(' / ')} quality contracts defined`],
] as const

export function LabPage() {
  return (
    <main className="lab-shell">
      <a href="/">← Back to Cat Car Care</a>
      <p className="eyebrow">Internal development surface</p>
      <h1>Cat Car Care Lab</h1>
      <p>
        Add a panel only when its real system exists. This index documents the
        stable testing areas without pretending unfinished features are ready.
      </p>
      <ul className="lab-index">
        {areas.map(([name, description]) => (
          <li key={name}>
            <strong>{name}</strong>
            <span>{description}</span>
          </li>
        ))}
      </ul>
    </main>
  )
}
