import { useQuery } from "@tanstack/react-query";
import { fetchAlumnosUniversidadSemestre } from "@/src/app/services/alumnosServices";
import { BarChartSkeleton } from "@/src/app/components/skeletons/estadisticas/SkeletonsCharts";
import { Bar } from "react-chartjs-2";
import { ChartData2 } from "@/src/app/types";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend
);

import { commonOptions } from "@/src/app/constants/graficos";

export default function PostulantesUniversidadChartSemestre({
  semestre,
}: {
  semestre: string;
}) {
  const { data, isLoading, error } = useQuery({
    queryKey: ["postulantesUniversidad", semestre],
    queryFn: () => fetchAlumnosUniversidadSemestre(semestre),
    enabled: !!semestre, // solo hace fetch si semestre no está vacío
  });

  const chartData: ChartData2<"bar"> | null = data
    ? {
        labels: data.map(
          (item: { universidad_bachiller: string }) =>
            item.universidad_bachiller
        ),
        datasets: [
          {
            label: "Postulantes",
            data: data.map((item: { cantidad: number }) => item.cantidad),
            backgroundColor: ["#FF6384"],
            borderColor: ["#FF6384"],
            hoverBackgroundColor: ["#FF6384"],
            borderWidth: 1,
          },
        ],
      }
    : null;

  if (isLoading) return <BarChartSkeleton />;
  if (error) return <p className="text-red-500">Error al cargar datos</p>;

  return (
    <div className="w-full h-96">
      {chartData && <Bar data={chartData} options={commonOptions} />}
    </div>
  );
}
