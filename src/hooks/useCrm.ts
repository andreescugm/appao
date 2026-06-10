import { useCallback, useMemo, useState } from 'react'
import { createDemoData } from '../data/demo'
import { statusMeta } from '../data/statusMeta'
import { crmStorage } from '../storage/localStore'
import type { AppNotification, Lead, LeadPriority, LeadStatus, NextActionType, Session, Toast } from '../types'
import { makeId, nowIso } from '../utils/dates'
import { addCallSummary, createHistory, createNotification, moveLeadToStatus } from '../utils/leadLogic'
import type { CallResult } from '../types'

export function useCrm() {
  const [session, setSession] = useState<Session | null>(() => crmStorage.loadSession())
  const [leads, setLeads] = useState<Lead[]>(() => crmStorage.loadLeads())
  const [notifications, setNotifications] = useState<AppNotification[]>(() => crmStorage.loadNotifications())
  const [toasts, setToasts] = useState<Toast[]>([])

  const user = session?.user ?? null

  const persistLeads = useCallback((next: Lead[]) => {
    setLeads(next)
    crmStorage.saveLeads(next)
  }, [])

  const persistNotifications = useCallback((next: AppNotification[]) => {
    setNotifications(next)
    crmStorage.saveNotifications(next)
  }, [])

  const pushToast = useCallback((message: string, tone: Toast['tone'] = 'info') => {
    const toast = { id: makeId('toast'), message, tone }
    setToasts((current) => [toast, ...current].slice(0, 4))
    window.setTimeout(() => setToasts((current) => current.filter((item) => item.id !== toast.id)), 3800)
  }, [])

  const addNotification = useCallback((notification: AppNotification) => {
    persistNotifications([notification, ...notifications])
  }, [notifications, persistNotifications])

  const login = useCallback((nextSession: Session) => {
    setSession(nextSession)
    crmStorage.saveSession(nextSession)
  }, [])

  const logout = useCallback(() => {
    crmStorage.clearSession()
    setSession(null)
    pushToast('Sesion cerrada.', 'info')
  }, [pushToast])

  const createLead = useCallback((input: Omit<Lead, 'id' | 'notes' | 'history' | 'createdAt' | 'updatedAt'>) => {
    if (!user) return
    const now = nowIso()
    const lead: Lead = {
      ...input,
      id: makeId('lead'),
      createdAt: now,
      updatedAt: now,
      notes: [],
      history: [createHistory('lead_created', 'Lead recibido desde formulario web', 'Nuevo lead recibido desde la web.', user)],
    }
    persistLeads([lead, ...leads])
    persistNotifications([
      createNotification('lead_created', 'Nuevo lead recibido desde la web', `${lead.name} queda en la columna Nuevo.`, lead.id),
      ...notifications,
    ])
    pushToast('Nuevo lead recibido desde la web.', 'success')
    return lead
  }, [leads, notifications, persistLeads, persistNotifications, pushToast, user])

  const updateLead = useCallback((lead: Lead, toast?: string) => {
    persistLeads(leads.map((item) => (item.id === lead.id ? lead : item)))
    if (toast) pushToast(toast, 'success')
  }, [leads, persistLeads, pushToast])

  const changeStatus = useCallback((leadId: string, status: LeadStatus) => {
    if (!user) return
    const lead = leads.find((item) => item.id === leadId)
    if (!lead || lead.status === status) return
    const nextLead = moveLeadToStatus(lead, status, user)
    persistLeads(leads.map((item) => (item.id === leadId ? nextLead : item)))
    const type = status === 'closed_won' || status === 'closed_final' ? 'lead_closed' : 'status_changed'
    persistNotifications([
      createNotification(type, 'Estado actualizado', `${lead.name} pasa a ${statusMeta[status].label}.`, lead.id),
      ...notifications,
    ])
    pushToast(`Lead movido a ${statusMeta[status].label}.`, 'success')
  }, [leads, notifications, persistLeads, persistNotifications, pushToast, user])

  const changePriority = useCallback((leadId: string, priority: LeadPriority) => {
    const lead = leads.find((item) => item.id === leadId)
    if (!lead) return
    updateLead({ ...lead, priority, updatedAt: nowIso() }, 'Prioridad actualizada.')
  }, [leads, updateLead])

  const saveCallSummary = useCallback((leadId: string, result: CallResult, content: string, nextAction: NextActionType, reminderAt: string | undefined, updateStatus: boolean) => {
    if (!user) return
    const lead = leads.find((item) => item.id === leadId)
    if (!lead) return
    const nextLead = addCallSummary(lead, user, result, content, nextAction, reminderAt, updateStatus)
    persistLeads(leads.map((item) => (item.id === leadId ? nextLead : item)))
    persistNotifications([createNotification('note_added', 'Resumen anadido', `${lead.name}: resumen de llamada guardado.`, lead.id), ...notifications])
    pushToast('Resumen anadido.', 'success')
  }, [leads, notifications, persistLeads, persistNotifications, pushToast, user])

  const saveReminder = useCallback((leadId: string, reminderAt: string | undefined, nextAction: NextActionType) => {
    const lead = leads.find((item) => item.id === leadId)
    if (!lead) return
    const nextLead = { ...lead, reminderAt, nextAction, reminderDone: false, updatedAt: nowIso() }
    updateLead(nextLead, 'Recordatorio actualizado.')
  }, [leads, updateLead])

  const completeReminder = useCallback((leadId: string) => {
    const lead = leads.find((item) => item.id === leadId)
    if (!lead) return
    updateLead({ ...lead, reminderDone: true, updatedAt: nowIso() }, 'Recordatorio completado.')
  }, [leads, updateLead])

  const postponeReminder = useCallback((leadId: string, days: number) => {
    const lead = leads.find((item) => item.id === leadId)
    if (!lead) return
    const date = new Date()
    date.setDate(date.getDate() + days)
    date.setHours(10, 0, 0, 0)
    updateLead({ ...lead, reminderAt: date.toISOString(), reminderDone: false, updatedAt: nowIso() }, 'Recordatorio actualizado.')
  }, [leads, updateLead])

  const deleteLead = useCallback((leadId: string) => {
    persistLeads(leads.filter((lead) => lead.id !== leadId))
    pushToast('Lead eliminado.', 'info')
  }, [leads, persistLeads, pushToast])

  const loadDemo = useCallback(() => {
    const demo = createDemoData()
    persistLeads(demo.leads)
    persistNotifications(demo.notifications)
    pushToast('Datos demo cargados.', 'success')
  }, [persistLeads, persistNotifications, pushToast])

  const resetData = useCallback(() => {
    crmStorage.resetDemo()
    setLeads([])
    setNotifications([])
    pushToast('Datos locales reiniciados.', 'info')
  }, [pushToast])

  const markNotificationRead = useCallback((id: string) => {
    persistNotifications(notifications.map((item) => (item.id === id ? { ...item, read: true } : item)))
  }, [notifications, persistNotifications])

  const markAllNotificationsRead = useCallback(() => {
    persistNotifications(notifications.map((item) => ({ ...item, read: true })))
  }, [notifications, persistNotifications])

  const clearNotifications = useCallback(() => {
    persistNotifications([])
    pushToast('Notificaciones limpiadas.', 'info')
  }, [persistNotifications, pushToast])

  const unreadCount = useMemo(() => notifications.filter((item) => !item.read).length, [notifications])

  return {
    session,
    user,
    leads,
    notifications,
    toasts,
    unreadCount,
    login,
    logout,
    createLead,
    updateLead,
    changeStatus,
    changePriority,
    saveCallSummary,
    saveReminder,
    completeReminder,
    postponeReminder,
    deleteLead,
    loadDemo,
    resetData,
    markNotificationRead,
    markAllNotificationsRead,
    clearNotifications,
    addNotification,
  }
}
