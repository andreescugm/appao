export type LeadStatus =
  | 'new'
  | 'pending_review'
  | 'pending_call'
  | 'no_response'
  | 'contacted'
  | 'interested'
  | 'highly_receptive'
  | 'future_followup'
  | 'not_interested'
  | 'closed_won'
  | 'closed_final'

export type LeadSource = 'website_form' | 'external' | 'manual' | 'referral' | 'demo'

export type LeadPriority = 'low' | 'normal' | 'high' | 'urgent'

export type NextActionType =
  | 'call'
  | 'email'
  | 'send_info'
  | 'prepare_proposal'
  | 'review'
  | 'wait_response'
  | 'future_followup'
  | 'none'

export type CallResult =
  | 'answered'
  | 'no_answer'
  | 'interested'
  | 'highly_receptive'
  | 'asks_info'
  | 'asks_price'
  | 'call_later'
  | 'not_interested'
  | 'wrong_number'

export type LeadNoteType = 'call_summary' | 'internal_note'

export type LeadNote = {
  id: string
  type: LeadNoteType
  result?: CallResult
  content: string
  createdAt: string
  createdBy: string
}

export type LeadHistoryEvent = {
  id: string
  type: string
  label: string
  description: string
  createdAt: string
  createdBy: string
}

export type Lead = {
  id: string
  name: string
  phone: string
  email: string
  interest: string
  message: string
  source: LeadSource
  originPage?: string
  consent?: boolean
  status: LeadStatus
  priority: LeadPriority
  nextAction?: NextActionType
  reminderAt?: string
  reminderDone?: boolean
  createdAt: string
  updatedAt: string
  lastContactAt?: string
  notes: LeadNote[]
  history: LeadHistoryEvent[]
}

export type NotificationType =
  | 'lead_created'
  | 'reminder_due'
  | 'reminder_overdue'
  | 'status_changed'
  | 'lead_closed'
  | 'note_added'
  | 'system'

export type AppNotification = {
  id: string
  type: NotificationType
  title: string
  description: string
  leadId?: string
  read: boolean
  createdAt: string
}

export type User = {
  id: string
  name: string
  email: string
  role: 'team' | 'admin'
}

export type Session = {
  user: User
  createdAt: string
}

export type StatusMeta = {
  label: string
  description: string
  columnTitle: string
  columnDescription: string
  accentColor: string
  textColor: string
  order: number
  category: 'entrada' | 'contacto' | 'oportunidad' | 'seguimiento' | 'cierre'
}

export type ViewKey = 'dashboard' | 'kanban' | 'capture' | 'reminders' | 'demo'

export type Toast = {
  id: string
  message: string
  tone: 'success' | 'info' | 'warning'
}
