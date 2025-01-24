/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import React, { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useEstadisticaForm } from "@/src/app/hooks/Formularios/useEstadisticaForm";
import { BackButton } from "@/src/app/components/BackButton";
import { Loading } from "@/src/app/components/Loading";
import { LayoutGrid } from "lucide-react";

const Page = () => {
  const searchParams = useSearchParams();
  const [formularioId, setFormularioId] = useState<number | null>(null);

  useEffect(() => {
    const id = searchParams.get("id");
    if (id) {
      setFormularioId(Number(id));
    }
  }, [searchParams]);

  const { loading, estadisticaDesempenoDocente } =
    useEstadisticaForm(formularioId);

  if (loading) {
    return <Loading message="Cargando Estadísticas" />;
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <header className="mb-8 flex justify-between w-full">
        <div>
          <div className="flex items-center gap-3">
            <LayoutGrid className="w-8 h-8 text-indigo-600" />
            <h1 className="text-3xl font-bold text-gray-800">
              Dashboard de Estadísticas de la Encuesta
            </h1>
          </div>
          <p className="text-gray-600 mt-2">
            Tus métricas y estadísticas más importantes en un solo lugar
          </p>
        </div>
        <BackButton title="Volver a Encuestas" href="/paginas/encuestas" />
      </header>
      <div className="max-w-[1450px] mx-auto p-4">
        {estadisticaDesempenoDocente &&
          Object.keys(estadisticaDesempenoDocente).map((curso) => (
            <div key={curso} className="my-4">
              <h2 className="text-xl font-bold">{curso}</h2>
              <table className="min-w-full table-auto border-collapse mt-4">
                <thead>
                  <tr>
                    <th className="border p-2">Pregunta</th>
                    <th className="border p-2">Total Respuestas</th>
                    <th className="border p-2">Máximo</th>
                    <th className="border p-2">Obtenido</th>
                    <th className="border p-2">Porcentaje</th>
                    <th className="border p-2">Calificación Vigesimal</th>
                  </tr>
                </thead>
                <tbody>
                  {estadisticaDesempenoDocente[curso].map(
                    (respuesta: any, index: number) => (
                      <tr key={index}>
                        <td className="border p-2">{respuesta.pregunta}</td>
                        <td className="border p-2">
                          {respuesta.total_respuestas}
                        </td>
                        <td className="border p-2">{respuesta.maximo}</td>
                        <td className="border p-2">{respuesta.obtenido}</td>
                        <td className="border p-2">{respuesta.porcentaje}</td>
                        <td className="border p-2">
                          {respuesta.calificacion_vigesimal}
                        </td>
                      </tr>
                    )
                  )}
                </tbody>
              </table>
            </div>
          ))}
      </div>
    </div>
  );
};

export default Page;
