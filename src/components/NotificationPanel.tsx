import { Bell, CheckCheck, Trash2 } from 'lucide-react'
import type { AppNotification } from '../types'
import { formatDateEs } from '../utils/dates'

type Props = {
  open: boolean
  notifications: AppNotification[]
  unreadCount: number
  onToggle: () => void
  onOpenLead: (leadId: string) => void
  onRead: (id: string) => void
  onReadAll: () => void
  onClear: () => void
}

export function NotificationPanel({ open, notifications, unreadCount, onToggle, onOpenLead, onRead, onReadAll, onClear }: Props) {
  return (
    <div className="notification-wrap">
      <button className="icon-button" type="button" aria-label="Abrir notificaciones" onClick={onToggle}>
        <Bell size={18} />
        {unreadCount > 0 && <span className="bell-count">{unreadCount}</span>}
      </button>
      {open && (
        <aside className="notification-panel">
          <div className="panel-head">
            <div>
              <p className="kicker">Notificaciones</p>
              <h3>{unreadCount} no leidas</h3>
            </div>
            <div className="mini-actions">
              <button className="icon-button small" type="button" aria-label="Marcar todas como leidas" onClick={onReadAll}><CheckCheck size={16} /></button>
              <button className="icon-button small" type="button" aria-label="Limpiar notificaciones" onClick={onClear}><Trash2 size={16} /></button>
            </div>
          </div>
          <div className="notification-list">
            {notifications.length === 0 && <p className="empty-state">Sin avisos internos.</p>}
            {notifications.map((notification) => (
              <button
                className={`notification-item ${notification.read ? 'is-read' : ''}`}
                key={notification.id}
                type="button"
                onClick={() => {
                  onRead(notification.id)
                  if (notification.leadId) onOpenLead(notification.leadId)
                }}
              >
                <span>{notification.title}</span>
                <small>{notification.description}</small>
                <em>{formatDateEs(notification.createdAt)}</em>
              </button>
            ))}
          </div>
        </aside>
      )}
    </div>
  )
}
