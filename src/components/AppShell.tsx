import { LayoutDashboard, LogOut, PanelRight, Sparkles, SquareKanban, Timer, UserPlus } from 'lucide-react'
import type { AppNotification, User, ViewKey } from '../types'
import { NotificationPanel } from './NotificationPanel'

type Props = {
  user: User
  view: ViewKey
  unreadCount: number
  notifications: AppNotification[]
  notificationOpen: boolean
  onView: (view: ViewKey) => void
  onLogout: () => void
  onToggleNotifications: () => void
  onOpenLead: (leadId: string) => void
  onReadNotification: (id: string) => void
  onReadAll: () => void
  onClearNotifications: () => void
}

const navItems: { key: ViewKey; label: string; icon: React.ReactNode }[] = [
  { key: 'dashboard', label: 'Centro', icon: <LayoutDashboard size={17} /> },
  { key: 'kanban', label: 'Kanban', icon: <SquareKanban size={17} /> },
  { key: 'capture', label: 'Captura', icon: <UserPlus size={17} /> },
  { key: 'reminders', label: 'Recordatorios', icon: <Timer size={17} /> },
  { key: 'demo', label: 'Demo', icon: <Sparkles size={17} /> },
]

export function AppShell({ user, view, unreadCount, notifications, notificationOpen, onView, onLogout, onToggleNotifications, onOpenLead, onReadNotification, onReadAll, onClearNotifications }: Props) {
  return (
    <header className="app-topbar">
      <div className="brand-block">
        <p className="brand-name">ANDREESCU OAKMONT</p>
        <span>CRM interno de captacion y seguimiento</span>
      </div>
      <nav className="main-nav" aria-label="Vistas principales">
        {navItems.map((item) => (
          <button className={view === item.key ? 'active' : ''} key={item.key} type="button" onClick={() => onView(item.key)}>
            {item.icon}
            {item.label}
          </button>
        ))}
      </nav>
      <div className="topbar-actions">
        <NotificationPanel
          open={notificationOpen}
          notifications={notifications}
          unreadCount={unreadCount}
          onToggle={onToggleNotifications}
          onOpenLead={onOpenLead}
          onRead={onReadNotification}
          onReadAll={onReadAll}
          onClear={onClearNotifications}
        />
        <div className="user-chip"><PanelRight size={15} />{user.name}</div>
        <button className="icon-button" type="button" aria-label="Cerrar sesion" onClick={onLogout}><LogOut size={18} /></button>
      </div>
    </header>
  )
}
