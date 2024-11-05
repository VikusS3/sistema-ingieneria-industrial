"use client";
import { useCursosForm } from "@/app/hooks/Cursos/useCursosForm";
import { useEffect, useState } from "react";

interface CursosFormProps {
  cursoId?: number;
  onCursoChange: (id?: number) => void;
  onSubmitSuccess?: () => void;
}

export default function CursosForm({
  cursoId,
  onCursoChange,
  onSubmitSuccess,
}: CursosFormProps) {
  const {
    nombre,
    ciclo,
    seccion,
    creditaje,
    id_programa,
    id_delegado,
    programas,
    delegados,
    setNombre,
    setCiclo,
    setSeccion,
    setCreditaje,
    handleCancel,
    setIdPrograma,
    setIdDelegado,
    handleSubmit,
    loading,
  } = useCursosForm(cursoId, onCursoChange, onSubmitSuccess);

  const [secctionError, setSecctionError] = useState(false);

  useEffect(() => {
    if (seccion.length > 1) {
      setSecctionError(true);
    } else {
      setSecctionError(false);
    }
  }, [seccion]);

  return (
    <div>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex flex-col gap-2">
            <label htmlFor="nombre">Nombre:</label>
            <input
              id="nombre"
              type="text"
              placeholder="Nombre"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              className="border border-gray-300 p-2 rounded"
              required
              disabled={loading}
            />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="ciclo">Ciclo:</label>
            <input
              id="ciclo"
              type="number"
              placeholder="Ciclo"
              value={ciclo}
              required
              disabled={loading}
              onChange={(e) => setCiclo(e.target.value)}
              className="border border-gray-300 p-2 rounded"
            />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="seccion">Sección:</label>
            <input
              id="seccion"
              type="text"
              placeholder="Sección"
              required
              min={1}
              pattern="[A-Z]{1}"
              title="La sección debe ser una sola letra de la A a la Z"
              disabled={loading}
              value={seccion}
              onChange={(e) => setSeccion(e.target.value)}
              className="border border-gray-300 p-2 rounded"
            />
            {secctionError && (
              <span className="text-red-500">
                La sección debe ser una sola letra de la A a la Z
              </span>
            )}
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="creditaje">Creditaje:</label>
            <input
              id="creditaje"
              type="number"
              placeholder="Creditaje"
              value={creditaje}
              required
              disabled={loading}
              onChange={(e) => setCreditaje(Number(e.target.value))}
              className="border border-gray-300 p-2 rounded"
            />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="programa">Programa:</label>
            <select
              id="programa"
              value={id_programa}
              onChange={(e) => {
                const newValue = Number(e.target.value);
                setIdPrograma(newValue);
              }}
              className="border border-gray-300 p-2 rounded"
              required
              disabled={loading}
            >
              <option value="">Selecciona un programa</option>

              {programas.map((programa) => (
                <option key={programa.id_programa} value={programa.id_programa}>
                  {programa.nombre}
                </option>
              ))}
            </select>
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="delegado">Delegado:</label>
            <select
              id="delegado"
              value={id_delegado}
              onChange={(e) => {
                const newValue = Number(e.target.value);
                setIdDelegado(newValue);
              }}
              className="border border-gray-300 p-2 rounded"
              required
              disabled={loading}
            >
              <option value="">Selecciona un delegado</option>
              <option value="Sin Delegado">Sin Delegado</option>
              {delegados.map((delegado) => (
                <option key={delegado.id_delegado} value={delegado.id_delegado}>
                  {delegado.nombre}
                </option>
              ))}
            </select>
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
            Limpiar
          </button>
        </div>
      </form>
    </div>
  );
}
