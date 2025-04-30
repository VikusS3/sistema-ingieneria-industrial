"use client";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";
import { useQuery } from "@tanstack/react-query";
import { TotalAlumnosMatMaestriaPorCiclo } from "@/src/app/services/alumnosMat";
import { BarChartSkeleton } from "@/src/app/components/skeletons/estadisticas/SkeletonsCharts";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

const ciclosLabels = [0, 1, 2, 3, 4];
const colores = [
  "#3b82f6",
  "#10b981",
  "#f59e0b",
  "#ef4444",
  "#8b5cf6",
  "#6366f1",
  "#3b82f6",
  "#10b981",
  "#f59e0b",
  "#ef4444",
  "#8b5cf6",
  "#6366f1",
];

export const MatriculadosPorMaestriaCiclo = (
  { codSemestre }: { codSemestre?: string } = { codSemestre: undefined }
) => {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["alumnos-por-ciclo", codSemestre],
    queryFn: () => TotalAlumnosMatMaestriaPorCiclo(codSemestre),
    refetchOnWindowFocus: false,
    staleTime: 1000 * 60 * 5, // 5 minutos
    retry: 1,
  });

  if (isLoading) return <BarChartSkeleton />;
  if (isError)
    return <p className="text-center text-red-500">Error al cargar datos.</p>;

  const agrupado: Record<string, number[]> = {};

  if (!data) return <BarChartSkeleton />;

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  data.forEach((item: any) => {
    const { cod_maestria, num_ciclo_ano_asig, total } = item;
    if (!agrupado[cod_maestria]) {
      agrupado[cod_maestria] = [0, 0, 0, 0, 0];
    }
    agrupado[cod_maestria][num_ciclo_ano_asig] = total;
  });

  const datasets = Object.keys(agrupado).map((maestria, idx) => ({
    label: maestria,
    data: agrupado[maestria],
    backgroundColor: colores[idx % colores.length],
  }));

  const chartData = {
    labels: ciclosLabels.map((c) => `Ciclo ${c}`),
    datasets,
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: "bottom" as const,
      },
    },
  };

  return (
    <div className="w-full mx-auto p-6 bg-white shadow-md rounded-md">
      <h2 className="text-xl font-bold text-center mb-4">
        Alumnos por Ciclo y Maestría
      </h2>
      <Bar data={chartData} options={chartOptions} />
    </div>
  );
};
