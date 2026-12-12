import { useEffect, useState } from 'react'

interface HeaderProps {
  agentInitials: string
  onAgentInitialsChange: (value: string) => void
}

function formatClock(date: Date): string {
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false })
}

export function Header({ agentInitials, onAgentInitialsChange }: HeaderProps) {
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000)
    return () => window.clearInterval(id)
  }, [])

  return (
    <header className="header">
      <div>
        <div className="header__wordmark">
          Quick <span>Handling</span> Aviation
        </div>
        <div className="header__sub">Ramp &amp; ground ops log</div>
      </div>
      <div>
        <div className="header__clock">{formatClock(now)} local</div>
        <div className="header__agent">
          <input
            type="text"
            placeholder="initials"
            maxLength={4}
            value={agentInitials}
            onChange={(e) => onAgentInitialsChange(e.target.value.toUpperCase())}
          />
        </div>
      </div>
    </header>
  )
}
