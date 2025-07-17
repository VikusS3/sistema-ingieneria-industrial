import { Line } from "react-chartjs-2";
import { fetchCantidadAlumnosInscritosBySemestre } from "@/src/app/services/alumnosServices";
import { useQuery } from "@tanstack/react-query";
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
import { LineChartSkeleton } from "@/src/app/components/skeletons/estadisticas/SkeletonsCharts";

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

export const PostulantesSemestreChart = () => {
  const { data, isLoading, error } = useQuery({
    queryKey: ["postulantesSemestre"],
    queryFn: fetchCantidadAlumnosInscritosBySemestre,
  });

  const chartData: ChartData | null = data
    ? {
        labels: data.map((item: { nombre: string }) => item.nombre),
        datasets: [
          {
            label: "Postulantes por Semestre",
            data: data.map(
              (item: { cantidad_registros: number }) => item.cantidad_registros
            ),
            backgroundColor: [
              "#FF6384",
              "#36A2EB",
              "#FFCE56",
              "#FF6384",
              "#36A2EB",
              "#FFCE56",
            ],
            hoverBackgroundColor: [
              "#FF6384",
              "#36A2EB",
              "#FFCE56",
              "#FF6384",
              "#36A2EB",
              "#FFCE56",
            ],
          },
        ],
      }
    : null;

  const lineOptions = {
    ...commonOptions,
    scales: {
      y: {
        beginAtZero: true,
      },
    },
  };

  if (isLoading) return <LineChartSkeleton />;
  if (error) return <p className="text-red-500">Error al cargar datos</p>;

  return (
    <div className="h-48">
      {chartData && <Line data={chartData} options={lineOptions} />}
    </div>
  );
};
