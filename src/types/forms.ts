import { z } from 'zod'

/* export const lateArrivalSchema = z.object({
  student: z.string().min(1, 'Selecciona estudiante'),
  group: z.string().min(1, 'Selecciona grupo'),
  date: z.string().min(1, 'Requerida'),
  minutesLate: z.coerce.number().int().min(1, 'Mínimo 1'),
  reason: z.string().max(200).optional(),
}) */

  export const lateArrivalSchema = z.object({
    studentId: z.string().min(1, 'Selecciona un estudiante'),
    groupId: z.string().min(1, 'Selecciona un grupo'),
    arrivalDate: z.string().min(1, 'Fecha requerida'),
    arrivalTime: z.string().min(1, 'Hora requerida'),
    /* minutesLate: z.coerce.number().int().min(1, 'Mínimo 1 minuto'), */
    reason: z.string().max(200).optional(),
  })
  
export type LateArrivalFormValues = z.infer<typeof lateArrivalSchema>