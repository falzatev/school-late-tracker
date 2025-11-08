import { Link } from 'react-router-dom'

export default function Home() {
  const card = 'bg-white rounded shadow p-5 hover:shadow-md transition'
  const title = 'text-lg font-semibold mb-2'
  const desc = 'text-sm text-gray-600'
  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Registro de Llegadas Tarde</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <Link to="/late" className={card}>
          <div className={title}>Registrar llegada tarde</div>
          <div className={desc}>Añade un registro rápido de tardanza.</div>
        </Link>
        <Link to="/students" className={card}>
          <div className={title}>Gestionar estudiantes</div>
          <div className={desc}>Creación, eliminación y edición de estudiantes.</div>
        </Link>
        <Link to="/groups" className={card}>
          <div className={title}>Gestionar grupos</div>
          <div className={desc}>Organiza estudiantes por grupos.</div>
        </Link>
        <Link to="/stats" className={card}>
          <div className={title}>Estadísticas</div>
          <div className={desc}>Visualiza métricas y tendencias.</div>
        </Link>
      </div>
    </div>
  )
}