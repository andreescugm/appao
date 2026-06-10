import { Clock, GripVertical } from 'lucide-react'
import { priorityLabels, sourceLabels } from '../data/options'
import { statusMeta, statusOrder } from '../data/statusMeta'
import type { Lead, LeadStatus } from '../types'
import { formatShortDateEs, relativeDateLabel, sortLeadsByPriorityAndDate } from '../utils/dates'

type Props = {
  leads: Lead[]
  onMove: (leadId: string, status: LeadStatus) => void
  onOpenLead: (leadId: string) => void
  onSummary: (leadId: string) => void
}

export function Kanban({ leads, onMove, onOpenLead, onSummary }: Props) {
  const handleDrop = (event: React.DragEvent<HTMLElement>, status: LeadStatus) => {
    event.preventDefault()
    const leadId = event.dataTransfer.getData('text/plain')
    if (leadId) onMove(leadId, status)
  }

  return (
    <section className="view-page kanban-page">
      <div className="page-heading compact">
        <p className="kicker">Pipeline de leads</p>
        <h1>Arrastra cada oportunidad segun su estado real.</h1>
      </div>
      <div className="kanban-board" aria-label="Pipeline de leads">
        {statusOrder.map((status) => {
          const meta = statusMeta[status]
          const columnLeads = sortLeadsByPriorityAndDate(leads.filter((lead) => lead.status === status))
          return (
            <section
              className="kanban-column"
              key={status}
              onDragOver={(event) => event.preventDefault()}
              onDrop={(event) => handleDrop(event, status)}
            >
              <header>
                <span className="status-dot" style={{ background: meta.accentColor }} />
                <div>
                  <h2>{meta.columnTitle}</h2>
                  <p>{meta.columnDescription}</p>
                </div>
                <strong>{columnLeads.length}</strong>
              </header>
              <div className="kanban-stack">
                {columnLeads.length === 0 && <p className="empty-state">Sin leads en este estado.</p>}
                {columnLeads.map((lead) => (
                  <article
                    className="lead-card"
                    key={lead.id}
                    draggable
                    onDragStart={(event) => event.dataTransfer.setData('text/plain', lead.id)}
                    style={{ borderLeftColor: meta.accentColor }}
                  >
                    <button className="card-main" type="button" onClick={() => onOpenLead(lead.id)}>
                      <span className="drag-cue"><GripVertical size={16} /></span>
                      <h3>{lead.name}</h3>
                      <p>{lead.interest}</p>
                      <small>{lead.phone || lead.email}</small>
                    </button>
                    <div className="pill-row">
                      <span className="status-pill" style={{ borderColor: meta.accentColor, color: meta.accentColor }}>{meta.label}</span>
                      {lead.priority !== 'normal' && <span className={`priority-pill priority-${lead.priority}`}>{priorityLabels[lead.priority]}</span>}
                    </div>
                    <div className="card-meta">
                      <span>{sourceLabels[lead.source]}</span>
                      <span>Entrada {formatShortDateEs(lead.createdAt)}</span>
                    </div>
                    <div className={`reminder-chip ${relativeDateLabel(lead.reminderAt, lead.reminderDone).toLowerCase()}`}>
                      <Clock size={14} />{relativeDateLabel(lead.reminderAt, lead.reminderDone)}
                    </div>
                    <button className="text-button" type="button" onClick={() => onSummary(lead.id)}>Resumen</button>
                  </article>
                ))}
              </div>
            </section>
          )
        })}
      </div>
    </section>
  )
}
