export const quetzales = (n: number) => `Q${Number(n).toLocaleString('es-GT', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
export const normalizar = (t: string) => t.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '')
// Cada etapa/estado usa uno de los colores pastel de la paleta
const TONOS: Record<string, string> = {
  nuevo: 'celeste', calificado: 'lavanda', propuesta: 'durazno', negociacion: 'rosa', ganada: 'menta', perdida: 'error',
  enviada: 'celeste', aceptada: 'menta', rechazada: 'error', 'sin respuesta': 'durazno',
}
export const tono = (v: string) => TONOS[v] ?? 'lavanda'
export const iniciales = (n: string) => n.split(/\s+/).filter(Boolean).slice(0, 2).map((p) => p[0]).join('').toUpperCase() || '?'
