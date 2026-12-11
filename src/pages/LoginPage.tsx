import { FormEvent, useState } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/useAuth'

export default function LoginPage() {
  const [correo, setCorreo] = useState('admin@salesflow.com')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const { iniciarSesion, estaAutenticado } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  if (estaAutenticado) return <Navigate to="/" replace />
  const enviar = (e: FormEvent) => {
    e.preventDefault()
    const err = iniciarSesion(correo, password)
    if (err) setError(err)
    else navigate((location.state as { desde?: string } | null)?.desde || '/')
  }
  return (
    <main className="pagina-formulario">
      <h1>Iniciar sesión</h1>
      <form onSubmit={enviar}>
        <label>Correo<input type="email" value={correo} onChange={(e) => setCorreo(e.target.value)} required /></label>
        <label>Contraseña<input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required /></label>
        {error && <p role="alert">{error}</p>}
        <button type="submit" className="boton boton-ancho">Ingresar</button>
      </form>
      <p className="auth-alterno">Demo: admin@salesflow.com / 123456</p>
    </main>
  )
}
