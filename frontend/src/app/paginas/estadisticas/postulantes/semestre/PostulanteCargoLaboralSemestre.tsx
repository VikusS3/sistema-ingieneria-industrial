/* eslint-disable @typescript-eslint/no-explicit-any */
import { Bar } from "react-chartjs-2";
import { useQuery } from "@tanstack/react-query";
import { fetchEstadisticasCargosLaborales } from "@/src/app/services/alumnosServices";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { commonOptions } from "@/src/app/constants/graficos";
import { BarChartSkeleton } from "@/src/app/components/skeletons/estadisticas/SkeletonsCharts";
import { CargosLaboralesResponse } from "@/src/app/types/AlumnosInscritos";

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

interface PostulanteCargoLaboralSemestreProps {
  semestre?: string;
}

export default function PostulanteCargoLaboralSemestre({
  semestre,
}: PostulanteCargoLaboralSemestreProps) {
  const { data, isLoading, error } = useQuery<CargosLaboralesResponse>({
    queryKey: ["estadisticas-cargos-laborales", semestre],
    queryFn: () => fetchEstadisticasCargosLaborales(semestre),
    enabled: !semestre || !!semestre.trim(),
  });

  if (isLoading) return <BarChartSkeleton />;
  if (error)
    return (
      <p className="text-red-500">
        Error al cargar las estadísticas de cargos laborales
      </p>
    );
  if (!data?.cargos?.length) return <p>No hay datos disponibles</p>;

  // Prepare chart data
  const chartData = {
    labels: data.cargos.map((item) => item.cargo),
    datasets: [
      {
        label: "Cantidad de personas",
        data: data.cargos.map((item) => item.cantidad),
        backgroundColor: [
          "#36A2EB",
          "#FFCE56",
          "#FF6384",
          "#4BC0C0",
          "#9966FF",
          "#FF9F40",
          "#8AC24A",
          "#00BCD4",
          "#E91E63",
          "#9C27B0",
        ],
        borderWidth: 1,
      },
    ],
  };

  const options = {
    ...commonOptions,
    responsive: true,
    scales: {
      y: {
        beginAtZero: true,
        title: {
          display: true,
          text: "Cantidad de personas",
        },
      },
      x: {
        title: {
          display: true,
          text: "Cargos laborales",
        },
      },
    },
    plugins: {
      tooltip: {
        callbacks: {
          afterLabel: function (context: any) {
            const dataIndex = context.dataIndex;
            const item = data.cargos[dataIndex];
            if (!item.variantes || Object.keys(item.variantes).length <= 1)
              return "";

            let tooltipText = "\nVariantes:";
            Object.entries(item.variantes).forEach(([variante, cantidad]) => {
              if (variante !== item.cargo) {
                tooltipText += `\n• ${variante}: ${cantidad}`;
              }
            });
            return tooltipText;
          },
        },
      },
      legend: {
        display: false,
      },
    },
  };

  return (
    <div className="w-full">
      <div className="mb-4">
        <h3 className="text-lg font-semibold">
          Distribución de Cargos Laborales
        </h3>
        <p className="text-sm text-gray-600">
          {semestre ? `Semestre: ${semestre}` : "Todos los semestres"} • Total
          de cargos: {data.total_cargos} • Cargos únicos: {data.cargos_unicos}
        </p>
      </div>
      <div className="h-96">
        <Bar data={chartData} options={options} />
      </div>
    </div>
  );
}
