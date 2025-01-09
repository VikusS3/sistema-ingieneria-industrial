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
    <form
      onSubmit={handleSubmit}
      className="grid grid-cols-1 md:grid-cols-2 gap-4"
    >
      <div className="flex flex-col gap-2">
        <label htmlFor="nombre">Nombre</label>
        <input
          type="text"
          id="nombre"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          required
          className="w-full p-2 border border-gray-400 rounded"
          disabled={loading}
        />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="descripcion">Descripcion</label>
        <input
          type="text"
          id="descripcion"
          value={descripcion}
          onChange={(e) => setDescripcion(e.target.value)}
          required
          className="w-full p-2 border border-gray-400 rounded"
          disabled={loading}
        />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="creado_por">Creado por</label>
        <input
          type="text"
          id="creado_por"
          value={creado_por}
          onChange={(e) => setCreadoPor(e.target.value)}
          required
          className="w-full p-2 border border-gray-400 rounded"
          disabled={loading}
        />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="estado">Estado</label>
        <select
          id="estado"
          value={estado}
          onChange={(e) => setEstado(parseInt(e.target.value))}
          required
          className="w-full p-2 border border-gray-400 rounded"
          disabled={loading}
        >
          <option value="">Seleccione un estado</option>
          <option value="1">Activo</option>
          <option value="0">Inactivo</option>
        </select>
      </div>

      <div className="flex gap-2">
        <button
          type="submit"
          className="bg-blue-500 text-white p-2 rounded"
          disabled={loading}
        >
          {loading ? "Guardando..." : "Guardar"}
        </button>
        <button
          type="button"
          className="bg-red-500 text-white p-2 rounded"
          onClick={handleCancel}
          disabled={loading}
        >
          Cancelar
        </button>
      </div>
    </form>
  );
};
