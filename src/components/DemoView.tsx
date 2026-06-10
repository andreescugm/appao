type Props = {
  leadsCount: number
  notificationsCount: number
  onLoadDemo: () => void
  onReset: () => void
}

export function DemoView({ leadsCount, notificationsCount, onLoadDemo, onReset }: Props) {
  return (
    <section className="view-page demo-page">
      <div className="page-heading">
        <p className="kicker">Demo local</p>
        <h1>Datos ficticios para operar el CRM sin informacion sensible.</h1>
      </div>
      <div className="demo-panel">
        <article>
          <span>{leadsCount}</span>
          <p>Leads locales</p>
        </article>
        <article>
          <span>{notificationsCount}</span>
          <p>Notificaciones</p>
        </article>
      </div>
      <div className="demo-actions">
        <button className="primary-button" type="button" onClick={onLoadDemo}>Cargar demo</button>
        <button className="danger-button" type="button" onClick={onReset}>Reiniciar datos</button>
      </div>
      <p className="security-note">Esta V1 usa localStorage y login simulado. No debe utilizarse con datos reales sensibles hasta implementar autenticacion real, base de datos segura y despliegue controlado.</p>
    </section>
  )
}
