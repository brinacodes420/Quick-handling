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

