import type { Flight } from '../types'
import { PHASE_LABELS } from '../types'
import { flightOverallProgress } from '../data/factory'

interface FlightListProps {
  flights: Flight[]
  onSelect: (id: string) => void
  onNewFlight: () => void
}

export function FlightList({ flights, onSelect, onNewFlight }: FlightListProps) {
  const active = flights.filter((f) => f.status === 'active')
  const closed = flights.filter((f) => f.status === 'closed')

  return (
    <div className="screen">
      <div className="section-heading">
        <h2>Today's flights</h2>
        <button className="btn btn--primary" onClick={onNewFlight}>
          + New flight
        </button>
      </div>

      {flights.length === 0 && (
        <div className="empty-state">
          No flights logged yet. Add the first flight on your stand to start the turnaround log.
        </div>
      )}

      {active.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {active.map((f) => (
            <FlightStrip key={f.id} flight={f} onClick={() => onSelect(f.id)} />
          ))}
        </div>
      )}

      {closed.length > 0 && (
        <div>
          <div className="section-heading" style={{ marginBottom: 8 }}>
            <h2 style={{ fontSize: 15, color: 'var(--text-400)' }}>Closed out</h2>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {closed.map((f) => (
              <FlightStrip key={f.id} flight={f} onClick={() => onSelect(f.id)} />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

function FlightStrip({ flight, onClick }: { flight: Flight; onClick: () => void }) {
  const progress = flightOverallProgress(flight)
  const strippedClass =
    flight.status === 'closed' ? 'flight-strip flight-strip--closed' : 'flight-strip flight-strip--active'

  return (
    <button className={strippedClass} onClick={onClick}>
      <div className="flight-strip__id">
        {flight.flightNumber}
        <div className="flight-strip__route">
          {flight.origin || '—'}–{flight.destination || '—'}
        </div>
      </div>
      <div className="flight-strip__main">
        <div className="flight-strip__meta">
          <span>{flight.aircraftType || flight.aircraftReg || 'Aircraft n/a'}</span>
          <span>Stand {flight.stand || '—'}</span>
          <span>
            STA {flight.sta || '—'} / STD {flight.std || '—'}
          </span>
        </div>
        <div className="flight-strip__phase">
          {flight.status === 'closed' ? 'Closed out' : PHASE_LABELS[flight.currentPhase]}
        </div>
      </div>
      <div className="flight-strip__progress">
        {progress.done}/{progress.total}
      </div>
    </button>
  )
}
