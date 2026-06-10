import type { AppNotification, Lead, LeadPriority, LeadStatus } from '../types'
import { addDaysIso, makeId, nowIso } from '../utils/dates'
import { createHistory, createNotification } from '../utils/leadLogic'
import { users } from './options'
import { statusMeta } from './statusMeta'

type DemoSeed = {
  name: string
  phone: string
  email: string
  interest: string
  message: string
  status: LeadStatus
  priority: LeadPriority
  dayOffset?: number
  note?: string
}

const demoUser = users[1]

const seeds: DemoSeed[] = [
  { name: 'Lucas Martin', phone: '+34 610 204 118', email: 'lucas.martin@example.com', interest: 'Asesoria fiscal', message: 'Quiere informacion sobre asesoria fiscal para autonomos.', status: 'new', priority: 'normal', note: 'Nuevo lead recibido desde la web.' },
  { name: 'Clara Vazquez', phone: '+34 622 503 441', email: 'clara.vazquez@example.com', interest: 'Consultoria financiera', message: 'No respondio al primer intento.', status: 'no_response', priority: 'high', dayOffset: -2, note: 'Sin respuesta tras llamada inicial.' },
  { name: 'Empresa Norte', phone: '+34 911 220 340', email: 'contacto@empresanorte.test', interest: 'Seguimiento fiscal anual', message: 'Prefieren retomar en el proximo trimestre.', status: 'future_followup', priority: 'normal', dayOffset: 6 },
  { name: 'Javier Ruiz', phone: '+34 633 918 224', email: 'javier.ruiz@example.com', interest: 'Planificacion patrimonial', message: 'Muy receptivo. Pide propuesta breve.', status: 'highly_receptive', priority: 'urgent', dayOffset: 0, note: 'Pide precio y disponibilidad esta semana.' },
  { name: 'Marta Leon', phone: '+34 644 220 901', email: 'marta.leon@example.com', interest: 'Asesoria mensual', message: 'No interesada por ahora.', status: 'not_interested', priority: 'low' },
  { name: 'Grupo Albor', phone: '+34 914 420 110', email: 'direccion@grupoalbor.test', interest: 'Auditoria y fiscalidad', message: 'Cerrado ganado tras propuesta.', status: 'closed_won', priority: 'high', note: 'Aceptan la propuesta inicial.' },
  { name: 'Sofia Herrero', phone: '+34 655 718 009', email: 'sofia.herrero@example.com', interest: 'Llamada de diagnostico', message: 'Solicita llamada.', status: 'pending_call', priority: 'high', dayOffset: 0 },
  { name: 'Ivan Costa', phone: '+34 666 101 551', email: 'ivan.costa@example.com', interest: 'Presupuesto fiscal', message: 'Pide precio orientativo.', status: 'interested', priority: 'high', dayOffset: 1, note: 'Interesado, sensible a plazos.' },
  { name: 'Laura Molina', phone: '+34 677 239 888', email: 'laura.molina@example.com', interest: 'Gestion contable', message: 'Interesada en servicio recurrente.', status: 'interested', priority: 'normal', dayOffset: 3 },
  { name: 'Andres Vidal', phone: '+34 600 000 003', email: 'andres.vidal@example.com', interest: 'Consulta puntual', message: 'Numero incorrecto.', status: 'closed_final', priority: 'low', note: 'Telefono no corresponde.' },
  { name: 'Daniela Rios', phone: '+34 611 942 823', email: 'daniela.rios@example.com', interest: 'Constitucion de sociedad', message: 'Solicita llamada esta semana.', status: 'pending_call', priority: 'urgent', dayOffset: -1 },
  { name: 'Hector Salas', phone: '+34 612 531 990', email: 'hector.salas@example.com', interest: 'Revision de estructura', message: 'Pendiente de revisar internamente.', status: 'pending_review', priority: 'normal' },
  { name: 'Marina Costa', phone: '+34 613 700 120', email: 'marina.costa@example.com', interest: 'Declaracion internacional', message: 'Seguimiento en una semana.', status: 'future_followup', priority: 'normal', dayOffset: 7 },
  { name: 'Grupo Liria', phone: '+34 915 300 410', email: 'operaciones@grupoliria.test', interest: 'Contacto externo', message: 'Entrada desde referencia externa.', status: 'contacted', priority: 'normal', note: 'Contacto introducido por colaborador.' },
  { name: 'Teresa Campos', phone: '+34 614 115 478', email: 'teresa.campos@example.com', interest: 'Documentacion fiscal', message: 'Pide documentacion previa.', status: 'interested', priority: 'normal', dayOffset: 2 },
  { name: 'Bruno Hidalgo', phone: '+34 615 902 113', email: 'bruno.hidalgo@example.com', interest: 'Asesoria integral', message: 'Interesado pero sin fecha.', status: 'interested', priority: 'high' },
  { name: 'Alba Serrano', phone: '+34 616 408 721', email: 'alba.serrano@example.com', interest: 'Llamada manana', message: 'Pidio llamada manana por la manana.', status: 'pending_call', priority: 'high', dayOffset: 1 },
  { name: 'Raul Ferrer', phone: '+34 617 735 410', email: 'raul.ferrer@example.com', interest: 'Consulta fiscal', message: 'No responde tras primer intento.', status: 'no_response', priority: 'normal', dayOffset: -3 },
  { name: 'Patricia Leon', phone: '+34 618 882 501', email: 'patricia.leon@example.com', interest: 'Propuesta pendiente', message: 'Propuesta pendiente de preparar.', status: 'highly_receptive', priority: 'urgent', dayOffset: 0 },
  { name: 'Nicolas Prieto', phone: '+34 619 300 776', email: 'nicolas.prieto@example.com', interest: 'Consulta archivada', message: 'Cerrado definitivo por falta de encaje.', status: 'closed_final', priority: 'low' },
]

export function createDemoData() {
  const base = new Date()
  const leads: Lead[] = seeds.map((seed, index) => {
    const created = new Date(base)
    created.setDate(base.getDate() - (index % 9))
    const reminderAt = typeof seed.dayOffset === 'number' ? addDaysIso(seed.dayOffset) : undefined
    const initialHistory = createHistory(
      'demo_created',
      'Lead demo creado',
      `Lead situado en ${statusMeta[seed.status].label}.`,
      demoUser,
    )
    return {
      id: makeId(`lead-${index}`),
      name: seed.name,
      phone: seed.phone,
      email: seed.email,
      interest: seed.interest,
      message: seed.message,
      source: index % 5 === 0 ? 'external' : index % 4 === 0 ? 'referral' : 'demo',
      originPage: index % 3 === 0 ? '/servicios/asesoria-fiscal' : '/contacto',
      consent: true,
      status: seed.status,
      priority: seed.priority,
      nextAction: reminderAt ? 'call' : seed.status === 'pending_review' ? 'review' : 'none',
      reminderAt,
      reminderDone: false,
      createdAt: created.toISOString(),
      updatedAt: nowIso(),
      lastContactAt: seed.note ? created.toISOString() : undefined,
      notes: seed.note
        ? [{ id: makeId('note'), type: seed.status === 'no_response' ? 'call_summary' : 'internal_note', content: seed.note, createdAt: nowIso(), createdBy: demoUser.name }]
        : [],
      history: [initialHistory],
    }
  })

  const notifications: AppNotification[] = [
    createNotification('lead_created', 'Nuevo lead recibido desde la web', 'Lucas Martin espera primera revision.', leads[0]?.id),
    createNotification('reminder_overdue', 'Recordatorio vencido', 'Daniela Rios requiere una proxima accion.', leads[10]?.id),
    createNotification('reminder_due', 'Seguimiento para hoy', 'Javier Ruiz esta marcado para contacto hoy.', leads[3]?.id),
    createNotification('lead_closed', 'Lead cerrado ganado', 'Grupo Albor ha pasado a Cerrado ganado.', leads[5]?.id),
    createNotification('note_added', 'Resumen anadido', 'Patricia Leon tiene una propuesta pendiente.', leads[18]?.id),
  ]

  return { leads, notifications }
}
