import { Bar } from "react-chartjs-2";
import { useQuery } from "@tanstack/react-query";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
  ChartData,
  ChartOptions,
} from "chart.js";
import { totalComparacionProgramaSemestre } from "@/src/app/services/matriculadosServices";
import { BarChartSkeleton } from "@/src/app/components/skeletons/estadisticas/SkeletonsCharts";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

export default function ComparacionInscritosMatriculadosPorPrograma({
  semestre,
}: {
  semestre: string;
}) {
  const { data, isLoading } = useQuery({
    queryKey: ["comparacionPorPrograma", semestre],
    queryFn: () => totalComparacionProgramaSemestre(semestre), // <-- aquí se pasa el semestre
    refetchOnWindowFocus: false,
    staleTime: 1000 * 60 * 5,
  });

  if (isLoading || !data) return <BarChartSkeleton />;

  const chartData: ChartData<"bar"> = {
    labels: data.map((item) => item.programa),
    datasets: [
      {
        label: "Inscritos",
        data: data.map((item) => item.inscritos),
        backgroundColor: "#36AAEB",
      },
      {
        label: "Matriculados",
        data: data.map((item) => item.matriculados),
        backgroundColor: "#F06384",
      },
    ],
  };

  const chartOptions: ChartOptions<"bar"> = {
    responsive: true,
    plugins: {
      legend: {
        position: "top",
      },
      tooltip: {
        mode: "index",
        intersect: false,
      },
    },
    interaction: {
      mode: "nearest",
      axis: "x",
      intersect: false,
    },
    scales: {
      x: {
        ticks: {
          maxRotation: 45,
          minRotation: 45,
          autoSkip: false,
        },
      },
    },
  };

  return (
    <div className="h-full w-full overflow-x-auto">
      <Bar data={chartData} options={chartOptions} />
    </div>
  );
}
