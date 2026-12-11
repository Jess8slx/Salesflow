import type { ReactNode } from 'react'
import { useForm, FieldValues } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import type { ZodTypeAny } from 'zod'

export type Field = {
  name: string
  label: string
  type?: 'text' | 'number' | 'date' | 'select'
  options?: { value: string; label: string }[]
}
type Props<T extends { id: string }> = {
  title: string
  schema: ZodTypeAny
  fields: Field[]
  items: T[]
  columns: { label: string; render: (item: T) => ReactNode }[]
  onAdd: (values: FieldValues) => void
  onRemove: (id: string) => void
}

// Componente genérico: formulario validado con Zod + tabla reutilizable
export function EntityPage<T extends { id: string }>({ title, schema, fields, items, columns, onAdd, onRemove }: Props<T>) {
  const { register, handleSubmit, reset, formState: { errors } } = useForm<FieldValues>({ resolver: zodResolver(schema) })
  const submit = handleSubmit((v) => { onAdd(v); reset() })
  return (
    <section>
      <h2>{title}</h2>
      <form onSubmit={submit} className="form">
        {fields.map((f) => (
          <label key={f.name}>
            {f.label}
            {f.type === 'select' ? (
              <select {...register(f.name)} defaultValue="">
                <option value="" disabled>Seleccione…</option>
                {f.options?.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
            ) : (
              <input type={f.type ?? 'text'} {...register(f.name, { valueAsNumber: f.type === 'number' })} />
            )}
            {errors[f.name] && <small className="err">{String(errors[f.name]?.message)}</small>}
          </label>
        ))}
        <button type="submit">Guardar</button>
      </form>
      <table>
        <thead><tr>{columns.map((c) => <th key={c.label}>{c.label}</th>)}<th /></tr></thead>
        <tbody>
          {items.length === 0 && <tr><td colSpan={columns.length + 1}>Sin registros</td></tr>}
          {items.map((i) => (
            <tr key={i.id}>
              {columns.map((c) => <td key={c.label}>{c.render(i)}</td>)}
              <td><button className="link" onClick={() => onRemove(i.id)}>Eliminar</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  )
}
