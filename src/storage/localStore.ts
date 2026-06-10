import type { AppNotification, Lead, Session } from '../types'

const keys = {
  leads: 'ao-crm-leads',
  notifications: 'ao-crm-notifications',
  session: 'ao-crm-session',
}

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

function writeJson<T>(key: string, value: T) {
  localStorage.setItem(key, JSON.stringify(value))
}

// Aquí podrá sustituirse localStorage por Supabase/PostgreSQL en una fase posterior.
export const crmStorage = {
  loadLeads: () => readJson<Lead[]>(keys.leads, []),
  saveLeads: (leads: Lead[]) => writeJson(keys.leads, leads),
  createLead: (lead: Lead) => {
    const leads = crmStorage.loadLeads()
    crmStorage.saveLeads([lead, ...leads])
    return lead
  },
  updateLead: (lead: Lead) => {
    const leads = crmStorage.loadLeads().map((item) => (item.id === lead.id ? lead : item))
    crmStorage.saveLeads(leads)
    return lead
  },
  deleteLead: (leadId: string) => {
    crmStorage.saveLeads(crmStorage.loadLeads().filter((lead) => lead.id !== leadId))
  },
  loadNotifications: () => readJson<AppNotification[]>(keys.notifications, []),
  saveNotifications: (notifications: AppNotification[]) => writeJson(keys.notifications, notifications),
  markNotificationAsRead: (id: string) => {
    const notifications = crmStorage.loadNotifications().map((item) => (item.id === id ? { ...item, read: true } : item))
    crmStorage.saveNotifications(notifications)
  },
  loadSession: () => readJson<Session | null>(keys.session, null),
  saveSession: (session: Session) => writeJson(keys.session, session),
  clearSession: () => localStorage.removeItem(keys.session),
  resetDemo: () => {
    localStorage.removeItem(keys.leads)
    localStorage.removeItem(keys.notifications)
  },
}
