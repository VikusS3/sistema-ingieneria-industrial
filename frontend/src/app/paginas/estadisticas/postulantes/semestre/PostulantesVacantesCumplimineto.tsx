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
  ChartData,
} from "chart.js";
import { useQuery } from "@tanstack/react-query";
import { fetchCantidadAlumnosInscritosByTasaVacantesSemestre } from "@/src/app/services/alumnosServices";

import { BarChartSkeleton } from "@/src/app/components/skeletons/estadisticas/SkeletonsCharts";
import { Chart } from "react-chartjs-2";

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

export default function PostulantesVacantesCumplimientoChartSemestre({
  semestre,
}: {
  semestre: string;
}) {
  const getInitials = (programa: string) => {
    return programa
      .split(" ")
      .filter(
        (word) =>
          word.length > 2 && !["en", "de", "y"].includes(word.toLowerCase())
      )
      .map((word) => word[0])
      .join("");
  };

  const { data, isLoading, error } = useQuery({
    queryKey: ["postulantesVacantesSemestre", semestre],
    queryFn: () =>
      fetchCantidadAlumnosInscritosByTasaVacantesSemestre(semestre),
    enabled: !!semestre,
  });

  const chartData: ChartData<"bar" | "line"> | null = data
    ? {
        labels: data.map((item) => getInitials(item.programa)),
        datasets: [
          {
            label: "Postulantes",
            data: data.map((item) => item.total_postulantes),
            backgroundColor: ["rgba(54, 162, 235, 0.5)"],
            hoverBackgroundColor: ["rgba(54, 162, 235, 1)"],
            borderColor: ["rgba(54, 162, 235, 1)"],
            yAxisID: "y",
          },
          {
            label: "Vacantes",
            data: data.map((d) => d.vacantes),
            backgroundColor: ["rgba(255, 99, 132, 0.5)"],
            borderColor: ["rgba(255, 99, 132, 1)"],
            borderWidth: 1,
            yAxisID: "y",
          },
          {
            label: "Cumplimiento (%)",
            data: data.map((d) => parseFloat(d.porcentaje_cumplimiento)),
            type: "line" as const,
            borderColor: ["rgba(75, 192, 192, 1)"],
            backgroundColor: ["rgba(75, 192, 192, 0.2)"],
            borderWidth: 2,
            yAxisID: "y1",
          },
        ],
      }
    : null;

  const options = {
    responsive: true,
    scales: {
      y: {
        beginAtZero: true,
        title: { display: true, text: "Cantidad" },
      },
      y1: {
        beginAtZero: true,
        position: "right" as const,
        title: { display: true, text: "Cumplimiento (%)" },
        grid: { drawOnChartArea: false },
      },
    },
    plugins: {
      legend: { position: "top" as const },
    },
  };

  if (isLoading) return <BarChartSkeleton />;
  if (error) return <p className="text-red-500">Error al cargar datos</p>;

  return (
    <div className="w-full h-[400px] flex justify-center">
      {chartData && (
        <Chart
          type="bar"
          data={chartData}
          options={options}
          className="w-full"
        />
      )}
    </div>
  );
}
