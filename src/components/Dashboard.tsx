import { ArrowRight } from 'lucide-react'
import { statusMeta } from '../data/statusMeta'
import type { Lead, ViewKey } from '../types'
import { formatDateEs, isOverdue, isToday, sortLeadsByPriorityAndDate } from '../utils/dates'

type Props = {
  leads: Lead[]
  onView: (view: ViewKey) => void
  onOpenLead: (leadId: string) => void
}

export function Dashboard({ leads, onView, onOpenLead }: Props) {
  const todayNew = leads.filter((lead) => isToday(lead.createdAt)).length
  const overdue = leads.filter((lead) => isOverdue(lead.reminderAt, lead.reminderDone))
  const todayReminders = leads.filter((lead) => isToday(lead.reminderAt) && !lead.reminderDone)
  const interested = leads.filter((lead) => lead.status === 'interested')
  const highly = leads.filter((lead) => lead.status === 'highly_receptive')
  const pending = leads.filter((lead) => lead.status === 'pending_review' || lead.status === 'pending_call')

  const insight = overdue.length > 0
    ? 'Hay seguimientos vencidos. Conviene resolverlos antes de abrir nuevos contactos.'
    : pending.length > 3
      ? 'Hay leads esperando primera accion. La prioridad es contacto inicial.'
      : interested.length + highly.length > 0
        ? 'Hay oportunidades activas. Conviene avanzar propuestas y cierres.'
        : 'No hay urgencias abiertas. El sistema esta limpio.'

  const metrics = [
    ['Leads nuevos hoy', todayNew, 'Entrada reciente desde captacion.'],
    ['Pendientes de revisar', leads.filter((lead) => lead.status === 'pending_review').length, 'Requieren criterio interno.'],
    ['Pendientes de llamar', leads.filter((lead) => lead.status === 'pending_call').length, 'Contacto telefonico abierto.'],
    ['No responden', leads.filter((lead) => lead.status === 'no_response').length, 'Intentos sin conversacion.'],
    ['Seguimientos de hoy', todayReminders.length, 'Acciones previstas hoy.'],
    ['Recordatorios vencidos', overdue.length, 'Prioridad operativa inmediata.'],
    ['Interesados', interested.length, 'Oportunidades activas.'],
    ['Muy receptivos', highly.length, 'Cierre probable.'],
    ['Cerrados ganados', leads.filter((lead) => lead.status === 'closed_won').length, 'Conversion conseguida.'],
  ] as const

  return (
    <section className="view-page">
      <div className="page-heading">
        <p className="kicker">Centro de mando</p>
        <h1>Seguimiento operativo de leads, llamadas y proximas acciones.</h1>
      </div>
      <div className="metric-grid">
        {metrics.map(([label, value, description]) => (
          <article className="metric-card" key={label}>
            <strong>{value}</strong>
            <span>{label}</span>
            <p>{description}</p>
          </article>
        ))}
      </div>
      <div className="dashboard-grid">
        <article className="priority-panel">
          <p className="kicker">Prioridad de hoy</p>
          <h2>{insight}</h2>
          <button className="secondary-button" type="button" onClick={() => onView(overdue.length > 0 ? 'reminders' : 'kanban')}>
            Abrir prioridad <ArrowRight size={16} />
          </button>
        </article>
        <article className="movement-panel">
          <p className="kicker">Ultimos movimientos</p>
          {sortLeadsByPriorityAndDate(leads).slice(0, 5).map((lead) => (
            <button className="editorial-row" key={lead.id} type="button" onClick={() => onOpenLead(lead.id)}>
              <span>{lead.name}</span>
              <small>{statusMeta[lead.status].label} · {formatDateEs(lead.updatedAt)}</small>
            </button>
          ))}
        </article>
        <article className="movement-panel">
          <p className="kicker">Seguimientos criticos</p>
          {[...overdue, ...todayReminders].slice(0, 5).map((lead) => (
            <button className="editorial-row" key={lead.id} type="button" onClick={() => onOpenLead(lead.id)}>
              <span>{lead.name}</span>
              <small>{lead.interest} · {formatDateEs(lead.reminderAt)}</small>
            </button>
          ))}
          {overdue.length + todayReminders.length === 0 && <p className="empty-state">No hay seguimientos criticos abiertos.</p>}
        </article>
      </div>
    </section>
  )
}
