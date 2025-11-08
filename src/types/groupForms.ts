import { z } from 'zod'

// Schema para grupos
export const groupSchema = z.object({
  name: z.string()
    .min(2, 'El nombre debe tener al menos 2 caracteres')
    .max(50, 'El nombre no puede exceder 50 caracteres')
    .regex(/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s0-9]+$/, 'Solo letras, números y espacios'),
  /* teacherId: z.string().optional(), */
  /* description: z.string()
    .max(200, 'La descripción no puede exceder 200 caracteres')
    .optional(), */
})

export type GroupFormValues = z.infer<typeof groupSchema>

// Schema para editar grupos
export const groupEditSchema = groupSchema.extend({
  id: z.string().min(1, 'ID requerido'),
})

export type GroupEditFormValues = z.infer<typeof groupEditSchema>