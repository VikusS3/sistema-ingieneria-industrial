/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import React, { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useEstadisticaForm } from "@/src/app/hooks/Formularios/useEstadisticaForm";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  RadialLinearScale,
  Title,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";
import "tailwindcss/tailwind.css";
import { BackButton } from "@/src/app/components/Buttons/BackButton";
import { LayoutGrid } from "lucide-react";
import EncuestasCharts from "./EncuestasCharts";
import { Loading } from "@/src/app/components/ui/Loading";
ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  RadialLinearScale,
  Title,
  Filler
);

const Page = () => {
  const searchParams = useSearchParams();
  const [formularioId, setFormularioId] = useState<number | null>(null);

  useEffect(() => {
    const id = searchParams.get("id");
    if (id) {
      setFormularioId(Number(id));
    }
  }, [searchParams]);

  const { estadisticas, loading } = useEstadisticaForm(formularioId);
  const totalDeRespuestas =
    estadisticas?.total_respuestas.original.total_respuestas;
  const respuestasPorOpcion =
    estadisticas?.respuestas_por_opcion.original.respuestas_por_opcion;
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
      <div className="max-w-[1450px] mx-auto p-4 ">
        {/* Indicador de Total de Respuestas */}
        <div className="bg-blue-500 text-white p-4 rounded-lg shadow-md flex flex-col items-center justify-center mb-2">
          <h3 className="text-lg font-semibold">Total de Respuestas</h3>
          <p className="text-2xl font-bold mt-2">{totalDeRespuestas}</p>
        </div>
        <EncuestasCharts respuestasPorOpcion={respuestasPorOpcion} />
      </div>
    </div>
  );
};

export default Page;
