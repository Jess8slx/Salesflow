import { useState } from 'react'
import EntityPage from '../components/EntityPage'
import { tasksSlice, useAppDispatch, useAppSelector } from '../store'
import { taskSchema, Task } from '../types'

const FILTROS = [['todas', 'Todas'], ['pendientes', 'Pendientes'], ['hechas', 'Hechas']] as const

export default function SeguimientosPage() {
  const d = useAppDispatch()
  const items = useAppSelector((s) => s.tasks)
  const opps = useAppSelector((s) => s.opportunities)
  const [filtro, setFiltro] = useState<string>('pendientes')
  const titulo = (id: string) => opps.find((o) => o.id === id)?.title ?? '-'
  const visibles = items.filter((t) => filtro === 'todas' || (filtro === 'hechas') === t.done).sort((a, b) => a.dueDate.localeCompare(b.dueDate))
  const cuenta = (c: string) => (c === 'todas' ? items.length : items.filter((t) => (c === 'hechas') === t.done).length)
  return (
    <EntityPage<Task> title="Seguimientos" descripcion="Actividades de seguimiento ordenadas por fecha para que ningún contacto se quede sin respuesta."
      schema={taskSchema} items={visibles} vacio="No hay seguimientos en esta vista."
      barra={
        <section className="admin-panel admin-filtros">
          {FILTROS.map(([c, t]) => <button key={c} type="button" className="filtro-tipo" aria-pressed={filtro === c} onClick={() => setFiltro(c)}>{t}<span className="filtro-tipo-cantidad">{cuenta(c)}</span></button>)}
        </section>
      }
      fields={[
        { name: 'opportunityId', label: 'Oportunidad', type: 'select', options: opps.map((o) => ({ value: o.id, label: o.title })) },
        { name: 'description', label: 'Actividad' }, { name: 'dueDate', label: 'Fecha límite', type: 'date' },
      ]}
      columns={[
        { label: 'Hecha', render: (i) => <input type="checkbox" aria-label="Marcar como hecha" checked={i.done} onChange={() => d(tasksSlice.actions.update({ id: i.id, changes: { done: !i.done } }))} /> },
        { label: 'Oportunidad', render: (i) => titulo(i.opportunityId) }, { label: 'Actividad', render: (i) => i.description }, { label: 'Vence', render: (i) => i.dueDate },
      ]}
      onAdd={(v) => d(tasksSlice.actions.add({ ...(v as Omit<Task, 'id' | 'done'>), id: crypto.randomUUID(), done: false }))}
      onRemove={(x) => d(tasksSlice.actions.remove(x))} />
  )
}
