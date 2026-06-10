import { useState } from 'react'
import { demoPassword, users } from '../data/options'
import type { Session } from '../types'
import { nowIso } from '../utils/dates'

type Props = {
  onLogin: (session: Session) => void
}

function validEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

export function Login({ onLogin }: Props) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const submit = (event: React.FormEvent) => {
    event.preventDefault()
    const normalized = email.trim().toLowerCase()
    const user = users.find((item) => item.email === normalized)
    if (!validEmail(normalized) || !user || password !== demoPassword) {
      setError('Credenciales no reconocidas. Revisa el email y la contrasena demo.')
      return
    }
    setError('')
    onLogin({ user, createdAt: nowIso() })
  }

  return (
    <main className="login-page">
      <section className="login-identity" aria-labelledby="login-title">
        <p className="kicker">Acceso interno</p>
        <h1 id="login-title">ANDREESCU OAKMONT</h1>
        <p className="login-subtitle">Sistema interno de captacion, seguimiento y conversion.</p>
        <p className="editorial-quote">La claridad tiene precio.</p>
      </section>
      <form className="login-card" onSubmit={submit}>
        <label>
          Email
          <input value={email} onChange={(event) => setEmail(event.target.value)} type="email" autoComplete="email" required />
        </label>
        <label>
          Contrasena
          <input value={password} onChange={(event) => setPassword(event.target.value)} type="password" autoComplete="current-password" required />
        </label>
        {error && <p className="form-error">{error}</p>}
        <button className="primary-button" type="submit">Entrar</button>
        <p className="muted-copy">V1 local de desarrollo. Acceso reservado al equipo interno.</p>
      </form>
    </main>
  )
}
