import { Pie } from "react-chartjs-2";
import { useQuery } from "@tanstack/react-query";
import { fetchCantidadAlumnosInscritosByDiscapacidadSemestre } from "@/src/app/services/alumnosServices";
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
import { PieChartSkeleton } from "@/src/app/components/skeletons/estadisticas/SkeletonsCharts";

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

export default function PostulantesDiscapacidadChartSemestre({
  semestre,
}: {
  semestre: string;
}) {
  const { data, isLoading, error } = useQuery({
    queryKey: ["postulantesDiscapacidad", semestre],
    queryFn: () =>
      fetchCantidadAlumnosInscritosByDiscapacidadSemestre(semestre),
    enabled: !!semestre, // solo hace fetch si semestre no está vacío
  });

  const chartData: ChartData | null = data
    ? {
        labels: data.map((item: { discapacidad: string }) => item.discapacidad),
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

  const pieOptions = {
    ...commonOptions,
    plugins: {
      legend: {
        display: true,
        position: "top" as const,
      },
    },
  };

  if (isLoading) return <PieChartSkeleton />;
  if (error) return <p className="text-red-500">Error al cargar datos</p>;

  return (
    <div className="h-48">
      {chartData && <Pie data={chartData} options={pieOptions} />}
    </div>
  );
}
