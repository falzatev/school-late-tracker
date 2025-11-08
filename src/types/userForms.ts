import { z } from 'zod'

export const userSchema = z.object({
    email: z.string()
      .email('Email inválido')
      .min(1, 'Email requerido'), 
    fullName: z.string()
      .min(2, 'El nombre debe tener al menos 2 caracteres')
      .max(100, 'El nombre no puede exceder 100 caracteres')
      .regex(/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/, 'Solo letras y espacios'),
    role: z.enum(['admin', 'teacher', 'student'], {
      required_error: 'Debes seleccionar un rol',
    }),
    groupId: z.string().optional(),
    password: z.string()
      .min(6, 'La contraseña debe tener al menos 6 caracteres')
      .optional(),
    confirmPassword: z.string().optional(),
  }).refine((data) => {
    // Si es estudiante, debe tener grupo asignado
    if (data.role === 'student' && !data.groupId) {
      return false
    }
    return true
  }, {
    message: "Los estudiantes deben tener un grupo asignado",
    path: ["groupId"],
  }).refine((data) => {
    // Si se proporciona contraseña, debe coincidir con confirmación
    if (data.password && data.password !== data.confirmPassword) {
      return false
    }
    return true
  }, {
    message: "Las contraseñas no coinciden",
    path: ["confirmPassword"],
  })
  
  export type UserFormValues = z.infer<typeof userSchema>