import { useSchoolStore } from '../store/useSchoolStore'

export const StatsDashboard = () => {
  const { lateArrivals, students, groups } = useSchoolStore()

  const byStudent: Record<string, number> = {}
  const byGroup: Record<string, number> = {}

  lateArrivals.forEach(l => {
    byStudent[l.studentId] = (byStudent[l.studentId] || 0) + 1
    const student = students.find(s => s.id === l.studentId)
    if (student) {
      byGroup[student.groupId] = (byGroup[student.groupId] || 0) + 1
    }
  })

  return (
    <div>
      <h2>Estadísticas</h2>
      <h3>Por Estudiante</h3>
      <ul>
        {Object.entries(byStudent).map(([id, count]) => {
          const student = students.find(s => s.id === id)
          console.log("🚀 ~ StatsDashboard ~ student:", student)
          return (
            <li key={id}>
              {student?.name}: {count}
            </li>
          )
        })}
      </ul>

      <h3>Por Grupo</h3>
      <ul>
        {Object.entries(byGroup).map(([id, count]) => {
          const group = groups.find(g => g.id === id)
          return <li key={id}>{group?.name}: {count}</li>
        })}
      </ul>
    </div>
  )
}
