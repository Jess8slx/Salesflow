import { createContext } from 'react'
export type Usuario = { nombre: string; correo: string }
export type AuthValor = {
  usuario: Usuario | null
  estaAutenticado: boolean
  iniciarSesion: (correo: string, password: string) => string | null // devuelve el error, o null si todo bien
  cerrarSesion: () => void
}
export const AuthContext = createContext<AuthValor | null>(null)
