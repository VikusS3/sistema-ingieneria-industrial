import { Bar } from "react-chartjs-2";
import { commonOptions } from "@/src/app/constants/graficos";
import { totalAlumnosMatriculadosComparacion } from "@/src/app/services/matriculadosServices";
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

export default function MatriculadosInscritosChart() {
  const { data: comparacion, isLoading } = useQuery({
    queryKey: ["totalMatriculadosComparacion"],
    queryFn: totalAlumnosMatriculadosComparacion,
    refetchOnWindowFocus: false,
    staleTime: 1000 * 60 * 5, // 5 minutos
    retry: 1,
  });

  if (isLoading || !comparacion) return <BarChartSkeleton />;

  const chartData: ChartData<"bar"> = {
    labels: ["Matrícula vs Inscripción"],
    datasets: [
      {
        label: "Matriculados",
        data: [comparacion.total_matriculados],
        backgroundColor: "#36A2EB",
      },
      {
        label: "Inscritos",
        data: [comparacion.total_inscritos],
        backgroundColor: "#FF6384",
      },
    ],
  };

  return (
    <div className="h-full w-full">
      <Bar options={commonOptions} data={chartData} />
    </div>
  );
}
