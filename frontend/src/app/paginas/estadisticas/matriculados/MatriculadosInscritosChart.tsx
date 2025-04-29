import { Pie } from "react-chartjs-2";
import { commonOptions } from "@/src/app/constants/graficos";
import { totalAlumnosMatriculadosCilco } from "@/src/app/services/alumnosMat";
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
  Legend
);

export default function MatriculadosCicloChart(
  { codSemestre }: { codSemestre?: string } = { codSemestre: undefined }
) {
  const { data: comparacion, isLoading } = useQuery({
    queryKey: ["totalMatriculadosComparacion", codSemestre],
    queryFn: () => totalAlumnosMatriculadosCilco(codSemestre),
    refetchOnWindowFocus: false,
    staleTime: 1000 * 60 * 5, // 5 minutos
    retry: 1,
  });

  if (isLoading || !comparacion) return <PieChartSkeleton />;

  const chartData: ChartData<"pie"> = {
    labels: comparacion.map((item) => item.num_ciclo_ano_asig),
    datasets: [
      {
        label: "Cantidad de Matriculados",
        data: comparacion.map((item) => item.total),
        backgroundColor: [
          "#36A2EB",
          "#FFCE56",
          "#FF6384",
          "#4BC0C0",
          "#FF9F40",
          "#FF6384",
        ],
        hoverBackgroundColor: [
          "#36A2EB",
          "#FFCE56",
          "#FF6384",
          "#4BC0C0",
          "#FF9F40",
          "#FF6384",
        ],
      },
    ],
  };

  const options = {
    ...commonOptions,
    plugins: {
      legend: {
        display: true, // Ensure the legend is displayed
        position: "top" as const, // Position the legend at the top
      },
    },
  };

  return (
    <div className="h-full w-full">
      <Pie options={options} data={chartData} />
    </div>
  );
}
