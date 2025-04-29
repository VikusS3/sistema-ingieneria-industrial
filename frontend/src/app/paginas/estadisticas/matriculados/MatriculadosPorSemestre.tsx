import { Line } from "react-chartjs-2";
import { totalAlumnosMatriculadosAnioIngreso } from "@/src/app/services/alumnosMat";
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
import { commonOptions } from "@/src/app/constants/graficos";
import { LineChartSkeleton } from "@/src/app/components/skeletons/estadisticas/SkeletonsCharts";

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

export default function MatriculadosPorAnioIngreso(
  {
    codSemestre,
  }: {
    codSemestre?: string;
  } = { codSemestre: undefined }
) {
  const { data: totalMatriculadosSemestre } = useQuery({
    queryKey: ["totalMatriculadosSemestre", codSemestre],
    queryFn: () => totalAlumnosMatriculadosAnioIngreso(codSemestre),
    refetchOnWindowFocus: false,
    staleTime: 1000 * 60 * 5, // 5 minutos
    retry: 1,
  });

  const chartData: ChartData<"line"> = {
    labels: totalMatriculadosSemestre?.map((item) => item.anio_ingreso),
    datasets: [
      {
        label: "Cantidad de Matriculados",
        data: totalMatriculadosSemestre?.map((item) => item.total) as number[],
        backgroundColor: ["#36A2EB", "#FFCE56", "#FF6384", "#4BC0C0"],
        hoverBackgroundColor: ["#36A2EB", "#FFCE56", "#FF6384", "#4BC0C0"],
      },
    ],
  };

  if (!totalMatriculadosSemestre) return <LineChartSkeleton />;

  return (
    <div className="h-full w-full">
      <Line options={commonOptions} data={chartData} />
    </div>
  );
}
