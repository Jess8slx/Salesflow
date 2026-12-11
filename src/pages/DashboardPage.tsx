import Cabecera from '../components/Cabecera'
import Metrica from '../components/Metrica'
import { selectMetrics, useAppSelector } from '../store'
import { stages } from '../types'
import { quetzales, tono } from '../utils/formato'

export default function DashboardPage() {
  const m = useAppSelector(selectMetrics)
  const opps = useAppSelector((s) => s.opportunities)
  const tareas = useAppSelector((s) => s.tasks)
  const titulo = (id: string) => opps.find((o) => o.id === id)?.title ?? '-'
  const proximas = tareas.filter((t) => !t.done).sort((a, b) => a.dueDate.localeCompare(b.dueDate)).slice(0, 5)
  const max = Math.max(1, ...stages.map((e) => opps.filter((o) => o.stage === e).length))
  const num = (n: number) => String(Math.round(n))
  return (
    <>
      <Cabecera titulo="Dashboard" descripcion="Resumen del proceso comercial: oportunidades, valor de las negociaciones y pendientes del equipo." />
      <div className="metricas">
        <Metrica titulo="Oportunidades abiertas" valor={m.openCount} formato={num} nota="En proceso de negociación" />
        <Metrica titulo="Valor en negociación" valor={m.openValue} formato={quetzales} nota="Suma de oportunidades abiertas" />
        <Metrica titulo="Ventas ganadas" valor={m.wonValue} formato={quetzales} nota={`${m.lostCount} perdidas`} />
        <Metrica titulo="Tareas pendientes" valor={m.pendingTasks} formato={num} nota="Seguimientos por hacer" />
        <Metrica titulo="Cotizaciones sin respuesta" valor={m.unansweredQuotes} formato={num} nota="Enviadas o sin respuesta" />
      </div>
      <section className="admin-panel">
        <h2>Embudo por etapa</h2>
        <ul className="embudo">
          {stages.map((e) => {
            const n = opps.filter((o) => o.stage === e).length
            return (
              <li key={e}>
                <span className="embudo-etapa">{e}</span>
                <span className="embudo-barra"><span style={{ width: `${(n / max) * 100}%`, background: `var(--${tono(e)})` }} /></span>
                <span className="embudo-n">{n}</span>
              </li>
            )
          })}
        </ul>
      </section>
      <section className="admin-panel">
        <h2>Próximos seguimientos</h2>
        {proximas.length === 0 ? <p className="aviso-suave">No hay tareas pendientes.</p> : (
          <ul className="lista-simple">{proximas.map((t) => <li key={t.id}><strong>{t.dueDate}</strong> · {t.description} <span className="aviso-suave">({titulo(t.opportunityId)})</span></li>)}</ul>
        )}
      </section>
    </>
  )
}
