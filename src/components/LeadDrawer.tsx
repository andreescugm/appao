import { Trash2, Trophy } from 'lucide-react'
import { nextActionLabels, priorityLabels, sourceLabels } from '../data/options'
import { statusMeta, statusOrder } from '../data/statusMeta'
import type { Lead, LeadPriority, LeadStatus, NextActionType } from '../types'
import { formatDateEs, relativeDateLabel } from '../utils/dates'
import { shouldRecommendReminder } from '../utils/leadLogic'

type Props = {
  lead: Lead | null
  onClose: () => void
  onStatus: (status: LeadStatus) => void
  onPriority: (priority: LeadPriority) => void
  onReminder: (date: string | undefined, nextAction: NextActionType) => void
  onCompleteReminder: () => void
  onPostpone: (days: number) => void
  onSummary: () => void
  onDelete: () => void
}

const priorities: LeadPriority[] = ['low', 'normal', 'high', 'urgent']
const actions = Object.keys(nextActionLabels) as NextActionType[]

export function LeadDrawer({ lead, onClose, onStatus, onPriority, onReminder, onCompleteReminder, onPostpone, onSummary, onDelete }: Props) {
  if (!lead) return null

  const reminderWarning = shouldRecommendReminder(lead.status) && !lead.reminderAt

  return (
    <aside className="lead-drawer" role="dialog" aria-modal="false" aria-labelledby="lead-title">
      <div className="drawer-head">
        <div>
          <p className="kicker">Ficha de lead</p>
          <h2 id="lead-title">{lead.name}</h2>
          <span className="status-pill" style={{ borderColor: statusMeta[lead.status].accentColor, color: statusMeta[lead.status].accentColor }}>
            {statusMeta[lead.status].label}
          </span>
        </div>
        <button className="icon-button" type="button" aria-label="Cerrar ficha" onClick={onClose}>×</button>
      </div>
      <div className="drawer-scroll">
        <section className="drawer-section">
          <h3>Contacto</h3>
          <p>{lead.phone || 'Sin telefono'}</p>
          <p>{lead.email || 'Sin email'}</p>
          <small>{sourceLabels[lead.source]} · {lead.originPage ?? 'Sin pagina de origen'}</small>
          <small>Consentimiento: {lead.consent ? 'Si' : 'No indicado'}</small>
        </section>
        <section className="drawer-section">
          <h3>Situacion</h3>
          <p>{lead.interest}</p>
          <blockquote>{lead.message || 'Sin mensaje original.'}</blockquote>
          <label>
            Estado
            <select value={lead.status} onChange={(event) => onStatus(event.target.value as LeadStatus)}>
              {statusOrder.map((status) => <option key={status} value={status}>{statusMeta[status].label}</option>)}
            </select>
          </label>
          <label>
            Prioridad
            <select value={lead.priority} onChange={(event) => onPriority(event.target.value as LeadPriority)}>
              {priorities.map((priority) => <option key={priority} value={priority}>{priorityLabels[priority]}</option>)}
            </select>
          </label>
        </section>
        <section className="drawer-section">
          <h3>Proxima accion</h3>
          {reminderWarning && <p className="warning-copy">Este estado requiere una proxima accion. Sin recordatorio, este lead puede perderse.</p>}
          <label>
            Accion
            <select defaultValue={lead.nextAction ?? 'none'} onChange={(event) => onReminder(lead.reminderAt, event.target.value as NextActionType)}>
              {actions.map((action) => <option key={action} value={action}>{nextActionLabels[action]}</option>)}
            </select>
          </label>
          <label>
            Recordatorio
            <input
              type="datetime-local"
              defaultValue={lead.reminderAt ? lead.reminderAt.slice(0, 16) : ''}
              onBlur={(event) => onReminder(event.target.value ? new Date(event.target.value).toISOString() : undefined, lead.nextAction ?? 'call')}
            />
          </label>
          <p className="reminder-chip">{relativeDateLabel(lead.reminderAt, lead.reminderDone)}</p>
          <div className="quick-actions">
            <button className="secondary-button" type="button" onClick={onCompleteReminder}>Completar</button>
            <button className="ghost-button" type="button" onClick={() => onPostpone(1)}>+1 dia</button>
            <button className="ghost-button" type="button" onClick={() => onPostpone(3)}>+3 dias</button>
            <button className="ghost-button" type="button" onClick={() => onPostpone(7)}>+1 semana</button>
          </div>
        </section>
        <section className="drawer-section">
          <h3>Fechas</h3>
          <p>Entrada: {formatDateEs(lead.createdAt)}</p>
          <p>Ultima actualizacion: {formatDateEs(lead.updatedAt)}</p>
          <p>Ultimo contacto: {formatDateEs(lead.lastContactAt)}</p>
        </section>
        <section className="drawer-section">
          <h3>Notas y resumenes</h3>
          <button className="secondary-button" type="button" onClick={onSummary}>Anadir resumen</button>
          {lead.notes.length === 0 && <p className="empty-state">Aun no hay notas internas.</p>}
          {lead.notes.map((note) => (
            <article className="note-card" key={note.id}>
              <strong>{note.type === 'call_summary' ? 'Resumen de llamada' : 'Nota interna'}</strong>
              <p>{note.content}</p>
              <small>{note.createdBy} · {formatDateEs(note.createdAt)}</small>
            </article>
          ))}
        </section>
        <section className="drawer-section">
          <h3>Historial automatico</h3>
          {lead.history.map((event) => (
            <article className="history-item" key={event.id}>
              <strong>{event.label}</strong>
              <p>{event.description}</p>
              <small>{event.createdBy} · {formatDateEs(event.createdAt)}</small>
            </article>
          ))}
        </section>
        <section className="drawer-section danger-zone">
          <h3>Acciones de cierre</h3>
          <div className="quick-actions">
            <button className="primary-button" type="button" onClick={() => onStatus('closed_won')}><Trophy size={16} />Cerrar ganado</button>
            <button className="ghost-button" type="button" onClick={() => onStatus('closed_final')}>Cerrar definitivo</button>
            <button className="danger-button" type="button" onClick={onDelete}><Trash2 size={16} />Eliminar</button>
          </div>
        </section>
      </div>
    </aside>
  )
}
