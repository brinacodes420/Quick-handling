import { CHECKLIST_TEMPLATES } from './checklists'
import { PHASE_ORDER } from '../types'
import type { Flight, PhaseChecklistState, PhaseKey } from '../types'

export function emptyChecklistState(phase: PhaseKey): PhaseChecklistState {
  const state: PhaseChecklistState = {}
  for (const item of CHECKLIST_TEMPLATES[phase]) {
    state[item.id] = { done: false, na: false, timestamp: null, note: '', initials: '' }
  }
  return state
}

export function emptyChecklist(): Record<PhaseKey, PhaseChecklistState> {
  const result = {} as Record<PhaseKey, PhaseChecklistState>
  for (const phase of PHASE_ORDER) {
    result[phase] = emptyChecklistState(phase)
  }
  return result
}

export function newFlightId(): string {
  return `flt_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`
}

export interface NewFlightInput {
  flightNumber: string
  aircraftReg: string
  aircraftType: string
  stand: string
  sta: string
  std: string
  origin: string
  destination: string
  paxBooked: number
}

export function createFlight(input: NewFlightInput): Flight {
  return {
    id: newFlightId(),
    flightNumber: input.flightNumber.trim().toUpperCase(),
    aircraftReg: input.aircraftReg.trim().toUpperCase(),
    aircraftType: input.aircraftType.trim(),
    stand: input.stand.trim(),
    sta: input.sta,
    std: input.std,
    origin: input.origin.trim().toUpperCase(),
    destination: input.destination.trim().toUpperCase(),
    status: 'active',
    currentPhase: 'arrival',
    checklist: emptyChecklist(),
    pax: {
      booked: input.paxBooked || 0,
      checkedIn: 0,
      boarded: 0,
      wheelchair: 0,
      infants: 0,
      unaccompaniedMinors: 0,
    },
    baggage: {
      checkedPieces: 0,
      loadedPieces: 0,
      offloadedPieces: 0,
      priorityPieces: 0,
      weightKg: null,
    },
    cargo: { pieces: 0, weightKg: null },
    generalNotes: '',
    createdAt: new Date().toISOString(),
    closedAt: null,
  }
}

export function phaseProgress(flight: Flight, phase: PhaseKey): { done: number; total: number } {
  const template = CHECKLIST_TEMPLATES[phase]
  const state = flight.checklist[phase]
  const done = template.filter((item) => state[item.id]?.done || state[item.id]?.na).length
  return { done, total: template.length }
}

export function flightOverallProgress(flight: Flight): { done: number; total: number } {
  let done = 0
  let total = 0
  for (const phase of PHASE_ORDER) {
    const p = phaseProgress(flight, phase)
    done += p.done
    total += p.total
  }
  return { done, total }
}
