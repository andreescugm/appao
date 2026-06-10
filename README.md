# ANDREESCU OAKMONT CRM

CRM interno local de captacion, seguimiento y conversion para ANDREESCU OAKMONT.

Esta V1 es una aplicacion React de uso local que permite validar el flujo operativo completo: login demo, dashboard, kanban, captura simulada desde formulario web, ficha de lead, resumenes de llamada, recordatorios, notificaciones internas y datos ficticios.

## Stack

- Vite
- React
- TypeScript estricto
- Tailwind CSS v4 como base de build
- CSS propio con tokens visuales ANDREESCU OAKMONT
- LocalStorage para persistencia local
- Lucide React para iconos

## Instalar

```bash
npm install
```

## Ejecutar en local

```bash
npm run dev
```

Despues abre la URL que muestre Vite.

## Compilar

```bash
npm run build
```

## Lint

```bash
npm run lint
```

## Usuarios demo

- `oficina@andreescuoakmont.com`
- `equipo@andreescuoakmont.com`
- `admin@andreescuoakmont.com`

Contrasena para los tres:

```text
oakmont-demo
```

Todos los usuarios tienen los mismos permisos en V1.

## Cargar datos demo

1. Inicia sesion con cualquier usuario demo.
2. Abre la vista `Demo`.
3. Pulsa `Cargar demo`.

La demo crea al menos 20 leads ficticios en espanol, repartidos por estados, con prioridades, notas, historiales, recordatorios vencidos, recordatorios de hoy, recordatorios futuros y notificaciones no leidas.

## Reiniciar datos

1. Abre la vista `Demo`.
2. Pulsa `Reiniciar datos`.
3. Confirma el dialogo: `Esta accion borrara los datos locales del CRM. Quieres continuar?`

Esto elimina leads y notificaciones guardados en localStorage. La sesion se gestiona aparte.

## Incluido en V1

- Login local sin backend.
- Sesion guardada en localStorage.
- Dashboard con metricas reales basadas en datos locales.
- Kanban con 11 columnas y drag-and-drop nativo.
- Ficha lateral de lead.
- Cambio de estado y prioridad.
- Resumen de llamada con sugerencia de estado.
- Recordatorios ligados al lead.
- Pantalla de recordatorios: vencidos, hoy, proximos 7 dias y leads sin fecha recomendada.
- Centro de notificaciones con contador de no leidas.
- Captura simulada de formulario web.
- Toasts y dialogos de confirmacion propios.
- Datos demo ficticios.
- README y advertencia de seguridad.

## Fase futura

- Sustituir localStorage por Supabase/PostgreSQL.
- Convertir `Simular formulario web` en un endpoint real `POST /api/public/leads`.
- Valorar Telegram como aviso gratuito opcional.
- Implementar autenticacion real y despliegue controlado.
- Anadir roles reales solo cuando haya necesidad operativa.

WhatsApp/SMS no estan incluidos porque no deben asumirse como integraciones 100% gratuitas.

## No incluido en V1

- Backend real.
- Supabase o Firebase.
- Pagos.
- SMS, WhatsApp o Telegram real.
- Multiempresa.
- Roles complejos o permisos granulares.
- Invitacion de usuarios.
- Exportacion PDF.
- Vista tabla.
- Email automatico al cliente.
- Lectura de correos.
- Integracion real con FormSubmit.
- IA.
- Analiticas externas.

## Seguridad

Esta V1 es local y de desarrollo. No debe usarse todavia como CRM real con datos sensibles.

El login local es solo una simulacion: las credenciales demo y los datos se guardan en el navegador. Antes de usar datos reales hace falta implementar autenticacion real, base de datos segura, reglas de acceso, auditoria y despliegue controlado.
