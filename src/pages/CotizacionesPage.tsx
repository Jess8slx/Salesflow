import { CSSProperties } from 'react'
import EntityPage from '../components/EntityPage'
import { quotesSlice, useAppDispatch, useAppSelector } from '../store'
import { quoteStatuses, quoteSchema, Quote } from '../types'
import { quetzales, tono } from '../utils/formato'

export default function CotizacionesPage() {
  const d = useAppDispatch()
  const items = useAppSelector((s) => s.quotes)
  const opps = useAppSelector((s) => s.opportunities)
  const titulo = (id: string) => opps.find((o) => o.id === id)?.title ?? '-'
  return (
    <EntityPage<Quote> title="Cotizaciones" descripcion="Controla qué cotizaciones se enviaron y cuáles siguen sin respuesta."
      schema={quoteSchema} items={items}
      fields={[
        { name: 'opportunityId', label: 'Oportunidad', type: 'select', options: opps.map((o) => ({ value: o.id, label: o.title })) },
        { name: 'amount', label: 'Monto (Q)', type: 'number' },
        { name: 'status', label: 'Estado', type: 'select', options: quoteStatuses.map((s) => ({ value: s, label: s })) },
      ]}
      columns={[
        { label: 'Oportunidad', render: (i) => titulo(i.opportunityId) }, { label: 'Monto', render: (i) => quetzales(i.amount) },
        { label: 'Estado', render: (i) => (
          <select className="select-insignia" style={{ '--tono': `var(--${tono(i.status)})` } as CSSProperties} value={i.status}
            onChange={(e) => d(quotesSlice.actions.update({ id: i.id, changes: { status: e.target.value as Quote['status'] } }))}>
            {quoteStatuses.map((s) => <option key={s}>{s}</option>)}
          </select>) },
      ]}
      onAdd={(v) => d(quotesSlice.actions.add({ ...(v as Omit<Quote, 'id'>), id: crypto.randomUUID() }))}
      onRemove={(x) => d(quotesSlice.actions.remove(x))} />
  )
}
