import { useEffect, useState } from 'react'
import { useSchoolStore } from '../store/useSchoolStore'
import { GroupForm } from './GroupForm'

const GroupManager = () => {
  const [showForm, setShowForm] = useState(false)
  const [editingGroupId, setEditingGroupId] = useState<string | null>(null)
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null)
  
  const { 
    groups, 
    users, 
    loadGroups, 
    loadUsers, 
    deleteGroup,
    currentUser 
  } = useSchoolStore()

  useEffect(() => {
    void loadGroups()
    void loadUsers()
  }, [loadGroups, loadUsers])

  const handleCreateGroup = () => {
    setEditingGroupId(null)
    setShowForm(true)
  }

  const handleEditGroup = (groupId: string) => {
    setEditingGroupId(groupId)
    setShowForm(true)
  }

  const handleDeleteGroup = async (groupId: string) => {
    console.log("🚀 ~ handleDeleteGroup ~ currentUser:", currentUser)
    if (!currentUser || (currentUser.role !== 'admin' && currentUser.role !== 'teacher')) {
      alert('No tienes permisos para eliminar grupos')
      return
    }

    // Verificar si el grupo tiene estudiantes
    const studentsInGroup = users.filter(user => 
      user.role === 'student' && user.group_id === groupId
    )

    if (studentsInGroup.length > 0) {
      alert(`No puedes eliminar este grupo porque tiene ${studentsInGroup.length} estudiante(s) asignado(s). Primero mueve o elimina los estudiantes.`)
      return
    }

    const confirmed = confirm('¿Estás seguro de que quieres eliminar este grupo? Esta acción no se puede deshacer.')
    if (!confirmed) return

    const result = await deleteGroup(groupId)
    if (result?.error) {
      alert(`Error al eliminar: ${result.error}`)
    } else {
      alert('Grupo eliminado correctamente')
    }
  }

  const handleFormSuccess = () => {
    setShowForm(false)
    setEditingGroupId(null)
  }

  const handleFormCancel = () => {
    setShowForm(false)
    setEditingGroupId(null)
  }

  // Verificar permisos
  /* const canManageGroups = currentUser && 
    (currentUser.role === 'admin' || currentUser.role === 'teacher')

  if (!canManageGroups) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <div className="text-center text-gray-600">
          No tienes permisos para gestionar grupos.
        </div>
      </div>
    )
  } */

  return (
    <div className="max-w-4xl mx-auto p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Gestión de Grupos</h1>
        <button
          onClick={handleCreateGroup}
          className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        >
          Crear Nuevo Grupo
        </button>
      </div>

      {/* Formulario */}
      {showForm && (
        <div className="mb-8">
          <GroupForm
            groupId={editingGroupId || undefined}
            onSuccess={handleFormSuccess}
            onCancel={handleFormCancel}
          />
        </div>
      )}

      {/* Lista de grupos */}
      <div className="bg-white shadow-md rounded-lg overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-medium text-gray-900">Grupos Existentes</h2>
        </div>
        
        {groups.length === 0 ? (
          <div className="px-6 py-8 text-center text-gray-500">
            No hay grupos creados. Crea el primer grupo para comenzar.
          </div>
        ) : (
          <div className="divide-y divide-gray-200">
            {groups.map(group => {
              const teacher = users.find(u => u.id === group.teacher_id)
              const studentsInGroup = users.filter(u => 
                u.role === 'student' && u.group_id === group.id
              )
              
              return (
                <div key={group.id} className="px-6 py-4 hover:bg-gray-50">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <h3 className="text-lg font-medium text-gray-900">{group.name}</h3>
                      <div className="mt-1 text-sm text-gray-500 space-y-1">
                        {teacher && (
                          <p>Profesor: {teacher.full_name}</p>
                        )}
                        <p>Estudiantes: {studentsInGroup.length}</p>
                        <p>Creado: {new Date(group.created_at).toLocaleDateString('es-ES')}</p>
                      </div>
                    </div>
                    
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleEditGroup(group.id)}
                        className="px-3 py-1 text-sm text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded"
                      >
                        Editar
                      </button>
                      
                      <button
                        onClick={() => handleDeleteGroup(group.id)}
                        disabled={studentsInGroup.length > 0}
                        className={`px-3 py-1 text-sm rounded ${
                          studentsInGroup.length > 0
                            ? 'text-gray-400 cursor-not-allowed'
                            : 'text-red-600 hover:text-red-800 hover:bg-red-50'
                        }`}
                        title={
                          studentsInGroup.length > 0
                            ? 'No se puede eliminar un grupo con estudiantes'
                            : 'Eliminar grupo'
                        }
                      >
                        Eliminar
                      </button>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}

export default GroupManager