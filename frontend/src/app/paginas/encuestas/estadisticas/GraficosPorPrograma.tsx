"use client";

import { useEstadisticasPorProgramaGeneral } from "@/src/app/hooks/Formularios/useEstadisticaForm";
import { Bar, Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
  ArcElement,
  Title,
} from "chart.js";
import { Loading } from "@/src/app/components/ui/Loading";

// Registrar elementos de Chart.js
ChartJS.register(
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
  Title,
  ArcElement
);

export default function GraficosPorPrograma({
  formularioId,
}: {
  formularioId: number;
}) {
  const { data, isLoading, error } =
    useEstadisticasPorProgramaGeneral(formularioId);

  if (isLoading) return <Loading message="Cargando estadísticas..." />;
  if (error || !data)
    return (
      <p className="text-center text-red-500 py-10">
        Error al cargar los datos.
      </p>
    );

  return (
    <div className="space-y-12 mt-12">
      {data.map((programa) => (
        <div
          key={programa.programa}
          className="bg-white rounded-2xl shadow-lg p-8 border-l-4 border-teal-500"
        >
          <h2 className="text-2xl font-bold text-gray-800 mb-8">
            {programa.programa}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {/* Evaluación al Docente */}
            <div className="flex flex-col items-center text-center">
              <h3 className="text-lg font-semibold text-gray-700 mb-3">
                📘 Evaluación al Docente
              </h3>
              <div className="h-64 w-full ">
                <Bar
                  data={{
                    labels: Object.keys(programa.promedios_docente),
                    datasets: [
                      {
                        label: "Promedio",
                        data: Object.values(programa.promedios_docente),
                        backgroundColor: "#4a9d9c",
                      },
                    ],
                  }}
                  options={{
                    responsive: true,
                    scales: {
                      y: { min: 1, max: 5 },
                    },
                  }}
                />
              </div>
            </div>

            {/* Evaluación del Curso */}
            <div className="flex flex-col items-center text-center">
              <h3 className="text-lg font-semibold text-gray-700 mb-3">
                📗 Evaluación del Curso
              </h3>
              <div className="h-64 w-full">
                <Bar
                  data={{
                    labels: Object.keys(programa.promedios_curso),
                    datasets: [
                      {
                        label: "Promedio",
                        data: Object.values(programa.promedios_curso),
                        backgroundColor: "#ffa940",
                      },
                    ],
                  }}
                  options={{
                    responsive: true,
                    scales: {
                      y: { min: 1, max: 5 },
                    },
                  }}
                />
              </div>
            </div>

            {/* Evaluación Unidad Académica */}
            <div className="flex flex-col items-center text-center">
              <h3 className="text-lg font-semibold text-gray-700 mb-3">
                🏫 Evaluación de la Unidad Académica
              </h3>
              <div className="h-64 w-full">
                <Bar
                  data={{
                    labels: Object.keys(programa.promedios_unidad),
                    datasets: [
                      {
                        label: "Promedio",
                        data: Object.values(programa.promedios_unidad),
                        backgroundColor: "#ff4d4f",
                      },
                    ],
                  }}
                  options={{
                    responsive: true,
                    scales: {
                      y: { min: 1, max: 5 },
                    },
                  }}
                />
              </div>
            </div>

            {/* Porcentaje por Ciclo */}
            <div className="flex flex-col items-center text-center">
              <h3 className="text-lg font-semibold text-gray-700 mb-3">
                📊 Porcentaje por Ciclo
              </h3>
              <div className="h-64">
                <Pie
                  data={{
                    labels: Object.keys(programa.porcentaje_por_ciclo),
                    datasets: [
                      {
                        label: "Porcentaje",
                        data: Object.values(programa.porcentaje_por_ciclo),
                        backgroundColor: [
                          "#4a9d9c",
                          "#ffa940",
                          "#ff4d4f",
                          "#36A2EB",
                        ],
                      },
                    ],
                  }}
                  options={{
                    responsive: true,
                    plugins: {
                      legend: {
                        position: "bottom" as const,
                      },
                    },
                  }}
                  style={{ height: "100%", width: "100%" }}
                />
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
