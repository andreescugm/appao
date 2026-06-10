import { nextActionLabels } from '../data/options'
import { statusMeta } from '../data/statusMeta'
import type { Lead } from '../types'
import { formatDateEs, isOverdue, isToday, isWithinNext7Days, relativeDateLabel, sortLeadsByPriorityAndDate } from '../utils/dates'
import { shouldRecommendReminder } from '../utils/leadLogic'

type Props = {
  leads: Lead[]
  onOpenLead: (leadId: string) => void
  onComplete: (leadId: string) => void
  onPostpone: (leadId: string, days: number) => void
}

function ReminderGroup({ title, leads, onOpenLead, onComplete, onPostpone }: Props & { title: string }) {
  return (
    <article className="reminder-group">
      <h2>{title}</h2>
      {leads.length === 0 && <p className="empty-state">Sin elementos en este bloque.</p>}
      {leads.map((lead) => (
        <section className="reminder-card" key={lead.id}>
          <button type="button" onClick={() => onOpenLead(lead.id)}>
            <strong>{lead.name}</strong>
            <span>{lead.interest}</span>
            <small>{statusMeta[lead.status].label} · {nextActionLabels[lead.nextAction ?? 'none']} · {formatDateEs(lead.reminderAt)}</small>
          </button>
          <em>{relativeDateLabel(lead.reminderAt, lead.reminderDone)}</em>
          <div className="quick-actions">
            <button className="secondary-button" type="button" onClick={() => onComplete(lead.id)}>Completar</button>
            <button className="ghost-button" type="button" onClick={() => onPostpone(lead.id, 1)}>+1 dia</button>
            <button className="ghost-button" type="button" onClick={() => onPostpone(lead.id, 3)}>+3 dias</button>
            <button className="ghost-button" type="button" onClick={() => onPostpone(lead.id, 7)}>+1 semana</button>
          </div>
        </section>
      ))}
    </article>
  )
}

export function RemindersView({ leads, onOpenLead, onComplete, onPostpone }: Props) {
  const active = leads.filter((lead) => !lead.reminderDone)
  const overdue = sortLeadsByPriorityAndDate(active.filter((lead) => isOverdue(lead.reminderAt, lead.reminderDone)))
  const today = sortLeadsByPriorityAndDate(active.filter((lead) => isToday(lead.reminderAt)))
  const next = sortLeadsByPriorityAndDate(active.filter((lead) => isWithinNext7Days(lead.reminderAt) && !isToday(lead.reminderAt)))
  const missing = sortLeadsByPriorityAndDate(leads.filter((lead) => shouldRecommendReminder(lead.status) && !lead.reminderAt))

  return (
    <section className="view-page">
      <div className="page-heading">
        <p className="kicker">Recordatorios</p>
        <h1>Prioridad: resolver los seguimientos vencidos.</h1>
      </div>
      <div className="reminder-grid">
        <ReminderGroup title="Vencidos" leads={overdue} onOpenLead={onOpenLead} onComplete={onComplete} onPostpone={onPostpone} />
        <ReminderGroup title="Hoy" leads={today} onOpenLead={onOpenLead} onComplete={onComplete} onPostpone={onPostpone} />
        <ReminderGroup title="Proximos 7 dias" leads={next} onOpenLead={onOpenLead} onComplete={onComplete} onPostpone={onPostpone} />
        <ReminderGroup title="Sin fecha recomendada" leads={missing} onOpenLead={onOpenLead} onComplete={onComplete} onPostpone={onPostpone} />
      </div>
    </section>
  )
}
