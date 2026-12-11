import { NavLink, Outlet } from 'react-router-dom'
import { Briefcase, FileText, LayoutDashboard, ListChecks, Users } from 'lucide-react'

const SECCIONES = [
  { a: '/', texto: 'Dashboard', icono: LayoutDashboard, exacta: true },
  { a: '/clientes', texto: 'Clientes', icono: Users },
  { a: '/oportunidades', texto: 'Oportunidades', icono: Briefcase },
  { a: '/cotizaciones', texto: 'Cotizaciones', icono: FileText },
  { a: '/seguimientos', texto: 'Seguimientos', icono: ListChecks },
]

export default function Layout() {
  return (
    <main className="admin">
      <div className="admin-interior admin-estructura">
        <aside className="admin-lateral" aria-label="Navegación">
          <p className="admin-lateral-titulo">Panel comercial</p>
          <nav>
            <ul className="admin-menu">
              {SECCIONES.map(({ a, texto, icono: Icono, exacta }) => (
                <li key={a}><NavLink to={a} end={exacta} className="admin-menu-enlace"><Icono size={20} aria-hidden="true" />{texto}</NavLink></li>
              ))}
            </ul>
          </nav>
        </aside>
        <div className="admin-contenido"><Outlet /></div>
      </div>
    </main>
  )
}
