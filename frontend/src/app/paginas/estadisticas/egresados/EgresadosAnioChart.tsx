import { Line } from "react-chartjs-2";
import { commonOptions } from "@/src/app/constants/graficos";
import { getTotalEgresadosPorAnioIngreso } from "@/src/app/services/egresadosServices";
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

export default function EgresadosAnioChart() {
  const { data, isLoading } = useQuery({
    queryKey: ["TotalEgresadosPorAnioIngreso"],
    queryFn: () => getTotalEgresadosPorAnioIngreso(),
    refetchOnWindowFocus: false,
    staleTime: 1000 * 60 * 5, // 5 minutos
    retry: 1,
  });

  const chartData: ChartData<"line"> = {
    labels: data?.map((item) => `${item.anio_ingreso}`) as string[],
    datasets: [
      {
        label: "Cantidad de Egresados",
        data: data?.map((item) => item.total) as number[],
        backgroundColor: ["#007bff", "#28a745", "#dc3545", "#ffc107"],
        hoverBackgroundColor: ["#007bff", "#28a745", "#dc3545", "#ffc107"],
      },
    ],
  };

  if (isLoading || !data) return <BarChartSkeleton />;
  return (
    <div className="h-full w-full">
      <Line options={commonOptions} data={chartData} />
    </div>
  );
}
