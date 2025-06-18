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
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-4">Subir Encuestas</h1>
      <p className="text-sm text-gray-600 mb-2">
        Formulario ID: {formularioId}
      </p>

      <BackButton title="Volver a Encuestas" href="/paginas/encuestas" />
      <form
        onSubmit={handleSubmit}
        className="mb-6 flex items-center gap-4 flex-wrap"
      >
        <input
          type="file"
          accept=".xlsx,.xls"
          onChange={handleFileChange}
          className="block border p-2 rounded bg-white"
        />
        <button
          type="submit"
          disabled={encuestasLoading || !file}
          className="bg-primary text-white px-4 py-2 rounded disabled:opacity-50"
        >
          {encuestasLoading ? "Subiendo..." : "Subir Excel"}
        </button>
      </form>

      <h2 className="text-xl font-semibold mb-2">Listado de encuestas</h2>
      <div className="overflow-auto rounded border">
        {encuestasLoading ? (
          <p className="text-center py-8">Cargando encuestas...</p>
        ) : (
          <EncuestaList encuestas={encuestas || []} />
        )}
      </div>

      <button
        onClick={refetchEncuestas}
        className="bg-primary text-white px-4 py-2 rounded mt-4"
      >
        Refrescar Encuestas
      </button>
    </div>
  );
}
