import { useState, type FormEvent } from 'react'
import type { NewFlightInput } from '../data/factory'

interface NewFlightModalProps {
  onCreate: (input: NewFlightInput) => void
  onClose: () => void
}

const initialState: NewFlightInput = {
  flightNumber: '',
  aircraftReg: '',
  aircraftType: '',
  stand: '',
  sta: '',
  std: '',
  origin: '',
  destination: '',
  paxBooked: 0,
}

export function NewFlightModal({ onCreate, onClose }: NewFlightModalProps) {
  const [form, setForm] = useState<NewFlightInput>(initialState)

  function set<K extends keyof NewFlightInput>(key: K, value: NewFlightInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }))
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (!form.flightNumber.trim()) return
    onCreate(form)
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h3 className="modal__title">New flight</h3>
        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-field">
              <label htmlFor="flightNumber">Flight number</label>
              <input
                id="flightNumber"
                autoFocus
                value={form.flightNumber}
                onChange={(e) => set('flightNumber', e.target.value)}
                placeholder="QH1423"
                required
              />
            </div>
            <div className="form-field">
              <label htmlFor="stand">Stand / gate</label>
              <input id="stand" value={form.stand} onChange={(e) => set('stand', e.target.value)} placeholder="24B" />
            </div>
            <div className="form-field">
              <label htmlFor="aircraftReg">Aircraft registration</label>
              <input
                id="aircraftReg"
                value={form.aircraftReg}
                onChange={(e) => set('aircraftReg', e.target.value)}
                placeholder="9H-ABC"
              />
            </div>
            <div className="form-field">
              <label htmlFor="aircraftType">Aircraft type</label>
              <input
                id="aircraftType"
                value={form.aircraftType}
                onChange={(e) => set('aircraftType', e.target.value)}
                placeholder="A320"
              />
            </div>
            <div className="form-field">
              <label htmlFor="origin">Origin</label>
              <input id="origin" value={form.origin} onChange={(e) => set('origin', e.target.value)} placeholder="LHR" />
            </div>
            <div className="form-field">
              <label htmlFor="destination">Destination</label>
              <input
                id="destination"
                value={form.destination}
                onChange={(e) => set('destination', e.target.value)}
                placeholder="MLA"
              />
            </div>
            <div className="form-field">
              <label htmlFor="sta">Scheduled arrival</label>
              <input id="sta" type="time" value={form.sta} onChange={(e) => set('sta', e.target.value)} />
            </div>
            <div className="form-field">
              <label htmlFor="std">Scheduled departure</label>
              <input id="std" type="time" value={form.std} onChange={(e) => set('std', e.target.value)} />
            </div>
            <div className="form-field form-field--wide">
              <label htmlFor="paxBooked">Passengers booked</label>
              <input
                id="paxBooked"
                type="number"
                min={0}
                value={form.paxBooked || ''}
                onChange={(e) => set('paxBooked', Number(e.target.value) || 0)}
              />
            </div>
          </div>
          <div className="modal__actions">
            <button type="button" className="btn" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn--primary btn--block">
              Start turnaround log
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
