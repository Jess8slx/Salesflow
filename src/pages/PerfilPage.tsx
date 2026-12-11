import Cabecera from '../components/Cabecera'
import { useAuth } from '../context/useAuth'
export default function PerfilPage() {
  const { usuario } = useAuth()
  return (
    <>
      <Cabecera titulo="Perfil" descripcion="Datos de la cuenta con la que iniciaste sesión." />
      <section className="admin-panel"><p><strong>Nombre:</strong> {usuario?.nombre}</p><p><strong>Correo:</strong> {usuario?.correo}</p></section>
    </>
  )
}
