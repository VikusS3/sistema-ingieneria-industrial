import { Bar } from "react-chartjs-2";
import { useQuery } from "@tanstack/react-query";
import { totalAlumnosMatriculadosPorPlan } from "@/src/app/services/alumnosMat";
import { ChartData } from "chart.js";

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
  TimeScale, // ✅ Se agrega escala de tiempo
  plugins,
} from "chart.js";
import "chartjs-adapter-luxon"; // ✅ Se importa el adaptador de fechas
import { commonOptions } from "@/src/app/constants/graficos";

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
  TimeScale, // ✅ Se registra la escala de tiempo
  plugins
);

import { BarChartSkeleton } from "@/src/app/components/skeletons/estadisticas/SkeletonsCharts";

export default function MatriculadosCantidadCodPlan(
  { codSemestre }: { codSemestre?: string } = { codSemestre: undefined }
) {
  const { data, isLoading } = useQuery({
    queryKey: ["totalAlumnosMatriculadosPorPlan", codSemestre],
    queryFn: () => totalAlumnosMatriculadosPorPlan(codSemestre),
    refetchOnWindowFocus: false,
    staleTime: 1000 * 60 * 5, // 5 minutos
    retry: 1,
  });

  if (isLoading || !data) return <BarChartSkeleton />;

  const chartData: ChartData<"bar"> = {
    labels: data.map((item) => item.cod_plan),
    datasets: [
      {
        label: "Cantidad",
        data: data.map((item) => item.total),
        backgroundColor: "rgba(75,192,192,1)",
        borderColor: "rgba(0,0,0,1)",
        borderWidth: 2,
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
      <Bar options={options} data={chartData} />
    </div>
  );
}
