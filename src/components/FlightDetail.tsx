import { useState } from 'react'
import type { BaggageData, CargoData, ChecklistItemState, Flight, PaxData, PhaseKey } from '../types'
import { PhaseTrack } from './PhaseTrack'
import { ChecklistPanel } from './ChecklistPanel'
import { PaxBaggagePanel } from './PaxBaggagePanel'
import { flightOverallProgress } from '../data/factory'

interface FlightDetailProps {
  flight: Flight
  agentInitials: string
  onBack: () => void
  onUpdate: (updater: (flight: Flight) => Flight) => void
  onCloseFlight: () => void
  onDeleteFlight: () => void
}

type Tab = 'checklist' | 'manifest' | 'notes'

export function FlightDetail({ flight, agentInitials, onBack, onUpdate, onCloseFlight, onDeleteFlight }: FlightDetailProps) {
  const [phase, setPhase] = useState<PhaseKey>(flight.currentPhase)
  const [tab, setTab] = useState<Tab>('checklist')

  const progress = flightOverallProgress(flight)
  const isComplete = progress.total > 0 && progress.done === progress.total

  function updateChecklistItem(itemId: string, patch: Partial<ChecklistItemState>) {
    onUpdate((f) => ({
      ...f,
      currentPhase: phase,
      checklist: {
        ...f.checklist,
        [phase]: {
          ...f.checklist[phase],
          [itemId]: { ...f.checklist[phase][itemId], ...patch },
        },
      },
    }))
  }

  function updatePax(patch: Partial<PaxData>) {
    onUpdate((f) => ({ ...f, pax: { ...f.pax, ...patch } }))
  }
  function updateBaggage(patch: Partial<BaggageData>) {
    onUpdate((f) => ({ ...f, baggage: { ...f.baggage, ...patch } }))
  }
  function updateCargo(patch: Partial<CargoData>) {
    onUpdate((f) => ({ ...f, cargo: { ...f.cargo, ...patch } }))
  }
  function updateNotes(notes: string) {
    onUpdate((f) => ({ ...f, generalNotes: notes }))
  }

  function exportLog() {
    const blob = new Blob([JSON.stringify(flight, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${flight.flightNumber || 'flight'}-ramp-log.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="screen">
      <button className="btn btn--ghost" style={{ alignSelf: 'flex-start', padding: '4px 0' }} onClick={onBack}>
        ‹ All flights
      </button>

      <div className="detail-header">
        <div>
          <div className="detail-header__title">{flight.flightNumber}</div>
          <div className="detail-header__sub">
            {flight.aircraftType} {flight.aircraftReg && `· ${flight.aircraftReg}`} · Stand {flight.stand || '—'}
          </div>
        </div>
        <span className={`status-pill ${flight.status === 'active' ? 'status-pill--active' : 'status-pill--closed'}`}>
          {flight.status === 'active' ? 'Active' : 'Closed'}
        </span>
      </div>

      <PhaseTrack flight={flight} selectedPhase={phase} onSelectPhase={setPhase} />

      <div style={{ display: 'flex', gap: 6 }}>
        {(['checklist', 'manifest', 'notes'] as Tab[]).map((t) => (
          <button
            key={t}
            className="btn"
            style={{
              flex: 1,
              background: tab === t ? 'var(--panel-700)' : 'var(--panel-800)',
              borderColor: tab === t ? 'var(--text-400)' : 'var(--border-600)',
              textTransform: 'capitalize',
            }}
            onClick={() => setTab(t)}
          >
            {t}
          </button>
        ))}
      </div>

      {tab === 'checklist' && (
        <ChecklistPanel
          phase={phase}
          state={flight.checklist[phase]}
          agentInitials={agentInitials}
          onUpdateItem={updateChecklistItem}
        />
      )}

      {tab === 'manifest' && (
        <PaxBaggagePanel
          pax={flight.pax}
          baggage={flight.baggage}
          cargo={flight.cargo}
          onUpdatePax={updatePax}
          onUpdateBaggage={updateBaggage}
          onUpdateCargo={updateCargo}
        />
      )}

      {tab === 'notes' && (
        <div className="notes-field">
          <label htmlFor="generalNotes">General remarks / irregularities</label>
          <textarea
            id="generalNotes"
            value={flight.generalNotes}
            onChange={(e) => updateNotes(e.target.value)}
            placeholder="Delays, damage, discrepancies, anything worth flagging..."
          />
        </div>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 8 }}>
        {flight.status === 'active' ? (
          <button className="btn btn--primary btn--block" onClick={onCloseFlight} disabled={!isComplete}>
            {isComplete ? 'Close out flight' : `Close out flight (${progress.done}/${progress.total} complete)`}
          </button>
        ) : (
          <div className="empty-state" style={{ padding: 14 }}>
            Closed out{flight.closedAt ? ` at ${new Date(flight.closedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}` : ''}.
          </div>
        )}
        <div style={{ display: 'flex', gap: 8 }}>
          <button className="btn" style={{ flex: 1 }} onClick={exportLog}>
            Export log (JSON)
          </button>
          <button className="btn btn--danger" style={{ flex: 1 }} onClick={onDeleteFlight}>
            Delete flight
          </button>
        </div>
      </div>
    </div>
  )
}
