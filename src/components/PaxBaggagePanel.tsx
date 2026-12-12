import type { BaggageData, CargoData, PaxData } from '../types'

interface PaxBaggagePanelProps {
  pax: PaxData
  baggage: BaggageData
  cargo: CargoData
  onUpdatePax: (patch: Partial<PaxData>) => void
  onUpdateBaggage: (patch: Partial<BaggageData>) => void
  onUpdateCargo: (patch: Partial<CargoData>) => void
}

function NumberCell({
  label,
  value,
  onChange,
}: {
  label: string
  value: number
  onChange: (value: number) => void
}) {
  return (
    <div className="manifest__cell">
      <label>{label}</label>
      <input
        type="number"
        min={0}
        inputMode="numeric"
        value={value || ''}
        placeholder="0"
        onChange={(e) => onChange(Number(e.target.value) || 0)}
      />
    </div>
  )
}

export function PaxBaggagePanel({
  pax,
  baggage,
  cargo,
  onUpdatePax,
  onUpdateBaggage,
  onUpdateCargo,
}: PaxBaggagePanelProps) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div>
        <h3 style={{ fontSize: 13, color: 'var(--text-400)', margin: '0 0 8px', fontWeight: 500 }}>Passengers</h3>
        <div className="manifest">
          <NumberCell label="Booked" value={pax.booked} onChange={(v) => onUpdatePax({ booked: v })} />
          <NumberCell label="Checked in" value={pax.checkedIn} onChange={(v) => onUpdatePax({ checkedIn: v })} />
          <NumberCell label="Boarded" value={pax.boarded} onChange={(v) => onUpdatePax({ boarded: v })} />
          <NumberCell label="Wheelchair (WCHR)" value={pax.wheelchair} onChange={(v) => onUpdatePax({ wheelchair: v })} />
          <NumberCell label="Infants" value={pax.infants} onChange={(v) => onUpdatePax({ infants: v })} />
          <NumberCell
            label="Unaccompanied minors"
            value={pax.unaccompaniedMinors}
            onChange={(v) => onUpdatePax({ unaccompaniedMinors: v })}
          />
        </div>
      </div>

      <div>
        <h3 style={{ fontSize: 13, color: 'var(--text-400)', margin: '0 0 8px', fontWeight: 500 }}>Baggage</h3>
        <div className="manifest">
          <NumberCell
            label="Checked pieces"
            value={baggage.checkedPieces}
            onChange={(v) => onUpdateBaggage({ checkedPieces: v })}
          />
          <NumberCell
            label="Priority pieces"
            value={baggage.priorityPieces}
            onChange={(v) => onUpdateBaggage({ priorityPieces: v })}
          />
          <NumberCell
            label="Offloaded"
            value={baggage.offloadedPieces}
            onChange={(v) => onUpdateBaggage({ offloadedPieces: v })}
          />
          <NumberCell
            label="Loaded for departure"
            value={baggage.loadedPieces}
            onChange={(v) => onUpdateBaggage({ loadedPieces: v })}
          />
          <NumberCell
            label="Total weight (kg)"
            value={baggage.weightKg ?? 0}
            onChange={(v) => onUpdateBaggage({ weightKg: v || null })}
          />
        </div>
      </div>

      <div>
        <h3 style={{ fontSize: 13, color: 'var(--text-400)', margin: '0 0 8px', fontWeight: 500 }}>Cargo</h3>
        <div className="manifest">
          <NumberCell label="Pieces" value={cargo.pieces} onChange={(v) => onUpdateCargo({ pieces: v })} />
          <NumberCell
            label="Weight (kg)"
            value={cargo.weightKg ?? 0}
            onChange={(v) => onUpdateCargo({ weightKg: v || null })}
          />
        </div>
      </div>
    </div>
  )
}
