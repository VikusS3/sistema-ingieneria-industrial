import { Bar } from "react-chartjs-2";
import { useQuery } from "@tanstack/react-query";
import { totalAlumnosMatriculadosProgramaPorSemestre } from "@/src/app/services/matriculadosServices";
import { ChartData } from "@/src/app/types";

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
  plugins,
} from "chart.js";
import { commonOptions } from "@/src/app/constants/graficos";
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
  plugins
);

export default function MatriculadosPorProgramaChart({
  semestre,
}: {
  semestre: string;
}) {
  const { data, isLoading } = useQuery({
    queryKey: ["matriculadosPrograma", semestre],
    queryFn: () => totalAlumnosMatriculadosProgramaPorSemestre(semestre),
  });

  const chartData: ChartData = {
    labels: data?.map((item: { programa: string }) => item.programa) || [],
    datasets: [
      {
        label: "Cantidad de Matriculados",
        data: data?.map((item: { total: number }) => item.total) || [],
        backgroundColor: ["#36A2EB", "#FFCE56", "#FF6384", "#4BC0C0"],
        hoverBackgroundColor: ["#36A2EB", "#FFCE56", "#FF6384", "#4BC0C0"],
      },
    ],
  };

  return (
    <div className="w-full h-full">
      {isLoading ? (
        <BarChartSkeleton />
      ) : (
        <Bar
          data={chartData}
          options={{
            ...commonOptions,
            plugins: {
              ...commonOptions.plugins,
              legend: {
                display: true,
                position: "top",
              },
            },
          }}
        />
      )}
    </div>
  );
}
