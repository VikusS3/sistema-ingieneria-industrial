/* eslint-disable @typescript-eslint/no-explicit-any */
import { Line } from "react-chartjs-2";
import { useQuery } from "@tanstack/react-query";
import { fetchCantidadAlumnosInscritosByDiaSemestre } from "@/src/app/services/alumnosServices";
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

export default function PostulantesPorDia({ semestre }: { semestre: string }) {
  const { data, isLoading, error } = useQuery({
    queryKey: ["postulantesPorDia", semestre],
    queryFn: () => fetchCantidadAlumnosInscritosByDiaSemestre(semestre),
    enabled: !!semestre, // solo hace fetch si semestre no está vacío
  });

  const chartData: ChartData | null = data
    ? {
        labels: data.map((item: { fecha: string }) => item.fecha),
        datasets: [
          {
            label: "Cantidad de Postulantes por Día",
            data: data.map((item: { cantidad: number }) => item.cantidad),
            backgroundColor: ["#42A5F5", "#FFCE56", "#FF6384", "#4BC0C0"],
            hoverBackgroundColor: ["#42A5F5", "#FFCE56", "#FF6384", "#4BC0C0"],
            borderColor: ["#42A5F5", "#FFCE56", "#FF6384", "#4BC0C0"],
            borderWidth: 2,
          },
        ],
      }
    : null;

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
          text: "Cantidad de Postulantes",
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
              `Postulantes del día: ${cantidad}`,
              `Total hasta esta fecha: ${acumulado}`,
            ];
          },
        },
      },
    },
  };

  if (isLoading) return <LineChartSkeleton />;
  if (error) return <p className="text-red-500">Error al cargar datos</p>;

  return (
    <div className="w-full h-[400px]">
      {chartData && <Line data={chartData} options={lineOptions} />}
    </div>
  );
}
