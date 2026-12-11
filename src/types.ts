import { z } from 'zod'

export const channels = ['telefono', 'redes sociales', 'correo', 'whatsapp'] as const
export const stages = ['nuevo', 'calificado', 'propuesta', 'negociacion', 'ganada', 'perdida'] as const
export const quoteStatuses = ['enviada', 'aceptada', 'rechazada', 'sin respuesta'] as const

export const leadSchema = z.object({
  name: z.string().min(2, 'Nombre requerido'),
  company: z.string().optional(),
  email: z.string().email('Correo inválido'),
  phone: z.string().min(8, 'Teléfono inválido'),
  channel: z.enum(channels),
})
export const opportunitySchema = z.object({
  leadId: z.string().min(1, 'Seleccione un cliente'),
  title: z.string().min(3, 'Título requerido'),
  value: z.number({ invalid_type_error: 'Ingrese un valor' }).positive('Debe ser mayor a 0'),
  stage: z.enum(stages),
})
export const quoteSchema = z.object({
  opportunityId: z.string().min(1, 'Seleccione una oportunidad'),
  amount: z.number({ invalid_type_error: 'Ingrese un monto' }).positive('Debe ser mayor a 0'),
  status: z.enum(quoteStatuses),
})
export const taskSchema = z.object({
  opportunityId: z.string().min(1, 'Seleccione una oportunidad'),
  description: z.string().min(3, 'Descripción requerida'),
  dueDate: z.string().min(1, 'Fecha requerida'),
})

type WithId<T> = T & { id: string }
export type Lead = WithId<z.infer<typeof leadSchema>>
export type Opportunity = WithId<z.infer<typeof opportunitySchema>>
export type Quote = WithId<z.infer<typeof quoteSchema>>
export type Task = WithId<z.infer<typeof taskSchema>> & { done: boolean }
