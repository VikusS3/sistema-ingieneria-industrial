/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useEstadisticaForm } from "@/src/app/hooks/Formularios/useEstadisticaForm";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
  Title,
} from "chart.js";
import { useSearchParams } from "next/navigation";
import { BackButton } from "@/src/app/components/Buttons/BackButton";
import GraficosPorPrograma from "./GraficosPorPrograma";
import { Loading } from "@/src/app/components/ui/Loading";

// REGISTRO OBLIGATORIO PARA PODER USAR ESCALAS Y GRÁFICOS
ChartJS.register(
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
  Title
);

export default function DashboardGeneral() {
  const searchParams = useSearchParams();
  const formularioId = Number(searchParams.get("id"));
  const { data, isLoading, error } = useEstadisticaForm(formularioId);

  if (isLoading) return <Loading message="Cargando estadísticas..." />;
  if (error)
    return (
      <p className="text-center py-10 text-red-500">
        Error al cargar las estadísticas
      </p>
    );

  const labels = Object.keys(data?.promedios || {});
  const valores = Object.values(data?.promedios || {});
  const barData = {
    labels,
    datasets: [
      {
        label: "Promedio",
        data: valores,
        backgroundColor: "#4a9d9c",
      },
    ],
  };

  const barOptions = {
    indexAxis: "y" as const,
    scales: {
      x: {
        min: 1,
        max: 5,
      },
    },
  };

  const colores = {
    1: "#ff4d4f",
    2: "#ffa940",
    3: "#ffd666",
    4: "#73d13d",
    5: "#237804",
  };

  const campos = Object.keys(data?.distribucion || {});
  const respuestas = ["1", "2", "3", "4", "5"];
  const distribucionData = {
    labels: campos,
    datasets: respuestas.map((valor) => ({
      label: `Valor ${valor}`,
      data: campos.map((campo) => data?.distribucion[campo][valor] || 0),
      backgroundColor: (colores as any)[+valor],
      stack: "respuestas",
    })),
  };

  const distribucionOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: "top" as const,
      },
      title: {
        display: true,
        text: "Distribución de respuestas por dimensión",
      },
    },
    scales: {
      x: { stacked: true },
      y: { stacked: true, beginAtZero: true },
    },
  };

  if (!data?.promedios || Object.keys(data.promedios).length === 0) {
    return (
      <p className="text-center py-10 text-gray-600">
        No hay datos disponibles para este formulario.
      </p>
    );
  }

  return (
    <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex justify-between items-center mb-8">
        <BackButton title="Regresar" href="/paginas/encuestas/" />
      </div>

      <div className="grid gap-6 grid-cols-1 md:grid-cols-2">
        {/* Promedios Generales */}
        <div className="bg-white rounded-2xl shadow-md p-6 flex flex-col gap-4 border-l-4 border-teal-500">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-gray-800">
              Promedios Generales
            </h2>
            <span className="text-sm text-gray-400">Escala de 1 a 5</span>
          </div>
          <div className="h-64">
            <Bar data={barData} options={barOptions} />
          </div>
        </div>

        {/* Índice de satisfacción */}
        <div className="bg-white rounded-2xl shadow-md p-6 flex flex-col justify-center items-center text-center border-l-4 border-teal-500">
          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            Índice de Satisfacción
          </h2>
          <div className="flex items-center gap-2">
            <span className="text-5xl font-bold text-teal-600">
              {data?.indice_satisfaccion}
            </span>
            <span className="text-sm text-gray-500">/ 5</span>
          </div>
          <p className="text-sm text-gray-500 mt-2">
            Promedio ponderado global
          </p>
        </div>

        {/* Totales de encuestas */}
        <div className="bg-white rounded-2xl shadow-md p-6 md:col-span-2 border-l-4 border-teal-500">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            Resumen de Participación
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-gray-700">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-teal-100 text-teal-700 flex items-center justify-center text-xl">
                📄
              </div>
              <p className="text-base">
                Encuestas recibidas: <strong>{data?.total_encuestas}</strong>
              </p>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center text-xl">
                🎓
              </div>
              <p className="text-base">
                Estudiantes estimados:{" "}
                <strong>{data?.total_estudiantes_estimado}</strong>
              </p>
            </div>
          </div>
        </div>

        {/* Distribución de respuestas */}
        <div className="bg-white rounded-2xl shadow-md p-6 md:col-span-2 border-l-4 border-teal-500">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-xl font-semibold text-gray-800">
              Distribución por Dimensión
            </h2>
            <span className="text-sm text-gray-400">Respuestas 1 a 5</span>
          </div>
          <div className="h-80 w-full flex items-center justify-center">
            <Bar data={distribucionData} options={distribucionOptions} />
          </div>
        </div>
      </div>

      <div className="mt-8">
        <GraficosPorPrograma formularioId={formularioId} />
      </div>
    </div>
  );
}
