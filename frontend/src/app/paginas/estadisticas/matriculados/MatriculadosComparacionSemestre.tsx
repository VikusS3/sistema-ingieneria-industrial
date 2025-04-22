import { Bar } from "react-chartjs-2";
import { totalAlumnosMatriculadosSemestreComparacion } from "@/src/app/services/matriculadosServices";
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

export default function MatriculadosComparacionSemestre() {
  const { data: totalMatriculadosComparacionSemestre } = useQuery({
    queryKey: ["totalMatriculadosComparacionSemestre"],
    queryFn: totalAlumnosMatriculadosSemestreComparacion,
    refetchOnWindowFocus: false,
    staleTime: 1000 * 60 * 5, // 5 minutos
    retry: 1,
  });

  if (!totalMatriculadosComparacionSemestre) return <BarChartSkeleton />;

  const chartData: ChartData<"bar"> = {
    labels: totalMatriculadosComparacionSemestre.map((item) => item.semestre),
    datasets: [
      {
        label: "Inscritos",
        data: totalMatriculadosComparacionSemestre.map(
          (item) => item.inscritos
        ),
        backgroundColor: "#36A2EB",
      },
      {
        label: "Matriculados",
        data: totalMatriculadosComparacionSemestre.map(
          (item) => item.matriculados
        ),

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
