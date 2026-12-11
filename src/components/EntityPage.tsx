import type { ReactNode } from 'react'
import { useForm, FieldValues } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import type { ZodTypeAny } from 'zod'
import { Plus } from 'lucide-react'
import Cabecera from './Cabecera'

export type Field = { name: string; label: string; type?: 'text' | 'number' | 'date' | 'select'; options?: { value: string; label: string }[] }
type Props<T extends { id: string }> = {
  title: string; descripcion: string; schema: ZodTypeAny; fields: Field[]; items: T[]
  columns: { label: string; render: (item: T) => ReactNode }[]
  barra?: ReactNode // filtros / búsqueda entre el formulario y la tabla
  vacio?: string
  onAdd: (values: FieldValues) => void
  onRemove: (id: string) => void
}

// Componente genérico: cabecera + formulario validado con Zod + tabla
export default function EntityPage<T extends { id: string }>({ title, descripcion, schema, fields, items, columns, barra, vacio = 'Aún no hay registros.', onAdd, onRemove }: Props<T>) {
  const { register, handleSubmit, reset, formState: { errors } } = useForm<FieldValues>({ resolver: zodResolver(schema) })
  const enviar = handleSubmit((v) => { onAdd(v); reset() })
  return (
    <>
      <Cabecera titulo={title} descripcion={descripcion} />
      <section className="admin-panel">
        <div className="panel-cabecera"><h2>Nuevo registro</h2></div>
        <form onSubmit={enviar} className="campos-form" noValidate>
          {fields.map((f) => (
            <label key={f.name} className="campo-form">
              {f.label}
              {f.type === 'select' ? (
                <select {...register(f.name)} defaultValue="">
                  <option value="" disabled>Seleccione…</option>
                  {f.options?.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
                </select>
              ) : <input type={f.type ?? 'text'} {...register(f.name, { valueAsNumber: f.type === 'number' })} />}
              {errors[f.name] && <span role="alert" className="campo-error">{String(errors[f.name]?.message)}</span>}
            </label>
          ))}
          <button type="submit" className="boton"><Plus size={18} aria-hidden="true" />Guardar</button>
        </form>
      </section>
      {barra}
      <section className="admin-panel">
        {items.length === 0 ? <p className="aviso-suave" role="status">{vacio}</p> : (
          <div className="tabla-scroll">
            <table className="tabla">
              <thead><tr>{columns.map((c) => <th key={c.label}>{c.label}</th>)}<th /></tr></thead>
              <tbody>
                {items.map((i) => (
                  <tr key={i.id}>
                    {columns.map((c) => <td key={c.label}>{c.render(i)}</td>)}
                    <td><button type="button" className="boton boton-chico boton-peligro" onClick={() => onRemove(i.id)}>Eliminar</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </>
  )
}
