# Configuración del Sistema de Autenticación

## Requisitos Previos

- Cuenta en [Supabase](https://supabase.com)
- Node.js 18+ y npm/yarn
- Conocimientos básicos de SQL

## Pasos de Configuración

### 1. Configurar Supabase

1. **Crear un nuevo proyecto** en Supabase
2. **Ir a Settings > API** y copiar:
   - Project URL
   - Anon public key

### 2. Configurar Variables de Entorno

Crear un archivo `.env` en la raíz del proyecto:

```bash
VITE_SUPABASE_URL=tu_url_de_supabase
VITE_SUPABASE_ANON_KEY=tu_clave_anonima
```

### 3. Configurar la Base de Datos

1. **Ir a SQL Editor** en tu proyecto de Supabase
2. **Ejecutar el script** `database-setup.sql` completo
3. **Verificar** que las tablas se crearon correctamente

### 4. Configurar Autenticación

1. **Ir a Authentication > Settings** en Supabase
2. **Habilitar** Email confirmations
3. **Configurar** redirect URLs:
   - `http://localhost:5173/login`
   - `http://localhost:5173/register`
   - `http://localhost:5173/`

### 5. Instalar Dependencias

```bash
npm install
```

### 6. Ejecutar el Proyecto

```bash
npm run dev
```

## Estructura de la Base de Datos

### Tabla `users`
- `id`: UUID (referencia a auth.users)
- `email`: Email único del usuario
- `full_name`: Nombre completo
- `role`: admin, teacher, o student
- `group_id`: ID del grupo (opcional)
- `created_at`: Timestamp de creación
- `updated_at`: Timestamp de última actualización

### Tabla `groups`
- `id`: UUID único
- `name`: Nombre del grupo
- `teacher_id`: ID del profesor asignado
- `created_at`: Timestamp de creación

### Tabla `late_arrivals`
- `id`: UUID único
- `student_id`: ID del estudiante
- `group_id`: ID del grupo
- `arrival_date`: Fecha de llegada
- `arrival_time`: Hora de llegada
- `minutes_late`: Minutos de retraso
- `reason`: Razón del retraso (opcional)
- `recorded_by`: ID del usuario que registró
- `created_at`: Timestamp de creación

## Políticas de Seguridad (RLS)

### Usuarios
- **Admin**: Acceso completo a todos los usuarios
- **Teacher**: Puede ver estudiantes y otros profesores
- **Student**: Solo puede ver su propio perfil

### Grupos
- **Todos**: Pueden ver grupos
- **Admin/Teacher**: Pueden crear, editar y eliminar grupos

### Llegadas Tarde
- **Admin/Teacher**: Pueden crear y editar registros
- **Admin**: Solo puede eliminar registros
- **Student**: Solo puede ver registros de su grupo

## Flujo de Autenticación

1. **Registro**: Usuario se registra con email y contraseña
2. **Verificación**: Supabase envía email de confirmación
3. **Login**: Usuario confirma email y puede iniciar sesión
4. **Sesión**: Se mantiene la sesión activa
5. **Logout**: Usuario cierra sesión

## Roles y Permisos

### Administrador (admin)
- Acceso completo a todas las funcionalidades
- Puede gestionar usuarios, grupos y registros
- Puede eliminar cualquier dato

### Profesor (teacher)
- Puede registrar llegadas tarde
- Puede gestionar grupos
- Puede ver estudiantes y otros profesores
- No puede eliminar registros

### Estudiante (student)
- Solo puede ver su información
- Puede ver estadísticas de su grupo
- No puede modificar datos

## Solución de Problemas

### Error de Conexión a Supabase
- Verificar variables de entorno
- Verificar URL y clave anónima
- Verificar que el proyecto esté activo

### Error de Permisos
- Verificar políticas RLS
- Verificar rol del usuario
- Verificar que las tablas existan

### Error de Autenticación
- Verificar configuración de email
- Verificar redirect URLs
- Verificar que el usuario esté confirmado

## Desarrollo Local

### Comandos Útiles

```bash
# Instalar dependencias
npm install

# Ejecutar en modo desarrollo
npm run dev

# Construir para producción
npm run build

# Ejecutar linting
npm run lint

# Vista previa de producción
npm run preview
```

### Estructura de Archivos

```
src/
├── components/          # Componentes reutilizables
│   ├── LoginForm.tsx   # Formulario de login
│   ├── RegisterForm.tsx # Formulario de registro
│   ├── ProtectedRoute.tsx # Protección de rutas
│   └── ...
├── store/              # Estado global (Zustand)
│   └── useSchoolStore.ts
├── lib/                # Configuración de librerías
│   └── supabase.ts     # Cliente de Supabase
├── types/              # Tipos TypeScript
│   └── userForms.ts    # Esquemas de validación
└── pages/              # Páginas de la aplicación
    └── ...
```

## Despliegue

### Vercel
1. Conectar repositorio de GitHub
2. Configurar variables de entorno
3. Desplegar automáticamente

### Netlify
1. Conectar repositorio de GitHub
2. Configurar variables de entorno
3. Configurar build command: `npm run build`
4. Configurar publish directory: `dist`

### Variables de Entorno en Producción
- Configurar las mismas variables en la plataforma de despliegue
- Usar URLs de producción para redirects en Supabase
- Verificar que las políticas RLS funcionen en producción


