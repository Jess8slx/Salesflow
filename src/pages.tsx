import { useAppDispatch, useAppSelector, selectMetrics, leadsSlice, opportunitiesSlice, quotesSlice, tasksSlice } from './store'
import { EntityPage } from './EntityPage'
import { channels, stages, quoteStatuses, leadSchema, opportunitySchema, quoteSchema, taskSchema } from './types'
import type { Lead, Opportunity, Quote, Task } from './types'

const opts = (xs: readonly string[]) => xs.map((x) => ({ value: x, label: x }))
const money = (n: number) => new Intl.NumberFormat('es-GT', { style: 'currency', currency: 'GTQ' }).format(n)
const id = () => crypto.randomUUID()

export function Dashboard() {
  const m = useAppSelector(selectMetrics)
  const cards: [string, string | number][] = [
    ['Oportunidades abiertas', m.openCount],
    ['Valor en negociación', money(m.openValue)],
    ['Ventas ganadas', money(m.wonValue)],
    ['Oportunidades perdidas', m.lostCount],
    ['Tareas pendientes', m.pendingTasks],
    ['Cotizaciones sin respuesta', m.unansweredQuotes],
  ]
  return (
    <section>
      <h2>Dashboard</h2>
      <div className="cards">{cards.map(([l, v]) => <div className="card" key={l}><span>{l}</span><strong>{v}</strong></div>)}</div>
    </section>
  )
}

export function LeadsPage() {
  const d = useAppDispatch()
  const items = useAppSelector((s) => s.leads)
  return (
    <EntityPage<Lead> title="Clientes potenciales" schema={leadSchema} items={items}
      fields={[
        { name: 'name', label: 'Nombre' }, { name: 'company', label: 'Empresa' },
        { name: 'email', label: 'Correo' }, { name: 'phone', label: 'Teléfono' },
        { name: 'channel', label: 'Canal', type: 'select', options: opts(channels) },
      ]}
      columns={[
        { label: 'Nombre', render: (i) => i.name }, { label: 'Empresa', render: (i) => i.company ?? '-' },
        { label: 'Contacto', render: (i) => `${i.email} / ${i.phone}` }, { label: 'Canal', render: (i) => i.channel },
      ]}
      onAdd={(v) => d(leadsSlice.actions.add({ ...(v as Omit<Lead, 'id'>), id: id() }))}
      onRemove={(x) => d(leadsSlice.actions.remove(x))} />
  )
}

export function OpportunitiesPage() {
  const d = useAppDispatch()
  const items = useAppSelector((s) => s.opportunities)
  const leads = useAppSelector((s) => s.leads)
  const leadName = (x: string) => leads.find((l) => l.id === x)?.name ?? '-'
  return (
    <EntityPage<Opportunity> title="Oportunidades" schema={opportunitySchema} items={items}
      fields={[
        { name: 'leadId', label: 'Cliente', type: 'select', options: leads.map((l) => ({ value: l.id, label: l.name })) },
        { name: 'title', label: 'Título' }, { name: 'value', label: 'Valor (Q)', type: 'number' },
        { name: 'stage', label: 'Etapa', type: 'select', options: opts(stages) },
      ]}
      columns={[
        { label: 'Cliente', render: (i) => leadName(i.leadId) }, { label: 'Título', render: (i) => i.title },
        { label: 'Valor', render: (i) => money(i.value) },
        { label: 'Etapa', render: (i) => (
          <select value={i.stage} onChange={(e) => d(opportunitiesSlice.actions.update({ id: i.id, changes: { stage: e.target.value as Opportunity['stage'] } }))}>
            {stages.map((s) => <option key={s}>{s}</option>)}
          </select>) },
      ]}
      onAdd={(v) => d(opportunitiesSlice.actions.add({ ...(v as Omit<Opportunity, 'id'>), id: id() }))}
      onRemove={(x) => d(opportunitiesSlice.actions.remove(x))} />
  )
}

export function QuotesPage() {
  const d = useAppDispatch()
  const items = useAppSelector((s) => s.quotes)
  const opps = useAppSelector((s) => s.opportunities)
  const oppTitle = (x: string) => opps.find((o) => o.id === x)?.title ?? '-'
  return (
    <EntityPage<Quote> title="Cotizaciones" schema={quoteSchema} items={items}
      fields={[
        { name: 'opportunityId', label: 'Oportunidad', type: 'select', options: opps.map((o) => ({ value: o.id, label: o.title })) },
        { name: 'amount', label: 'Monto (Q)', type: 'number' },
        { name: 'status', label: 'Estado', type: 'select', options: opts(quoteStatuses) },
      ]}
      columns={[
        { label: 'Oportunidad', render: (i) => oppTitle(i.opportunityId) }, { label: 'Monto', render: (i) => money(i.amount) },
        { label: 'Estado', render: (i) => (
          <select value={i.status} onChange={(e) => d(quotesSlice.actions.update({ id: i.id, changes: { status: e.target.value as Quote['status'] } }))}>
            {quoteStatuses.map((s) => <option key={s}>{s}</option>)}
          </select>) },
      ]}
      onAdd={(v) => d(quotesSlice.actions.add({ ...(v as Omit<Quote, 'id'>), id: id() }))}
      onRemove={(x) => d(quotesSlice.actions.remove(x))} />
  )
}

export function TasksPage() {
  const d = useAppDispatch()
  const items = useAppSelector((s) => s.tasks)
  const opps = useAppSelector((s) => s.opportunities)
  const oppTitle = (x: string) => opps.find((o) => o.id === x)?.title ?? '-'
  return (
    <EntityPage<Task> title="Seguimientos" schema={taskSchema} items={items}
      fields={[
        { name: 'opportunityId', label: 'Oportunidad', type: 'select', options: opps.map((o) => ({ value: o.id, label: o.title })) },
        { name: 'description', label: 'Actividad' }, { name: 'dueDate', label: 'Fecha límite', type: 'date' },
      ]}
      columns={[
        { label: 'Hecha', render: (i) => <input type="checkbox" checked={i.done} onChange={() => d(tasksSlice.actions.update({ id: i.id, changes: { done: !i.done } }))} /> },
        { label: 'Oportunidad', render: (i) => oppTitle(i.opportunityId) }, { label: 'Actividad', render: (i) => i.description },
        { label: 'Vence', render: (i) => i.dueDate },
      ]}
      onAdd={(v) => d(tasksSlice.actions.add({ ...(v as Omit<Task, 'id' | 'done'>), id: id(), done: false }))}
      onRemove={(x) => d(tasksSlice.actions.remove(x))} />
  )
}
