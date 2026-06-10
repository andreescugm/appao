import { useEffect, useMemo, useState } from 'react'
import { callResultLabels, nextActionLabels } from '../data/options'
import { statusMeta } from '../data/statusMeta'
import type { CallResult, Lead, NextActionType } from '../types'
import { suggestedStatusForCall } from '../utils/leadLogic'

type Props = {
  lead: Lead | null
  onClose: () => void
  onSave: (leadId: string, result: CallResult, content: string, nextAction: NextActionType, reminderAt: string | undefined, updateStatus: boolean) => void
}

const callResults = Object.keys(callResultLabels) as CallResult[]
const nextActions = Object.keys(nextActionLabels) as NextActionType[]

export function SummaryModal({ lead, onClose, onSave }: Props) {
  const [result, setResult] = useState<CallResult>('answered')
  const [content, setContent] = useState('')
  const [nextAction, setNextAction] = useState<NextActionType>(lead?.nextAction ?? 'call')
  const [reminderAt, setReminderAt] = useState('')
  const [updateStatus, setUpdateStatus] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!lead) return
    const handler = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [lead, onClose])

  const suggested = useMemo(() => suggestedStatusForCall(result), [result])

  if (!lead) return null

  const submit = (event: React.FormEvent) => {
    event.preventDefault()
    if (!content.trim()) {
      setError('No se puede guardar un resumen vacio.')
      return
    }
    onSave(lead.id, result, content.trim(), nextAction, reminderAt ? new Date(reminderAt).toISOString() : undefined, updateStatus)
    onClose()
  }

  return (
    <div className="modal-backdrop">
      <form className="summary-modal" role="dialog" aria-modal="true" aria-labelledby="summary-title" onSubmit={submit}>
        <p className="kicker">Resumen de llamada</p>
        <h2 id="summary-title">{lead.name}</h2>
        <label>
          Resultado de llamada
          <select value={result} onChange={(event) => setResult(event.target.value as CallResult)}>
            {callResults.map((item) => <option key={item} value={item}>{callResultLabels[item]}</option>)}
          </select>
        </label>
        <label>
          Resumen breve
          <textarea value={content} onChange={(event) => setContent(event.target.value)} rows={4} />
        </label>
        <label>
          Proxima accion
          <select value={nextAction} onChange={(event) => setNextAction(event.target.value as NextActionType)}>
            {nextActions.map((item) => <option key={item} value={item}>{nextActionLabels[item]}</option>)}
          </select>
        </label>
        <label>
          Fecha y hora de recordatorio
          <input type="datetime-local" value={reminderAt} onChange={(event) => setReminderAt(event.target.value)} />
        </label>
        <label className="check-line">
          <input type="checkbox" checked={updateStatus} onChange={(event) => setUpdateStatus(event.target.checked)} />
          Actualizar automaticamente a {statusMeta[suggested].label}
        </label>
        {error && <p className="form-error">{error}</p>}
        <div className="dialog-actions">
          <button className="ghost-button" type="button" onClick={onClose}>Cancelar</button>
          <button className="primary-button" type="submit">Guardar resumen</button>
        </div>
      </form>
    </div>
  )
}
