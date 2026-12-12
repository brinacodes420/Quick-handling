import { useState } from 'react'
import { CHECKLIST_TEMPLATES } from '../data/checklists'
import type { ChecklistItemState, PhaseKey } from '../types'
import { PHASE_SUBLABELS } from '../types'

interface ChecklistPanelProps {
  phase: PhaseKey
  state: Record<string, ChecklistItemState>
  agentInitials: string
  onUpdateItem: (itemId: string, patch: Partial<ChecklistItemState>) => void
}

function formatTime(iso: string | null): string {
  if (!iso) return ''
  const d = new Date(iso)
  return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false })
}

export function ChecklistPanel({ phase, state, agentInitials, onUpdateItem }: ChecklistPanelProps) {
  const template = CHECKLIST_TEMPLATES[phase]
  const [expanded, setExpanded] = useState<string | null>(null)

  function toggleDone(itemId: string) {
    const item = state[itemId]
    if (item.done) {
      onUpdateItem(itemId, { done: false, timestamp: null })
      return
    }
    onUpdateItem(itemId, {
      done: true,
      na: false,
      timestamp: new Date().toISOString(),
      initials: item.initials || agentInitials,
    })
  }

  function toggleNa(itemId: string) {
    const item = state[itemId]
    onUpdateItem(itemId, { na: !item.na, done: false, timestamp: null })
  }

  return (
    <div>
      <p style={{ color: 'var(--text-400)', fontSize: 12.5, margin: '0 0 10px' }}>{PHASE_SUBLABELS[phase]}</p>
      <div className="checklist">
        {template.map((item) => {
          const itemState = state[item.id]
          if (!itemState) return null
          const isExpanded = expanded === item.id
          const rowClass = [
            'checklist-item',
            itemState.done ? 'checklist-item--done' : '',
            itemState.na ? 'checklist-item--na' : '',
          ]
            .filter(Boolean)
            .join(' ')

          return (
            <div key={item.id} className={rowClass}>
              <button
                className="checklist-item__row"
                onClick={() => setExpanded(isExpanded ? null : item.id)}
              >
                <span
                  className="checklist-item__box"
                  role="checkbox"
                  aria-checked={itemState.done}
                  onClick={(e) => {
                    e.stopPropagation()
                    toggleDone(item.id)
                  }}
                >
                  {itemState.done ? '✓' : itemState.na ? '–' : ''}
                </span>
                <span className="checklist-item__label">{item.label}</span>
                {itemState.done && <span className="checklist-item__time">{formatTime(itemState.timestamp)}</span>}
              </button>

              {isExpanded && (
                <div className="checklist-item__detail">
                  <input
                    type="text"
                    placeholder="Note (optional)"
                    value={itemState.note}
                    onChange={(e) => onUpdateItem(item.id, { note: e.target.value })}
                  />
                  <input
                    type="text"
                    placeholder="Initials"
                    maxLength={4}
                    value={itemState.initials}
                    onChange={(e) => onUpdateItem(item.id, { initials: e.target.value.toUpperCase() })}
                    style={{ maxWidth: 90 }}
                  />
                  {item.optional && (
                    <button
                      type="button"
                      className="checklist-item__na-toggle"
                      onClick={() => toggleNa(item.id)}
                    >
                      {itemState.na ? 'Undo mark as N/A' : 'Mark as not applicable'}
                    </button>
                  )}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
