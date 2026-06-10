import type { Lead } from '../types'
import { priorityOrder } from '../data/options'

const dayMs = 86_400_000

export function nowIso() {
  return new Date().toISOString()
}

export function makeId(prefix: string) {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`
}

export function formatDateEs(value?: string) {
  if (!value) return 'Sin fecha'
  return new Intl.DateTimeFormat('es-ES', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(value))
}

export function formatShortDateEs(value?: string) {
  if (!value) return 'Sin fecha'
  return new Intl.DateTimeFormat('es-ES', { day: '2-digit', month: 'short' }).format(new Date(value))
}

export function startOfDay(date = new Date()) {
  const copy = new Date(date)
  copy.setHours(0, 0, 0, 0)
  return copy
}

export function isToday(value?: string) {
  if (!value) return false
  return startOfDay(new Date(value)).getTime() === startOfDay().getTime()
}

export function isOverdue(value?: string, done?: boolean) {
  if (!value || done) return false
  return new Date(value).getTime() < Date.now() && !isToday(value)
}

export function isWithinNext7Days(value?: string) {
  if (!value) return false
  const time = new Date(value).getTime()
  const start = startOfDay().getTime()
  const end = start + 7 * dayMs
  return time >= start && time <= end
}

export function relativeDateLabel(value?: string, done?: boolean) {
  if (!value) return 'Sin fecha'
  if (done) return 'Completado'
  if (isOverdue(value)) return 'Vencido'
  if (isToday(value)) return 'Hoy'
  const diff = Math.ceil((startOfDay(new Date(value)).getTime() - startOfDay().getTime()) / dayMs)
  if (diff === 1) return 'Mañana'
  if (diff > 1) return `En ${diff} días`
  return 'Hoy'
}

export function addDaysIso(days: number) {
  const date = new Date()
  date.setDate(date.getDate() + days)
  date.setHours(10, 0, 0, 0)
  return date.toISOString()
}

export function sortLeadsByPriorityAndDate(leads: Lead[]) {
  return [...leads].sort((a, b) => {
    const priority = priorityOrder[a.priority] - priorityOrder[b.priority]
    if (priority !== 0) return priority
    return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
  })
}
