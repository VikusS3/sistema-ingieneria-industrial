"use client";

import { useSemestreForm } from "@/src/app/hooks/Semestre/useSemestreForm";

interface SemestreFormProps {
  semestreId?: number;
  onSemestreChange?: (id?: number) => void;
  onSubmitSuccess?: () => void;
}

export default function SemestreForm({
  semestreId,
  onSemestreChange,
  onSubmitSuccess,
}: SemestreFormProps) {
  const {
    nombre,
    setNombre,
    fechaInicio,
    setFechaInicio,
    loading,
    handleCancel,
    fechaFin,
    estado,
    setEstado,
    setFechaFin,
    handleSubmit,
  } = useSemestreForm(semestreId, onSemestreChange, onSubmitSuccess);

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <label>
        Nombre Semestre
        <input
          type="text"
          value={nombre}
          disabled={loading}
          onChange={(e) => setNombre(e.target.value)}
          required
          className="w-full p-2 border border-gray-400 rounded"
        />
      </label>

      <label>
        Fecha de Inicio
        <input
          type="date"
          value={fechaInicio || ""} // Mantiene el formato correcto
          onChange={(e) => setFechaInicio(e.target.value)} // Almacena la cadena directamente
          required
          disabled={loading}
          className="w-full p-2 border border-gray-400 rounded"
        />
      </label>

      <label>
        Fecha de Fin
        <input
          type="date"
          value={fechaFin || ""} // Mantiene el formato correcto
          onChange={(e) => setFechaFin(e.target.value)} // Almacena la cadena directamente
          required
          disabled={loading}
          className="w-full p-2 border border-gray-400 rounded"
        />
      </label>

      <label htmlFor="">
        Estado
        <select
          value={estado}
          onChange={(e) => setEstado(e.target.value)}
          required
          disabled={loading}
          className="w-full p-2 border border-gray-400 rounded"
        >
          <option value="">Selecciona un estado</option>
          <option value="activo">Activo</option>
          <option value="inactivo">Inactivo</option>
        </select>
      </label>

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
