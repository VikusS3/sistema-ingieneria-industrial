"use client";

import { useAulaForm } from "@/src/app/hooks/Aulas/useAulaForm";

interface AulaFormProps {
  aulaId?: number; // Para distinguir entre crear y editar
  onAulaChange: (id?: number) => void; // Prop para notificar al padre que se cambió el aula
  onSubmitSuccess?: () => void; // Prop para notificar al padre que se guardó el aula
}

const AulaForm: React.FC<AulaFormProps> = ({
  aulaId,
  onAulaChange,
  onSubmitSuccess,
}) => {
  const {
    capacidad,
    handleCancel,
    handleSubmit,
    nombre,
    setCapacidad,
    loading,
    setNombre,
  } = useAulaForm(aulaId, onAulaChange, onSubmitSuccess);

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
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
        <label htmlFor="capacidad">Capacidad</label>
        <input
          type="number"
          id="capacidad"
          value={capacidad}
          onChange={(e) => setCapacidad(parseInt(e.target.value))}
          required
          className="w-full p-2 border border-gray-400 rounded"
          disabled={loading}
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
};

export default AulaForm;
