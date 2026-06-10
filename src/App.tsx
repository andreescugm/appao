import { useMemo, useState } from 'react'
import { AppShell } from './components/AppShell'
import { CaptureView } from './components/CaptureView'
import { ConfirmDialog } from './components/ConfirmDialog'
import { Dashboard } from './components/Dashboard'
import { DemoView } from './components/DemoView'
import { Kanban } from './components/Kanban'
import { LeadDrawer } from './components/LeadDrawer'
import { Login } from './components/Login'
import { RemindersView } from './components/RemindersView'
import { SummaryModal } from './components/SummaryModal'
import { ToastStack } from './components/ToastStack'
import { useCrm } from './hooks/useCrm'
import type { LeadPriority, LeadStatus, NextActionType, ViewKey } from './types'

type ConfirmState =
  | { kind: 'delete-lead'; leadId: string }
  | { kind: 'reset-data' }
  | { kind: 'clear-notifications' }
  | null

export default function App() {
  const crm = useCrm()
  const [view, setView] = useState<ViewKey>('dashboard')
  const [selectedLeadId, setSelectedLeadId] = useState<string | null>(null)
  const [summaryLeadId, setSummaryLeadId] = useState<string | null>(null)
  const [notificationOpen, setNotificationOpen] = useState(false)
  const [confirm, setConfirm] = useState<ConfirmState>(null)

  const selectedLead = useMemo(() => crm.leads.find((lead) => lead.id === selectedLeadId) ?? null, [crm.leads, selectedLeadId])
  const summaryLead = useMemo(() => crm.leads.find((lead) => lead.id === summaryLeadId) ?? null, [crm.leads, summaryLeadId])

  const openLead = (leadId: string) => {
    setSelectedLeadId(leadId)
    setNotificationOpen(false)
  }

  const closeLead = () => setSelectedLeadId(null)

  const withLead = (callback: (leadId: string) => void) => {
    if (selectedLeadId) callback(selectedLeadId)
  }

  const confirmText = confirm?.kind === 'delete-lead'
    ? {
      title: 'Eliminar lead',
      description: 'Esta accion eliminara el lead y su historial local. Quieres continuar?',
      confirmLabel: 'Eliminar',
    }
    : confirm?.kind === 'clear-notifications'
      ? {
        title: 'Limpiar notificaciones',
        description: 'Esta accion borrara las notificaciones locales del CRM. Quieres continuar?',
        confirmLabel: 'Limpiar',
      }
      : {
        title: 'Reiniciar datos',
        description: 'Esta accion borrara los datos locales del CRM. Quieres continuar?',
        confirmLabel: 'Reiniciar datos',
      }

  const runConfirm = () => {
    if (!confirm) return
    if (confirm.kind === 'delete-lead') {
      crm.deleteLead(confirm.leadId)
      setSelectedLeadId(null)
    }
    if (confirm.kind === 'reset-data') crm.resetData()
    if (confirm.kind === 'clear-notifications') crm.clearNotifications()
    setConfirm(null)
  }

  if (!crm.session) {
    return (
      <>
        <Login onLogin={crm.login} />
        <ToastStack toasts={crm.toasts} />
      </>
    )
  }

  return (
    <div className="crm-app">
      <AppShell
        user={crm.session.user}
        view={view}
        unreadCount={crm.unreadCount}
        notifications={crm.notifications}
        notificationOpen={notificationOpen}
        onView={setView}
        onLogout={crm.logout}
        onToggleNotifications={() => setNotificationOpen((open) => !open)}
        onOpenLead={openLead}
        onReadNotification={crm.markNotificationRead}
        onReadAll={crm.markAllNotificationsRead}
        onClearNotifications={() => setConfirm({ kind: 'clear-notifications' })}
      />
      <main className="app-main">
        {view === 'dashboard' && <Dashboard leads={crm.leads} onView={setView} onOpenLead={openLead} />}
        {view === 'kanban' && <Kanban leads={crm.leads} onMove={crm.changeStatus} onOpenLead={openLead} onSummary={setSummaryLeadId} />}
        {view === 'capture' && <CaptureView onCreate={(lead) => {
          const created = crm.createLead(lead)
          if (created) {
            setView('kanban')
            setSelectedLeadId(created.id)
          }
        }} />}
        {view === 'reminders' && (
          <RemindersView
            leads={crm.leads}
            onOpenLead={openLead}
            onComplete={crm.completeReminder}
            onPostpone={crm.postponeReminder}
          />
        )}
        {view === 'demo' && (
          <DemoView
            leadsCount={crm.leads.length}
            notificationsCount={crm.notifications.length}
            onLoadDemo={crm.loadDemo}
            onReset={() => setConfirm({ kind: 'reset-data' })}
          />
        )}
      </main>
      <LeadDrawer
        lead={selectedLead}
        onClose={closeLead}
        onStatus={(status: LeadStatus) => withLead((leadId) => crm.changeStatus(leadId, status))}
        onPriority={(priority: LeadPriority) => withLead((leadId) => crm.changePriority(leadId, priority))}
        onReminder={(date: string | undefined, action: NextActionType) => withLead((leadId) => crm.saveReminder(leadId, date, action))}
        onCompleteReminder={() => withLead(crm.completeReminder)}
        onPostpone={(days: number) => withLead((leadId) => crm.postponeReminder(leadId, days))}
        onSummary={() => selectedLeadId && setSummaryLeadId(selectedLeadId)}
        onDelete={() => selectedLeadId && setConfirm({ kind: 'delete-lead', leadId: selectedLeadId })}
      />
      <SummaryModal
        key={summaryLead?.id ?? 'closed'}
        lead={summaryLead}
        onClose={() => setSummaryLeadId(null)}
        onSave={crm.saveCallSummary}
      />
      <ConfirmDialog
        open={confirm !== null}
        title={confirmText.title}
        description={confirmText.description}
        confirmLabel={confirmText.confirmLabel}
        onConfirm={runConfirm}
        onClose={() => setConfirm(null)}
      />
      <ToastStack toasts={crm.toasts} />
    </div>
  )
}
