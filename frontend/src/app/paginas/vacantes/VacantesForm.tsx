"use client";
import { useVacanteForm } from "@/src/app/hooks/Vacantes/useVacantesForm";
import { VacantesFormProps } from "@/src/app/types/Vacantes";

export default function VacantesForm({
  vacanteId,
  onVacanteChange,
  onSubmitSuccess,
}: VacantesFormProps) {
  const {
    programa,
    vacantes_disponibles,
    loading,
    setPrograma,
    setVacantes_disponibles,
    handleSubmit,
    handleCancel,
  } = useVacanteForm(vacanteId, onVacanteChange, onSubmitSuccess);

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        <label htmlFor="programa">Programa</label>
        <input
          type="text"
          id="programa"
          value={programa}
          onChange={(e) => setPrograma(e.target.value)}
          required
          disabled={loading}
          className="w-full p-2 border border-gray-400 rounded"
        />
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="vacantes_disponibles">Vacantes Disponibles</label>
        <input
          type="number"
          id="vacantes_disponibles"
          value={vacantes_disponibles}
          onChange={(e) => setVacantes_disponibles(Number(e.target.value))}
          required
          disabled={loading}
          className="w-full p-2 border border-gray-400 rounded"
        />
      </div>
      <div className="flex gap-4">
        <button
          type="submit"
          className="bg-green-500 text-white p-2 rounded"
          disabled={loading}
        >
          Guardar
        </button>
        <button
          type="button"
          onClick={handleCancel}
          className="bg-red-500 text-white p-2 rounded"
          disabled={loading}
        >
          Cancelar
        </button>
      </div>
    </form>
  );
}
