import { useMemo, useState } from 'react'
import EntityPage from '../components/EntityPage'
import { leadsSlice, useAppDispatch, useAppSelector } from '../store'
import { channels, leadSchema, Lead } from '../types'
import { normalizar } from '../utils/formato'

export default function ClientesPage() {
  const d = useAppDispatch()
  const items = useAppSelector((s) => s.leads)
  const [q, setQ] = useState('')
  const visibles = useMemo(() => items.filter((l) => !q.trim() || normalizar(`${l.name} ${l.company ?? ''}`).includes(normalizar(q.trim()))), [items, q])
  return (
    <EntityPage<Lead> title="Clientes potenciales" descripcion="Registra cada contacto sin importar el canal por el que llegó: teléfono, redes, correo o WhatsApp."
      schema={leadSchema} items={visibles} vacio="Ningún cliente coincide."
      barra={<section className="admin-panel"><input type="text" aria-label="Buscar cliente" placeholder="Buscar por nombre o empresa" value={q} onChange={(e) => setQ(e.target.value)} /></section>}
      fields={[
        { name: 'name', label: 'Nombre' }, { name: 'company', label: 'Empresa' }, { name: 'email', label: 'Correo' }, { name: 'phone', label: 'Teléfono' },
        { name: 'channel', label: 'Canal', type: 'select', options: channels.map((c) => ({ value: c, label: c })) },
      ]}
      columns={[
        { label: 'Nombre', render: (i) => i.name }, { label: 'Empresa', render: (i) => i.company || '-' },
        { label: 'Contacto', render: (i) => `${i.email} · ${i.phone}` }, { label: 'Canal', render: (i) => <span className="insignia" style={{ '--tono': 'var(--celeste)' } as React.CSSProperties}>{i.channel}</span> },
      ]}
      onAdd={(v) => d(leadsSlice.actions.add({ ...(v as Omit<Lead, 'id'>), id: crypto.randomUUID() }))}
      onRemove={(x) => d(leadsSlice.actions.remove(x))} />
  )
}
