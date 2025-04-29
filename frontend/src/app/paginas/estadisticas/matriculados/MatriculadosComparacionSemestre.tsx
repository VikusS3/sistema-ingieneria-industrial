/* eslint-disable @typescript-eslint/no-explicit-any */
import { Line } from "react-chartjs-2";
import { useQuery } from "@tanstack/react-query";
import { totalAlumnosMatriculadosFechaMatriculacion } from "@/src/app/services/alumnosMat";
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
  TimeScale, // ✅ Se registra la escala de tiempo
  plugins
);

export default function MatriculadosFecha(
  { codSemestre }: { codSemestre?: string } = { codSemestre: undefined }
) {
  const { data, isLoading } = useQuery({
    queryKey: ["matriculadosRecientes", codSemestre],
    queryFn: () => totalAlumnosMatriculadosFechaMatriculacion(codSemestre),
  });

  const chartData: ChartData<"line"> = {
    labels: data?.map((item: { fecha: string }) => item.fecha) || [],
    datasets: [
      {
        label: "Cantidad de Matriculados por Día",
        data: data?.map((item: { total: number }) => item.total) || [],
        borderColor: "#42A5F5",
        backgroundColor: "rgba(66, 165, 245, 0.2)",
        fill: true,
      },
    ],
  };

  const lineOptions = {
    ...commonOptions,
    scales: {
      x: {
        type: "time" as const,
        time: {
          unit: "day" as const,
          tooltipFormat: "dd LLL",
          displayFormats: {
            month: "MMM yyyy",
            day: "dd MMM",
          },
        },
        ticks: {
          autoSkip: true,
          maxTicksLimit: 31,
        },
        title: {
          display: true,
          text: "Fecha",
        },
      },
      y: {
        title: {
          display: true,
          text: "Cantidad de Matriculados",
        },
      },
    },
    plugins: {
      legend: { display: true },
      tooltip: {
        enabled: true,
        callbacks: {
          label: function (tooltipItem: any) {
            const index = tooltipItem.dataIndex;
            const cantidad = tooltipItem.raw;
            const acumulado = tooltipItem.chart.data.datasets[0].data
              .slice(0, index + 1)
              .reduce((acc: number, val: number) => acc + val, 0);
            return [
              `Matriculados del día: ${cantidad}`,
              `Total hasta esta fecha: ${acumulado}`,
            ];
          },
        },
      },
    },
  };

  if (isLoading) return <LineChartSkeleton />;

  return (
    <div className="w-full h-[400px]">
      <Line options={lineOptions} data={chartData} />
    </div>
  );
}
