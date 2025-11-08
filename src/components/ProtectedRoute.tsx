import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useSchoolStore } from '../store/useSchoolStore'

interface ProtectedRouteProps {
  children: React.ReactNode
  requiredRole?: 'admin' | 'teacher' | 'student'
}

export default function ProtectedRoute({ children, requiredRole }: ProtectedRouteProps) {
  const currentUser = useSchoolStore(s => s.currentUser)
  const getCurrentUser = useSchoolStore(s => s.getCurrentUser)
  const navigate = useNavigate()

  useEffect(() => {
    const checkAuth = async () => {
      await getCurrentUser()
    }
    checkAuth()
  }, [getCurrentUser])

  useEffect(() => {
    if (currentUser === null) {
      // Usuario no autenticado, redirigir al login
      navigate('/login')
    } else if (requiredRole && currentUser.role !== requiredRole) {
      // Usuario no tiene el rol requerido
      if (requiredRole === 'admin' && currentUser.role !== 'admin') {
        navigate('/unauthorized')
      } else if (requiredRole === 'teacher' && !['admin', 'teacher'].includes(currentUser.role)) {
        navigate('/unauthorized')
      }
    }
  }, [currentUser, requiredRole, navigate])

  // Mostrar loading mientras se verifica la autenticación
  if (currentUser === null) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Verificando autenticación...</p>
        </div>
      </div>
    )
  }

  // Verificar rol si es requerido
  if (requiredRole) {
    if (requiredRole === 'admin' && currentUser.role !== 'admin') {
      return (
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-red-600 mb-4">Acceso Denegado</h1>
            <p className="text-gray-600">No tienes permisos para acceder a esta página.</p>
          </div>
        </div>
      )
    }
    
    if (requiredRole === 'teacher' && !['admin', 'teacher'].includes(currentUser.role)) {
      return (
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-red-600 mb-4">Acceso Denegado</h1>
            <p className="text-gray-600">Solo profesores y administradores pueden acceder a esta página.</p>
          </div>
        </div>
      )
    }
  }

  return <>{children}</>
}





