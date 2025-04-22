import { Bar } from "react-chartjs-2";
import { totalAlumnosMatriculadosComparacionPorSemestre } from "@/src/app/services/matriculadosServices";
import { useQuery } from "@tanstack/react-query";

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
  ChartData,
  ChartOptions,
} from "chart.js";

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
  Legend
);

export default function MatriculadosComparacionPorSemestre({
  semestre,
}: {
  semestre: string;
}) {
  const { data, isLoading } = useQuery({
    queryKey: ["totalAlumnosMatriculadosComparacionPorSemestre", semestre],
    queryFn: () => totalAlumnosMatriculadosComparacionPorSemestre(semestre),
    refetchOnWindowFocus: false,
    staleTime: 1000 * 60 * 5,
    retry: 1,
  });

  if (isLoading || !data) return <BarChartSkeleton />;

  const chartData: ChartData<"bar"> = {
    labels: [data.semestre],
    datasets: [
      {
        label: "Inscritos",
        data: [data.total_inscritos],
        backgroundColor: "#36A2EB",
      },
      {
        label: "Matriculados",
        data: [data.total_matriculados],
        backgroundColor: "#FF6384",
      },
    ],
  };

  const chartOptions: ChartOptions<"bar"> = {
    responsive: true,
    plugins: {
      legend: {
        position: "top",
      },
    },
  };

  return (
    <div className="h-full w-full">
      <Bar data={chartData} options={chartOptions} />
    </div>
  );
}
