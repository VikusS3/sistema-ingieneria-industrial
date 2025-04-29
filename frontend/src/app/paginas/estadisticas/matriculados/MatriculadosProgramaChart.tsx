import { useQuery } from "@tanstack/react-query";
import { totalAlumnosMatriculadosPrograma } from "@/src/app/services/alumnosMat";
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
import { Bar } from "react-chartjs-2";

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

export default function MatriculadosProgramaChart(
  { codSemestre }: { codSemestre?: string } = { codSemestre: undefined }
) {
  const { data: totalMatriculadosPrograma } = useQuery({
    queryKey: ["totalMatriculadosPrograma", codSemestre],
    queryFn: () => totalAlumnosMatriculadosPrograma(codSemestre),
    refetchOnWindowFocus: false,
    staleTime: 1000 * 60 * 5, // 5 minutos
    retry: 1,
  });

  const chartData: ChartData = {
    labels: totalMatriculadosPrograma?.map(
      (item) => item.cod_maestria
    ) as string[],
    datasets: [
      {
        label: "Cantidad de Matriculados",
        data: totalMatriculadosPrograma?.map((item) => item.total) as number[],
        backgroundColor: ["#36A2EB", "#FFCE56", "#FF6384", "#4BC0C0"],
        hoverBackgroundColor: ["#36A2EB", "#FFCE56", "#FF6384", "#4BC0C0"],
      },
    ],
  };

  if (!totalMatriculadosPrograma) return <BarChartSkeleton />;

  return (
    <div className="h-full w-full">
      <Bar options={commonOptions} data={chartData} />
    </div>
  );
}
