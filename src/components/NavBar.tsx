import { NavLink } from 'react-router-dom'
import { useSchoolStore } from '../store/useSchoolStore'

export default function NavBar() {
  const currentUser = useSchoolStore(s => s.currentUser)
  const signOut = useSchoolStore(s => s.signOut)
  
  const base = 'px-3 py-2 rounded hover:bg-gray-200'
  const active = 'bg-gray-300'

  const handleSignOut = async () => {
    await signOut()
  }

  if (!currentUser) {
    return null // No mostrar navbar si no hay usuario autenticado
  }

  return (
    <nav className="bg-white border-b">
      <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <NavLink to="/" className={({ isActive }) => `${base} ${isActive ? active : ''}`}>
            Inicio
          </NavLink>
          <NavLink to="/late" className={({ isActive }) => `${base} ${isActive ? active : ''}`}>
            Registrar tarde
          </NavLink>
          <NavLink to="/students" className={({ isActive }) => `${base} ${isActive ? active : ''}`}>
            Estudiantes
          </NavLink>
          <NavLink to="/groups" className={({ isActive }) => `${base} ${isActive ? active : ''}`}>
            Grupos
          </NavLink>
          <NavLink to="/stats" className={({ isActive }) => `${base} ${isActive ? active : ''}`}>
            Estadísticas
          </NavLink>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="text-sm text-gray-600">
            <span className="font-medium">{currentUser.full_name}</span>
            <span className="ml-2 px-2 py-1 text-xs bg-gray-100 rounded-full">
              {currentUser.role === 'admin' ? 'Admin' : 
               currentUser.role === 'teacher' ? 'Profesor' : 'Estudiante'}
            </span>
          </div>
          <button
            onClick={handleSignOut}
            className="px-3 py-2 text-sm text-red-600 hover:text-red-800 hover:bg-red-50 rounded"
          >
            Cerrar Sesión
          </button>
        </div>
      </div>
    </nav>
  )
}