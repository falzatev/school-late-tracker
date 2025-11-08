import { useState, useEffect } from "react";
import { useSchoolStore } from "../store/useSchoolStore";
import { useForm } from "react-hook-form";
import { groupSchema, type GroupFormValues } from "../types/groupForms";
import { zodResolver } from "@hookform/resolvers/zod";

interface GroupFormProps {
  groupId?: string; // Si se proporciona, es modo edición
  onSuccess?: () => void;
  onCancel?: () => void;
}

export const GroupForm = ({
  groupId,
  onSuccess,
  onCancel,
}: GroupFormProps) => {
  const [isLoading, setIsLoading] = useState(false);
  const { groups, users, loadGroups, loadUsers, createGroup, updateGroup } =
    useSchoolStore();

  // Buscar el grupo si estamos editando
  const groupToEdit = groupId ? groups.find((g) => g.id === groupId) : null;

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
    reset,
    setValue,
  } = useForm<GroupFormValues>({
    resolver: zodResolver(groupSchema),
    defaultValues: {
      name: "",
    },
    mode: "onChange", // Validación en tiempo real
  });

  // Cargar datos y establecer valores por defecto
  useEffect(() => {
    void loadGroups();
    void loadUsers();
  }, [loadGroups, loadUsers]);

  useEffect(() => {
    if (groupToEdit) {
      setValue('name', groupToEdit.name)
      // setValue('teacherId', groupToEdit.teacher_id || '')
      // Si tienes campo description en tu tabla groups, descomenta:
      // setValue('description', groupToEdit.description || '')
    }
  }, [groupToEdit, setValue])

  const onSubmit = async (values: GroupFormValues) => {
    setIsLoading(true)
    
    try {
      let result
      
      if (groupId) {
        // Modo edición
        result = await updateGroup(groupId, {
          name: values.name,
          // Si tienes campo description:
          // description: values.description,
        })
      } else {
        // Modo creación
        result = await createGroup(values.name)
      }

      if (result?.error) {
        alert(`Error: ${result.error}`)
        return
      }

      // Éxito
      reset()
      onSuccess?.()
      
      // Mostrar mensaje de éxito
      const message = groupId ? 'Grupo actualizado correctamente' : 'Grupo creado correctamente'
      alert(message)
      
    } catch (error) {
      console.error('Error submitting form:', error)
      alert('Error inesperado. Intenta de nuevo.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleCancel = () => {
    reset()
    onCancel?.()
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-xl font-semibold mb-6">
        {groupId ? 'Editar Grupo' : 'Crear Nuevo Grupo'}
      </h2>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Nombre del grupo */}
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
            Nombre del Grupo *
          </label>
          <input
            id="name"
            type="text"
            {...register('name')}
            className={`
              w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500
              ${errors.name ? 'border-red-300 focus:ring-red-500 focus:border-red-500' : 'border-gray-300'}
            `}
            placeholder="Ej: 3°A, 4°B, 5°C..."
            disabled={isLoading}
          />
          {errors.name && (
            <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>
          )}
        </div>

        

        {/* Botones de acción */}
        <div className="flex justify-end space-x-3 pt-4 border-t">
          <button
            type="button"
            onClick={handleCancel}
            disabled={isLoading}
            className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50"
          >
            Cancelar
          </button>
          
          <button
            type="submit"
            disabled={isLoading || !isValid}
            className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <span className="flex items-center">
                <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Guardando...
              </span>
            ) : (
              groupId ? 'Actualizar Grupo' : 'Crear Grupo'
            )}
          </button>
        </div>
      </form>
    </div>
  );
};
