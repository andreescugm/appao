import type { CallResult, LeadPriority, LeadSource, NextActionType } from '../types'

export const users = [
  { id: 'u-office', name: 'Oficina', email: 'oficina@andreescuoakmont.com', role: 'team' as const },
  { id: 'u-team', name: 'Equipo', email: 'equipo@andreescuoakmont.com', role: 'team' as const },
  { id: 'u-admin', name: 'Administración', email: 'admin@andreescuoakmont.com', role: 'admin' as const },
]

export const demoPassword = 'oakmont-demo'

export const priorityLabels: Record<LeadPriority, string> = {
  low: 'Baja',
  normal: 'Normal',
  high: 'Alta',
  urgent: 'Urgente',
}

export const priorityOrder: Record<LeadPriority, number> = {
  urgent: 1,
  high: 2,
  normal: 3,
  low: 4,
}

export const sourceLabels: Record<LeadSource, string> = {
  website_form: 'Formulario web',
  external: 'Contacto externo',
  manual: 'Manual',
  referral: 'Referencia',
  demo: 'Demo',
}

export const nextActionLabels: Record<NextActionType, string> = {
  call: 'Llamar',
  email: 'Enviar email',
  send_info: 'Enviar información',
  prepare_proposal: 'Preparar propuesta',
  review: 'Revisar',
  wait_response: 'Esperar respuesta',
  future_followup: 'Seguimiento futuro',
  none: 'Sin acción',
}

export const callResultLabels: Record<CallResult, string> = {
  answered: 'Contestó',
  no_answer: 'No contestó',
  interested: 'Interesado',
  highly_receptive: 'Muy receptivo',
  asks_info: 'Pide información',
  asks_price: 'Pide precio',
  call_later: 'Llamar más tarde',
  not_interested: 'No interesado',
  wrong_number: 'Número incorrecto',
}
