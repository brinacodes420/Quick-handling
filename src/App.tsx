import { useState } from 'react'
import type { Flight } from './types'
import { useLocalStorage } from './hooks/useLocalStorage'
import { createFlight, type NewFlightInput } from './data/factory'
import { Header } from './components/Header'
import { FlightList } from './components/FlightList'
import { FlightDetail } from './components/FlightDetail'
import { NewFlightModal } from './components/NewFlightModal'

export default function App() {
  const [flights, setFlights] = useLocalStorage<Flight[]>('qha-ramp-flights', [])
  const [agentInitials, setAgentInitials] = useLocalStorage<string>('qha-ramp-agent-initials', '')
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [showNewFlight, setShowNewFlight] = useState(false)

  const selectedFlight = flights.find((f) => f.id === selectedId) ?? null

  function handleCreateFlight(input: NewFlightInput) {
    const flight = createFlight(input)
    setFlights((prev) => [flight, ...prev])
    setShowNewFlight(false)
    setSelectedId(flight.id)
  }

  function handleUpdateFlight(id: string, updater: (flight: Flight) => Flight) {
    setFlights((prev) => prev.map((f) => (f.id === id ? updater(f) : f)))
  }

  function handleCloseFlight(id: string) {
    setFlights((prev) =>
      prev.map((f) => (f.id === id ? { ...f, status: 'closed', closedAt: new Date().toISOString() } : f))
    )
  }

  function handleDeleteFlight(id: string) {
    if (!window.confirm('Delete this flight and its full log? This cannot be undone.')) return
    setFlights((prev) => prev.filter((f) => f.id !== id))
    setSelectedId(null)
  }

  return (
    <div className="app">
      <Header agentInitials={agentInitials} onAgentInitialsChange={setAgentInitials} />

      {selectedFlight ? (
        <FlightDetail
          flight={selectedFlight}
          agentInitials={agentInitials}
          onBack={() => setSelectedId(null)}
          onUpdate={(updater) => handleUpdateFlight(selectedFlight.id, updater)}
          onCloseFlight={() => handleCloseFlight(selectedFlight.id)}
          onDeleteFlight={() => handleDeleteFlight(selectedFlight.id)}
        />
      ) : (
        <FlightList flights={flights} onSelect={setSelectedId} onNewFlight={() => setShowNewFlight(true)} />
      )}

      {showNewFlight && <NewFlightModal onCreate={handleCreateFlight} onClose={() => setShowNewFlight(false)} />}
    </div>
  )
}
