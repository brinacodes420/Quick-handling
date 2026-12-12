export type PhaseKey =
  | 'arrival'
  | 'approach'
  | 'groundHandling'
  | 'turnaround'
  | 'departure'

export const PHASE_ORDER: PhaseKey[] = [
  'arrival',
  'approach',
  'groundHandling',
  'turnaround',
  'departure',
]

export const PHASE_LABELS: Record<PhaseKey, string> = {
  arrival: 'Arrival prep',
  approach: 'On-blocks',
  groundHandling: 'Ground handling',
  turnaround: 'Turnaround',
  departure: 'Departure',
}

export const PHASE_SUBLABELS: Record<PhaseKey, string> = {
  arrival: 'Before aircraft reaches stand',
  approach: 'Marshalling to chocks-in',
  groundHandling: 'Unload, service, catering, fuel',
  turnaround: 'Load, board, dispatch prep',
  departure: 'Doors to pushback',
}

export interface ChecklistItemTemplate {
  id: string
  label: string
  /** Item can be marked N/A instead of done (e.g. de-icing, fueling) */
  optional?: boolean
}

export interface ChecklistItemState {
  done: boolean
  na: boolean
  timestamp: string | null // ISO string, captured at the moment it's marked
  note: string
  initials: string
}

export type PhaseChecklistState = Record<string, ChecklistItemState>

export interface PaxData {
  booked: number
  checkedIn: number
  boarded: number
  wheelchair: number
  infants: number
  unaccompaniedMinors: number
}

export interface BaggageData {
  checkedPieces: number
  loadedPieces: number
  offloadedPieces: number
  priorityPieces: number
  weightKg: number | null
}

export interface CargoData {
  pieces: number
  weightKg: number | null
}

export type FlightStatus = 'scheduled' | 'active' | 'closed'

export interface Flight {
  id: string
  flightNumber: string
  aircraftReg: string
  aircraftType: string
  stand: string
  sta: string // scheduled time of arrival, HH:mm
  std: string // scheduled time of departure, HH:mm
  origin: string
  destination: string
  status: FlightStatus
  currentPhase: PhaseKey
  checklist: Record<PhaseKey, PhaseChecklistState>
  pax: PaxData
  baggage: BaggageData
  cargo: CargoData
  generalNotes: string
  createdAt: string
  closedAt: string | null
}
