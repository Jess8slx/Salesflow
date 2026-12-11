import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ChevronDown, LogOut, User } from 'lucide-react'
import { useAuth } from '../context/useAuth'
import { iniciales } from '../utils/formato'

export default function MenuCuenta() {
  const { usuario, cerrarSesion } = useAuth()
  const navigate = useNavigate()
  const [abierto, setAbierto] = useState(false)
  const caja = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!abierto) return
    const fuera = (e: PointerEvent) => { if (!caja.current?.contains(e.target as Node)) setAbierto(false) }
    const tecla = (e: KeyboardEvent) => { if (e.key === 'Escape') setAbierto(false) }
    document.addEventListener('pointerdown', fuera)
    document.addEventListener('keydown', tecla)
    return () => { document.removeEventListener('pointerdown', fuera); document.removeEventListener('keydown', tecla) }
  }, [abierto])
  return (
    <div className="cuenta" ref={caja}>
      <button type="button" className="cuenta-boton" aria-expanded={abierto} aria-haspopup="true" onClick={() => setAbierto(!abierto)}>
        <span className="avatar" aria-hidden="true">{iniciales(usuario?.nombre ?? '')}</span>
        <span className="cuenta-datos"><span className="cuenta-nombre">{usuario?.nombre}</span><span className="cuenta-rol">Mi cuenta</span></span>
        <ChevronDown size={18} aria-hidden="true" />
      </button>
      {abierto && (
        <div className="cuenta-menu">
          <Link to="/perfil" className="cuenta-item" onClick={() => setAbierto(false)}><User size={18} /> Perfil</Link>
          <div className="cuenta-separador" />
          <button type="button" className="cuenta-item" onClick={() => { cerrarSesion(); navigate('/login') }}><LogOut size={18} /> Cerrar sesión</button>
        </div>
      )}
    </div>
  )
}
