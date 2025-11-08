import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useSchoolStore } from '../store/useSchoolStore'
import { lateArrivalSchema, type LateArrivalFormValues } from '../types/forms'

const LateArrivalForm = ({
  onCreated,
}: {
  onCreated?: (data: LateArrivalFormValues) => void
}) => {
  const { 
    currentUser, 
    users, 
    groups, 
    loadUsers, 
    loadGroups, 
    createLateArrival 
  } = useSchoolStore()

  useEffect(() => {
    void loadUsers()
    void loadGroups()
  }, [loadUsers, loadGroups])

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
    watch,
  } = useForm<LateArrivalFormValues>({
    resolver: zodResolver(lateArrivalSchema),
    defaultValues: {
      studentId: '',
      groupId: '',
      arrivalDate: new Date().toISOString().slice(0, 10),
      arrivalTime: new Date().toTimeString().slice(0, 5),
      reason: '',
    },
  })

  const selectedGroupId = watch('groupId');
  const studentsInGroup = users.filter(u => 
    u.role === 'student' && u.group_id === selectedGroupId
  );

  const submit = async (values: LateArrivalFormValues) => {
    if (!currentUser) return;

    const result = await createLateArrival({
      student_id: values.studentId,
      group_id: values.groupId,
      arrival_date: values.arrivalDate,
      arrival_time: values.arrivalTime,
      reason: values.reason || null,
      recorded_by: currentUser.id,
    })

    if (!result.error) {
      reset();
    }
  }

  //TODO: cambiar el rol de admin para registrar llegadas tarde o agregar un nuevo rol para el vigilante
  /* if (!currentUser || (currentUser.role !== 'teacher' && currentUser.role !== 'admin')) {
    return <div className="text-center text-gray-600">No tienes permisos para registrar llegadas tarde.</div>
  } */

  return (
    <form onSubmit={handleSubmit(submit)} className="space-y-4">
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div>
        <label className="block text-sm font-medium">Grupo</label>
        <select
          {...register('groupId')}
          className="mt-1 w-full border rounded px-3 py-2 bg-white"
        >
          <option value="">Selecciona un grupo</option>
          {groups.map(group => (
            <option key={group.id} value={group.id}>{group.name}</option>
          ))}
        </select>
        {errors.groupId && (
          <p className="text-sm text-red-600">{errors.groupId.message}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium">Estudiante</label>
        <select
          {...register('studentId')}
          className="mt-1 w-full border rounded px-3 py-2 bg-white"
          disabled={!selectedGroupId}
        >
          <option value="">Selecciona un estudiante</option>
          {studentsInGroup.map(student => (
            <option key={student.id} value={student.id}>{student.full_name}</option>
          ))}
        </select>
        {errors.studentId && (
          <p className="text-sm text-red-600">{errors.studentId.message}</p>
        )}
      </div>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div>
        <label className="block text-sm font-medium">Fecha</label>
        <input
          type="date"
          {...register('arrivalDate')}
          className="mt-1 w-full border rounded px-3 py-2"
        />
        {errors.arrivalDate && (
          <p className="text-sm text-red-600">{errors.arrivalDate.message}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium">Hora</label>
        <input
          type="time"
          {...register('arrivalTime')}
          className="mt-1 w-full border rounded px-3 py-2"
        />
        {errors.arrivalTime && (
          <p className="text-sm text-red-600">{errors.arrivalTime.message}</p>
        )}
      </div>

      {/* <div>
        <label className="block text-sm font-medium">Minutos tarde</label>
        <input
          type="number"
          min={1}
          {...register('minutesLate')}
          className="mt-1 w-full border rounded px-3 py-2"
        />
        {errors.minutesLate && (
          <p className="text-sm text-red-600">{errors.minutesLate.message}</p>
        )}
      </div> */}
    </div>

    <div>
      <label className="block text-sm font-medium">Motivo (opcional)</label>
      <textarea
        {...register('reason')}
        rows={3}
        className="mt-1 w-full border rounded px-3 py-2"
        placeholder="Motivo de la llegada tarde..."
      />
    </div>

    <button
      type="submit"
      disabled={isSubmitting}
      className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded disabled:opacity-50"
    >
      {isSubmitting ? 'Guardando...' : 'Registrar llegada tarde'}
    </button>
  </form>
  )
}

export default LateArrivalForm;