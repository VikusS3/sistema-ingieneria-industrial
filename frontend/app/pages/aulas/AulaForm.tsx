"use client";

import { useAulaForm } from "@/app/hooks/useAulaForm";

interface AulaFormProps {
  aulaId?: number; // Para distinguir entre crear y editar
  onAulaChange: (id?: number) => void; // Prop para notificar al padre que se cambió el aula
}

const AulaForm: React.FC<AulaFormProps> = ({ aulaId, onAulaChange }) => {
  const {
    capacidad,
    handleCancel,
    handleSubmit,
    nombre,
    setCapacidad,
    setNombre,
  } = useAulaForm(aulaId, onAulaChange);

  return (
    <form onSubmit={handleSubmit}>
      <div className="mb-4">
        <label
          htmlFor="nombre"
          className="block text-sm font-medium text-gray-700"
        >
          Nombre del Aula
        </label>
        <input
          id="nombre"
          type="text"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          className="mt-1 p-2 w-full border rounded"
          required
        />
        <label
          htmlFor="capacidad"
          className="block text-sm font-medium text-gray-700 mt-4"
        >
          Capacidad del Aula
        </label>
        <input
          id="capacidad"
          type="number"
          value={capacidad}
          onChange={(e) => setCapacidad(Number(e.target.value))}
          className="mt-1 p-2 w-full border rounded"
          required
        />
      </div>

      <button
        type="submit"
        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition-colors"
      >
        {aulaId ? "Editar Aula" : "Agregar Aula"}
      </button>
      {aulaId && (
        <button
          type="button"
          onClick={handleCancel}
          className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600 transition-colors ml-4"
        >
          Cancelar
        </button>
      )}
    </form>
  );
};

export default AulaForm;
