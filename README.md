# Quick Handling Aviation — Ramp Ops Log

A React + TypeScript app for logging ground handling turnarounds in real time:
Arrival prep → On-blocks (approach) → Ground handling → Turnaround → Departure.

## What it does

- Track multiple flights at once, each with its own checklist and manifest.
- Every checklist item captures a real timestamp the moment it's marked done
  (not typed in by hand), plus optional notes and initials.
- Passenger, baggage, and cargo counts per flight (booked/checked-in/boarded,
  wheelchair pax, unaccompanied minors, bag counts and weights).
- A general remarks field per flight for irregularities.
- Export any flight's full log as JSON.
- Everything is saved to the browser's local storage as you go — no backend,
  works offline once loaded.

## Checklist content

The five phases and their checklist items live in `src/data/checklists.ts`.
They follow the common IATA Airport Handling Manual (AHM) / ISAGO-style
turnaround sequence (chocks, GPU, marshalling, load sheet, headcount
reconciliation, etc.), but **you should edit this file to match Quick
Handling Aviation's actual station SOPs and any airline-specific or
regulator-specific requirements** — treat the shipped list as a solid
starting template, not a certified checklist.

## Getting started

Requires Node.js 18+.

```bash
npm install
npm run dev
```

Then open the printed local URL (typically http://localhost:5173).

To build a static production bundle:

```bash
npm run build
npm run preview
```

The build output in `dist/` can be hosted anywhere static files are served,
or wrapped in a tool like Capacitor if you want it packaged as a native
mobile app later.

## Project structure

```
src/
  types.ts                 Data model (Flight, checklist state, pax/baggage)
  data/checklists.ts        The per-phase checklist content — edit this
  data/factory.ts            Helpers to create flights and compute progress
  hooks/useLocalStorage.ts   Persistence
  components/
    Header.tsx               Company header + live clock + agent initials
    FlightList.tsx            Dashboard of active/closed flights
    NewFlightModal.tsx        Add-flight form
    FlightDetail.tsx          Single flight: tabs for checklist/manifest/notes
    PhaseTrack.tsx             The 5-phase progress track
    ChecklistPanel.tsx         Checklist items with timestamp capture
    PaxBaggagePanel.tsx        Pax/baggage/cargo manifest entry
```

## Notes on data & multi-user use

Data is stored per-device in `localStorage` (key `qha-ramp-flights`), so it's
built for one agent's phone or tablet. If you want several agents on
different devices to share the same live flight board, that needs a small
backend (or a service like Firebase/Supabase) to sync `flights` between
devices — happy to help wire that up if it turns out you need it.
