import { statusMeta } from '../data/statusMeta'
import type { AppNotification, CallResult, Lead, LeadHistoryEvent, LeadNote, LeadStatus, NextActionType, User } from '../types'
import { makeId, nowIso } from './dates'

export const statusesRequiringReminder: LeadStatus[] = [
  'pending_call',
  'no_response',
  'interested',
  'highly_receptive',
  'future_followup',
]

export function shouldRecommendReminder(status: LeadStatus) {
  return statusesRequiringReminder.includes(status)
}

export function suggestedStatusForCall(result: CallResult): LeadStatus {
  const map: Record<CallResult, LeadStatus> = {
    answered: 'contacted',
    no_answer: 'no_response',
    interested: 'interested',
    highly_receptive: 'highly_receptive',
    asks_info: 'interested',
    asks_price: 'highly_receptive',
    call_later: 'future_followup',
    not_interested: 'not_interested',
    wrong_number: 'closed_final',
  }
  return map[result]
}

export function createHistory(type: string, label: string, description: string, user: User): LeadHistoryEvent {
  return { id: makeId('hist'), type, label, description, createdAt: nowIso(), createdBy: user.name }
}

export function createNotification(
  type: AppNotification['type'],
  title: string,
  description: string,
  leadId?: string,
): AppNotification {
  return { id: makeId('noti'), type, title, description, leadId, read: false, createdAt: nowIso() }
}

export function moveLeadToStatus(lead: Lead, status: LeadStatus, user: User) {
  const now = nowIso()
  const history = createHistory(
    'status_changed',
    'Estado actualizado',
    `Lead movido a ${statusMeta[status].label}.`,
    user,
  )
  return {
    ...lead,
    status,
    updatedAt: now,
    history: [history, ...lead.history],
  }
}

export function addCallSummary(
  lead: Lead,
  user: User,
  result: CallResult,
  content: string,
  nextAction: NextActionType,
  reminderAt: string | undefined,
  updateStatus: boolean,
) {
  const now = nowIso()
  const suggested = suggestedStatusForCall(result)
  const note: LeadNote = {
    id: makeId('note'),
    type: 'call_summary',
    result,
    content,
    createdAt: now,
    createdBy: user.name,
  }
  const history = createHistory(
    'note_added',
    'Resumen añadido',
    updateStatus ? `Resumen guardado y estado sugerido aplicado: ${statusMeta[suggested].label}.` : 'Resumen de llamada guardado.',
    user,
  )
  return {
    ...lead,
    status: updateStatus ? suggested : lead.status,
    nextAction,
    reminderAt,
    reminderDone: reminderAt ? false : lead.reminderDone,
    lastContactAt: now,
    updatedAt: now,
    notes: [note, ...lead.notes],
    history: [history, ...lead.history],
  }
}
