"use client";
import { useProgramaForm } from "@/src/app/hooks/Programas/useProgramaForm";

interface ProgramaFormProps {
  programaId?: number;
  onProgramaChange: (id?: number) => void;
  onSubmitSuccess?: () => void;
}

export default function ProgramaForm({
  programaId,
  onProgramaChange,
  onSubmitSuccess,
}: ProgramaFormProps) {
  const {
    codigo,
    nombre,
    descripcion,
    loading,
    setCodigo,
    setDescripcion,
    setNombre,
    handleSubmit,
    handleCancel,
  } = useProgramaForm(programaId, onProgramaChange, onSubmitSuccess);

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        <label htmlFor="codigo">Código</label>
        <input
          type="text"
          id="codigo"
          value={codigo}
          onChange={(e) => setCodigo(e.target.value)}
          required
          disabled={loading}
          className="w-full p-2 border border-gray-400 rounded"
        />
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="nombre">Nombre</label>
        <input
          type="text"
          id="nombre"
          disabled={loading}
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          required
          className="w-full p-2 border border-gray-400 rounded"
        />
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="descripcion">Descripción</label>
        <textarea
          id="descripcion"
          disabled={loading}
          value={descripcion}
          onChange={(e) => setDescripcion(e.target.value)}
          required
          className="w-full p-2 border border-gray-400 rounded resize-none"
        />
      </div>
      <div className="flex gap-4">
        <button
          type="submit"
          className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
        >
          {loading ? "Guardando..." : "Guardar"}
        </button>
        <button
          type="button"
          onClick={handleCancel}
          className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
        >
          Limpiar
        </button>
      </div>
    </form>
  );
}
