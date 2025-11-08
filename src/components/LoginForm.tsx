import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useSchoolStore } from '../store/useSchoolStore'

const loginSchema = z.object({
  email: z.string()
    .email('Email inválido')
    .min(1, 'Email requerido'),
  password: z.string()
    .min(1, 'Contraseña requerida'),
})

type LoginFormValues = z.infer<typeof loginSchema>

export default function LoginForm() {
  const [isLogin, setIsLogin] = useState(true)
  const signIn = useSchoolStore(s => s.signIn)
  const signUp = useSchoolStore(s => s.signUp)
  const isLoading = useSchoolStore(s => s.isLoading)
  
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    reset
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema)
  })

  const watchedPassword = watch('password')
  
  const onSubmit = async (data: LoginFormValues) => {
    if (isLogin) {
      const result = await signIn(data.email, data.password)
      if (result.error) {
        alert(result.error)
      }
    } else {
      // Para registro, necesitamos campos adicionales
      const fullName = prompt('Ingresa tu nombre completo:')
      if (!fullName) return
      
      const role = prompt('Selecciona tu rol (admin/teacher/student):') as 'admin' | 'teacher' | 'student'
      if (!['admin', 'teacher', 'student'].includes(role)) return
      
      const result = await signUp(data.email, data.password, fullName, role)
      console.log("🚀 ~ onSubmit ~ result:", result)
      if (result.error) {
        alert(result.error)
      } else {
        alert('Usuario creado exitosamente. Por favor, verifica tu email.')
      }
    }
  }

  const toggleMode = () => {
    setIsLogin(!isLogin)
    reset()
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            {isLogin ? 'Iniciar Sesión' : 'Crear Cuenta'}
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            {isLogin ? 'Accede a tu cuenta' : 'Regístrate para comenzar'}
          </p>
        </div>
        
        <form className="mt-8 space-y-6" onSubmit={handleSubmit(onSubmit)}>
          <div className="rounded-md shadow-sm -space-y-px">
            <div>
              <label htmlFor="email" className="sr-only">
                Email
              </label>
              <input
                {...register('email')}
                id="email"
                type="email"
                autoComplete="email"
                className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-t-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm"
                placeholder="Email"
              />
              {errors.email && (
                <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
              )}
            </div>
            <div>
              <label htmlFor="password" className="sr-only">
                Contraseña
              </label>
              <input
                {...register('password')}
                id="password"
                type="password"
                autoComplete={isLogin ? 'current-password' : 'new-password'}
                className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-b-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm"
                placeholder="Contraseña"
              />
              {errors.password && (
                <p className="mt-1 text-sm text-red-600">{errors.password.message}</p>
              )}
            </div>
          </div>

          <div>
            <button
              type="submit"
              disabled={isLoading}
              className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
            >
              {isLoading ? 'Procesando...' : (isLogin ? 'Iniciar Sesión' : 'Crear Cuenta')}
            </button>
          </div>

          <div className="text-center">
            <button
              type="button"
              onClick={toggleMode}
              className="text-indigo-600 hover:text-indigo-500 text-sm"
            >
              {isLogin ? '¿No tienes cuenta? Regístrate' : '¿Ya tienes cuenta? Inicia sesión'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

