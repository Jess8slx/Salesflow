import { Link } from 'react-router-dom'
import { useAuth } from '../context/useAuth'
import Logo from './Logo'
import MenuCuenta from './MenuCuenta'

export default function Navbar() {
  const { estaAutenticado } = useAuth()
  return (
    <header className="encabezado">
      <div className="encabezado-interior">
        <Link to="/" className="marca"><Logo /><span>SalesFlow</span></Link>
        {estaAutenticado ? <MenuCuenta /> : <Link to="/login" className="boton">Iniciar sesión</Link>}
      </div>
    </header>
  )
}
