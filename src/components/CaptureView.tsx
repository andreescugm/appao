import { useState } from 'react'
import type { Lead } from '../types'

type Props = {
  onCreate: (lead: Omit<Lead, 'id' | 'notes' | 'history' | 'createdAt' | 'updatedAt'>) => void
}

const initial = {
  name: '',
  phone: '',
  email: '',
  interest: '',
  message: '',
  originPage: '/contacto',
  consent: true,
}

function validEmail(value: string) {
  return !value || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
}

export function CaptureView({ onCreate }: Props) {
  const [form, setForm] = useState(initial)
  const [error, setError] = useState('')

  const update = (key: keyof typeof initial, value: string | boolean) => setForm((current) => ({ ...current, [key]: value }))

  const submit = (event: React.FormEvent) => {
    event.preventDefault()
    if (!form.name.trim() || !form.interest.trim() || (!form.phone.trim() && !form.email.trim())) {
      setError('Nombre, interes y telefono o email son obligatorios.')
      return
    }
    if (!validEmail(form.email)) {
      setError('El email no tiene un formato valido.')
      return
    }
    setError('')
    // En fase 2, convertir "Simular formulario web" en endpoint real: POST /api/public/leads.
    onCreate({
      name: form.name.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      interest: form.interest.trim(),
      message: form.message.trim(),
      originPage: form.originPage.trim(),
      consent: form.consent,
      source: 'website_form',
      status: 'new',
      priority: 'normal',
      nextAction: 'review',
      reminderDone: false,
    })
    setForm(initial)
  }

  return (
    <section className="view-page capture-layout">
      <div className="page-heading">
        <p className="kicker">Simular formulario web</p>
        <h1>Entrada local para validar el futuro formulario publico.</h1>
      </div>
      <form className="capture-form" onSubmit={submit}>
        <label>Nombre<input value={form.name} onChange={(event) => update('name', event.target.value)} /></label>
        <label>Telefono<input value={form.phone} onChange={(event) => update('phone', event.target.value)} /></label>
        <label>Email<input type="email" value={form.email} onChange={(event) => update('email', event.target.value)} /></label>
        <label>Interes<input value={form.interest} onChange={(event) => update('interest', event.target.value)} /></label>
        <label className="wide">Mensaje<textarea rows={5} value={form.message} onChange={(event) => update('message', event.target.value)} /></label>
        <label>Pagina de origen<input value={form.originPage} onChange={(event) => update('originPage', event.target.value)} /></label>
        <label className="check-line"><input type="checkbox" checked={form.consent} onChange={(event) => update('consent', event.target.checked)} />Consentimiento recibido</label>
        {error && <p className="form-error wide">{error}</p>}
        <button className="primary-button" type="submit">Crear lead</button>
      </form>
    </section>
  )
}
