"use client";
import { useFormularios } from "@/src/app/hooks/Formularios/useFormulario";

interface FormularioListProps {
  formularioId?: number;
  onFormularioChange: (id?: number) => void;
  onSubmitSuccess: () => void;
}

export const FormularioForm: React.FC<FormularioListProps> = ({
  formularioId,
  onFormularioChange,
  onSubmitSuccess,
}) => {
  const {
    nombre,
    descripcion,
    handleCancel,
    handleSubmit,
    creado_por,
    setCreadoPor,
    setNombre,
    setDescripcion,
    estado,
    setEstado,
    loading,
  } = useFormularios(false, formularioId, onFormularioChange, onSubmitSuccess);

  return (
    <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-6">
      <div className="flex flex-col gap-2">
        <label htmlFor="nombre" className="font-semibold text-gray-700">
          Nombre
        </label>
        <input
          type="text"
          id="nombre"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          required
          className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          disabled={loading}
        />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="descripcion" className="font-semibold text-gray-700">
          Descripcion
        </label>
        <input
          type="text"
          id="descripcion"
          value={descripcion}
          onChange={(e) => setDescripcion(e.target.value)}
          required
          className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          disabled={loading}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="col-span-1 flex flex-col gap-2">
          <label htmlFor="creado_por" className="font-semibold text-gray-700">
            Creado por
          </label>
          <input
            type="text"
            id="creado_por"
            value={creado_por}
            onChange={(e) => setCreadoPor(e.target.value)}
            required
            className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            disabled={loading}
          />
        </div>

        <div className="col-span-1 flex flex-col gap-2">
          <label htmlFor="estado" className="font-semibold text-gray-700">
            Estado
          </label>
          <select
            id="estado"
            value={estado}
            onChange={(e) => setEstado(parseInt(e.target.value))}
            required
            className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            disabled={loading}
          >
            <option value="">Seleccione un estado</option>
            <option value="1">Activo</option>
            <option value="0">Inactivo</option>
          </select>
        </div>
      </div>

      <div className="flex gap-4 mt-4">
        <button
          type="submit"
          className="bg-blue-600 text-white p-3 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          disabled={loading}
        >
          {loading ? "Guardando..." : "Guardar"}
        </button>
        <button
          type="button"
          className="bg-red-600 text-white p-3 rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500"
          onClick={handleCancel}
          disabled={loading}
        >
          Cancelar
        </button>
      </div>
    </form>
  );
};
