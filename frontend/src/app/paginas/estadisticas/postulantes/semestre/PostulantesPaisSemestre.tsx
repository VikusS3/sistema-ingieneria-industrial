import { Bar } from "react-chartjs-2";
import { useQuery } from "@tanstack/react-query";
import { fetchCantidadAlumnosInscritosByPaisSemestre } from "@/src/app/services/alumnosServices";
import { ChartData } from "@/src/app/types";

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
  plugins,
} from "chart.js";
import { commonOptions } from "@/src/app/constants/graficos";
import { BarChartSkeleton } from "@/src/app/components/skeletons/estadisticas/SkeletonsCharts";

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
  Filler,
  plugins
);

export default function PostulantesPaisChartSemestre({
  semestre,
}: {
  semestre: string;
}) {
  const { data, isLoading, error } = useQuery({
    queryKey: ["postulantesPais", semestre],
    queryFn: () => fetchCantidadAlumnosInscritosByPaisSemestre(semestre),
    enabled: !!semestre, // solo hace fetch si semestre no está vacío
  });

  const chartData: ChartData | null = data
    ? {
        labels: data.map((item: { pais: string }) =>
          item.pais === "Estados Unidos De América" ? "EE.UU" : item.pais
        ),
        datasets: [
          {
            label: "Cantidad de Postulantes",
            data: data.map((item: { cantidad: number }) => item.cantidad),
            backgroundColor: ["#36A2EB", "#FFCE56", "#FF6384", "#4BC0C0"],
            hoverBackgroundColor: ["#36A2EB", "#FFCE56", "#FF6384", "#4BC0C0"],
          },
        ],
      }
    : null;

  const barOptions = {
    ...commonOptions,
    indexAxis: "y" as const, // This makes the bars horizontal
    scales: {
      x: {
        beginAtZero: true,
      },
    },
  };

  if (isLoading) return <BarChartSkeleton />;
  if (error) return <p className="text-red-500">Error al cargar datos</p>;

  return (
    <div className="h-48">
      {chartData && <Bar data={chartData} options={barOptions} />}
    </div>
  );
}
