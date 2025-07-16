"use client";

import { useFacultadesForm } from "../../hooks/Facultades/useFacultadesForm";

interface FacultadFormProps {
  facultadId?: number;
  onFacultadChange: (id?: number) => void;
  onSubmitSuccess?: () => void;
}

export default function FacultadForm({
  facultadId,
  onFacultadChange,
  onSubmitSuccess,
}: FacultadFormProps) {
  const {
    unidad_posgrado,
    vacantes_posgrado,
    postulantes_posgrado,
    setUnidadPosgrado,
    setVacantes_posgrado,
    handleCancel,
    setPostulantes_posgrado,
    handleSubmit,
    loading,
  } = useFacultadesForm(facultadId, onFacultadChange, onSubmitSuccess);

  return (
    <div>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex flex-col gap-2">
            <label htmlFor="unidad_posgrado">Unidad Posgrado:</label>
            <input
              id="unidad_posgrado"
              type="text"
              placeholder="Unidad Posgrado"
              value={unidad_posgrado}
              required
              disabled={loading}
              onChange={(e) => setUnidadPosgrado(e.target.value)}
              className="border border-gray-300 p-2 rounded"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="vacantes_posgrado">Vacantes Posgrado:</label>
            <input
              id="vacantes_posgrado"
              type="number"
              placeholder="Vacantes Posgrado"
              value={vacantes_posgrado}
              onChange={(e) => setVacantes_posgrado(Number(e.target.value))}
              className="border border-gray-300 p-2 rounded"
              required
              disabled={loading}
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="postulantes_posgrado">Postulantes Posgrado:</label>
            <input
              id="postulantes_posgrado"
              type="number"
              placeholder="Postulantes Posgrado"
              value={postulantes_posgrado}
              onChange={(e) => setPostulantes_posgrado(Number(e.target.value))}
              className="border border-gray-300 p-2 rounded"
              required
              disabled={loading}
            />
          </div>
        </div>
        <div className="flex gap-4 mt-4">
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
            Cancelar
          </button>
        </div>
      </form>
    </div>
  );
}
