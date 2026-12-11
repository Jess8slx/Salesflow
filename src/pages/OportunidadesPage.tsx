import { CSSProperties, useMemo, useState } from 'react'
import EntityPage from '../components/EntityPage'
import { opportunitiesSlice, useAppDispatch, useAppSelector } from '../store'
import { stages, opportunitySchema, Opportunity } from '../types'
import { normalizar, quetzales, tono } from '../utils/formato'

export default function OportunidadesPage() {
  const d = useAppDispatch()
  const items = useAppSelector((s) => s.opportunities)
  const leads = useAppSelector((s) => s.leads)
  const [filtro, setFiltro] = useState<string>('todas')
  const [q, setQ] = useState('')
  const cliente = (id: string) => leads.find((l) => l.id === id)?.name ?? '-'
  const visibles = useMemo(() => items.filter((o) => (filtro === 'todas' || o.stage === filtro) && (!q.trim() || normalizar(o.title).includes(normalizar(q.trim())))), [items, filtro, q])
  const cuenta = (e: string) => (e === 'todas' ? items.length : items.filter((o) => o.stage === e).length)
  return (
    <EntityPage<Opportunity> title="Oportunidades" descripcion="Negociaciones abiertas, ganadas y perdidas. Cambia la etapa directamente desde la tabla."
      schema={opportunitySchema} items={visibles} vacio="No hay oportunidades en esta vista."
      barra={
        <section className="admin-panel">
          <input type="text" aria-label="Buscar oportunidad" placeholder="Buscar por título" value={q} onChange={(e) => setQ(e.target.value)} />
          <div className="admin-filtros">
            {['todas', ...stages].map((e) => (
              <button key={e} type="button" className="filtro-tipo" aria-pressed={filtro === e} onClick={() => setFiltro(e)}>{e}<span className="filtro-tipo-cantidad">{cuenta(e)}</span></button>
            ))}
          </div>
        </section>
      }
      fields={[
        { name: 'leadId', label: 'Cliente', type: 'select', options: leads.map((l) => ({ value: l.id, label: l.name })) },
        { name: 'title', label: 'Título' }, { name: 'value', label: 'Valor (Q)', type: 'number' },
        { name: 'stage', label: 'Etapa', type: 'select', options: stages.map((s) => ({ value: s, label: s })) },
      ]}
      columns={[
        { label: 'Cliente', render: (i) => cliente(i.leadId) }, { label: 'Título', render: (i) => i.title }, { label: 'Valor', render: (i) => quetzales(i.value) },
        { label: 'Etapa', render: (i) => (
          <select className="select-insignia" style={{ '--tono': `var(--${tono(i.stage)})` } as CSSProperties} value={i.stage}
            onChange={(e) => d(opportunitiesSlice.actions.update({ id: i.id, changes: { stage: e.target.value as Opportunity['stage'] } }))}>
            {stages.map((s) => <option key={s}>{s}</option>)}
          </select>) },
      ]}
      onAdd={(v) => d(opportunitiesSlice.actions.add({ ...(v as Omit<Opportunity, 'id'>), id: crypto.randomUUID() }))}
      onRemove={(x) => d(opportunitiesSlice.actions.remove(x))} />
  )
}
