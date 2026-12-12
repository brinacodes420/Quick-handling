import type { ChecklistItemTemplate, PhaseKey } from '../types'

/**
 * Standard ramp turnaround milestones, grouped by phase. These follow the
 * common IATA Airport Handling Manual (AHM) / ISAGO turnaround sequence:
 * arrival prep -> on-blocks -> ground handling -> turnaround load -> departure.
 * Adjust wording/order to match your station's local procedures (SOPs) as needed.
 */
export const CHECKLIST_TEMPLATES: Record<PhaseKey, ChecklistItemTemplate[]> = {
  arrival: [
    { id: 'stand-clear', label: 'Stand clear, marked and free of FOD' },
    { id: 'gpu-staged', label: 'GPU positioned and tested' },
    { id: 'chocks-cones-staged', label: 'Chocks and safety cones staged' },
    { id: 'marshaller-briefed', label: 'Marshaller / wing-walkers briefed' },
    { id: 'ppe-check', label: 'PPE and hi-vis check complete' },
    { id: 'equipment-staged', label: 'Baggage carts / ULDs positioned at stand' },
  ],
  approach: [
    { id: 'marshalling-complete', label: 'Marshalling / follow-me to stop complete' },
    { id: 'engines-shutdown', label: 'Engine shutdown confirmed' },
    { id: 'beacon-off', label: 'Anti-collision beacon off confirmed' },
    { id: 'chocks-in', label: 'Chocks in' },
    { id: 'cones-placed', label: 'Safety cones placed around aircraft' },
    { id: 'gpu-connected', label: 'GPU connected' },
    { id: 'doors-opened', label: 'Doors opened (crew authorisation received)' },
    { id: 'steps-airbridge', label: 'Steps / airbridge positioned' },
  ],
  groundHandling: [
    { id: 'unload-started', label: 'Baggage / cargo unload started' },
    { id: 'unload-complete', label: 'Baggage / cargo unload complete' },
    { id: 'catering-offload', label: 'Catering offload / uplift complete' },
    { id: 'cabin-cleaning', label: 'Cabin cleaning complete' },
    { id: 'toilet-service', label: 'Toilet service complete' },
    { id: 'water-service', label: 'Potable water service complete' },
    { id: 'fueling-complete', label: 'Fueling complete', optional: true },
    { id: 'deicing-complete', label: 'De-icing / anti-icing complete', optional: true },
  ],
  turnaround: [
    { id: 'load-sheet-received', label: 'Load sheet / weight & balance received' },
    { id: 'special-load-coordinated', label: 'Special load coordinated (WCHR, UM, live animals)' },
    { id: 'baggage-loading-started', label: 'Baggage loading started' },
    { id: 'baggage-loading-complete', label: 'Baggage loading complete' },
    { id: 'cargo-loading-complete', label: 'Cargo loading complete' },
    { id: 'catering-loaded', label: 'Catering loaded' },
    { id: 'boarding-started', label: 'Passenger boarding started' },
    { id: 'boarding-complete', label: 'Passenger boarding complete' },
    { id: 'headcount-reconciled', label: 'Final headcount reconciled with load sheet' },
  ],
  departure: [
    { id: 'doors-closed', label: 'All doors closed and confirmed' },
    { id: 'gpu-disconnected', label: 'GPU disconnected' },
    { id: 'steps-removed', label: 'Steps / airbridge removed' },
    { id: 'final-paperwork', label: 'Final paperwork / dispatch release handed to crew' },
    { id: 'chocks-removed', label: 'Chocks removed' },
    { id: 'cones-removed', label: 'Safety cones removed' },
    { id: 'pushback-clearance', label: 'Pushback clearance received' },
    { id: 'pushback-complete', label: 'Pushback complete, all-clear signal given' },
  ],
}
