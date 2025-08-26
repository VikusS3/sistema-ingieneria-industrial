import { Bar } from "react-chartjs-2";
import { commonOptions } from "@/src/app/constants/graficos";
import { getTotalEgresadosPorMaestria } from "@/src/app/services/egresadosServices";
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

export default function EgresadosMaestriaChart() {
  const { data, isLoading } = useQuery({
    queryKey: ["TotalEgresadosPorMaestria"],
    queryFn: () => getTotalEgresadosPorMaestria(),
    refetchOnWindowFocus: false,
    staleTime: 1000 * 60 * 5, // 5 minutos
    retry: 1,
  });

  const chartData: ChartData<"bar"> = {
    labels: data?.map((item) => `${item.cod_maestria}`) as string[],
    datasets: [
      {
        label: "Cantidad de Egresados",
        data: data?.map((item) => item.total) as number[],
        backgroundColor: ["#6610f2", "#66bb6a", "#ef4444", "#ffa13b"],
        hoverBackgroundColor: ["#6610f2", "#66bb6a", "#ef4444", "#ffa13b"],
      },
    ],
  };

  if (isLoading || !data) return <BarChartSkeleton />;
  return (
    <div className="h-full w-full">
      <Bar options={commonOptions} data={chartData} />
    </div>
  );
}
