import type { Flight, PhaseKey } from '../types'
import { PHASE_LABELS, PHASE_ORDER } from '../types'
import { phaseProgress } from '../data/factory'

interface PhaseTrackProps {
  flight: Flight
  selectedPhase: PhaseKey
  onSelectPhase: (phase: PhaseKey) => void
}

export function PhaseTrack({ flight, selectedPhase, onSelectPhase }: PhaseTrackProps) {
  return (
    <div className="phase-track">
      {PHASE_ORDER.map((phase) => {
        const progress = phaseProgress(flight, phase)
        const complete = progress.total > 0 && progress.done === progress.total
        const isCurrent = phase === selectedPhase
        const className = [
          'phase-track__step',
          isCurrent ? 'phase-track__step--current' : '',
          complete && !isCurrent ? 'phase-track__step--complete' : '',
        ]
          .filter(Boolean)
          .join(' ')

        return (
          <button key={phase} className={className} onClick={() => onSelectPhase(phase)}>
            <strong>{PHASE_LABELS[phase]}</strong>
            <span className="phase-track__count">
              {progress.done}/{progress.total}
            </span>
          </button>
        )
      })}
    </div>
  )
}
