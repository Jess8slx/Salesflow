import { ReactNode, useState } from 'react'
import { AuthContext, Usuario } from './AuthContext'

const CLAVE = 'salesflow-sesion'
// Sin backend: usuario de demostración
const USUARIOS = [{ nombre: 'Equipo Comercial', correo: 'admin@salesflow.com', password: '123456' }]

const leer = (): Usuario | null => { try { return JSON.parse(localStorage.getItem(CLAVE) ?? 'null') } catch { return null } }

export function AuthProvider({ children }: { children: ReactNode }) {
  const [usuario, setUsuario] = useState<Usuario | null>(leer)
  const iniciarSesion = (correo: string, password: string) => {
    const u = USUARIOS.find((x) => x.correo === correo.trim().toLowerCase() && x.password === password)
    if (!u) return 'Correo o contraseña incorrectos'
    const sesion = { nombre: u.nombre, correo: u.correo }
    localStorage.setItem(CLAVE, JSON.stringify(sesion))
    setUsuario(sesion)
    return null
  }
  const cerrarSesion = () => { localStorage.removeItem(CLAVE); setUsuario(null) }
  return <AuthContext.Provider value={{ usuario, estaAutenticado: !!usuario, iniciarSesion, cerrarSesion }}>{children}</AuthContext.Provider>
}
