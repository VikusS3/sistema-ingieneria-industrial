"use client";

import { useEncuestas } from "@/src/app/hooks/Encuesta/useEncuesta";
import EncuestaList from "@/src/app/components/encuesta/EncuestaList";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { BackButton } from "@/src/app/components/Buttons/BackButton";

export default function EncuestasPage() {
  const searchParams = useSearchParams();
  const [formularioId, setFormularioId] = useState<number | null>(null);

  const {
    handleFileChange,
    handleSubmit,
    file,
    encuestas,
    loading: encuestasLoading,
    refetchEncuestas,
  } = useEncuestas(formularioId || 0);

  useEffect(() => {
    const id = searchParams.get("id");
    if (id) {
      setFormularioId(Number(id));
    }
  }, [searchParams]);

  if (formularioId === null) {
    return <p className="text-center py-8">Cargando formulario...</p>;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      {/* Título principal */}
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Subir Encuestas</h1>

      {/* Botón de volver */}
      <div className="mb-6">
        <BackButton title="Volver a Encuestas" href="/paginas/encuestas" />
      </div>

      {/* Formulario de subida */}
      <form
        onSubmit={handleSubmit}
        className="mb-10 bg-white p-6 rounded-lg shadow-md flex flex-col sm:flex-row items-start sm:items-center gap-4"
      >
        <input
          type="file"
          accept=".xlsx,.xls"
          onChange={handleFileChange}
          className="w-full sm:w-auto border border-gray-300 p-2 rounded-md bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
        />
        <button
          type="submit"
          disabled={encuestasLoading || !file}
          className="bg-primary text-white px-5 py-2 rounded-md transition-opacity duration-200 disabled:opacity-50"
        >
          {encuestasLoading ? "Subiendo..." : "Subir Excel"}
        </button>
      </form>

      {/* Subtítulo */}
      <h2 className="text-2xl font-semibold text-gray-700 mb-4">
        Listado de Encuestas
      </h2>

      {/* Listado de encuestas */}
      <div className="overflow-auto rounded-lg border border-gray-200 bg-white shadow-sm">
        {encuestasLoading ? (
          <div className="text-center text-gray-500 py-8">
            Cargando encuestas...
          </div>
        ) : (
          <EncuestaList encuestas={encuestas || []} />
        )}
      </div>

      {/* Botón de refrescar */}
      <div className="mt-6">
        <button
          onClick={refetchEncuestas}
          className="bg-primary text-white px-5 py-2 rounded-md shadow-sm hover:bg-primary-dark transition-colors"
        >
          Refrescar Encuestas
        </button>
      </div>
    </div>
  );
}
