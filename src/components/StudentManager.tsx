import { useState } from 'react'
import { useSchoolStore } from '../store/useSchoolStore'

export const StudentManager = () => {
  const { students, groups, addStudent, deleteStudent } = useSchoolStore()
  const [name, setName] = useState('')
  const [groupId, setGroupId] = useState('')

  return (
    <div>
      <h2>Alumnos</h2>
      <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Nombre del alumno" />
      <select value={groupId} onChange={(e) => setGroupId(e.target.value)}>
        <option value="">Seleccione grupo</option>
        {groups.map(g => <option key={g.id} value={g.id}>{g.name}</option>)}
      </select>
      <button onClick={() => { if (groupId) { addStudent(name, groupId); setName('') } }}>Agregar</button>

      <ul>
        {students.map(s => (
          <li key={s.id}>
            {s.name} ({groups.find(g => g.id === s.groupId)?.name})
            <button onClick={() => deleteStudent(s.id)}>Eliminar</button>
          </li>
        ))}
      </ul>
    </div>
  )
}
