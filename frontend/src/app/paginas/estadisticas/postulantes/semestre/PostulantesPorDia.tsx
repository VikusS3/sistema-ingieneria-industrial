/* eslint-disable @typescript-eslint/no-explicit-any */
import { Line } from "react-chartjs-2";
import { useState, useEffect } from "react";
import { fetchCantidadAlumnosInscritosByDiaSemestre } from "@/src/app/services/alumnosServices";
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

export default function PostulantesPorDia({ semestre }: { semestre: string }) {
  const [chartData, setChartData] = useState<ChartData<"line"> | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await fetchCantidadAlumnosInscritosByDiaSemestre(semestre);
        const labels = data.map((item: { fecha: string }) => item.fecha);
        const dataValues = data.map(
          (item: { cantidad: number }) => item.cantidad
        );

        setChartData({
          labels: labels,
          datasets: [
            {
              label: "Cantidad de Postulantes por Día",
              data: dataValues,
              borderColor: "#42A5F5",
              backgroundColor: "rgba(66, 165, 245, 0.2)",
              pointBackgroundColor: "#42A5F5",
              pointBorderColor: "#42A5F5",
              pointHoverBackgroundColor: "#42A5F5",
              pointHoverBorderColor: "#42A5F5",
            },
          ],
        });
      } catch (error) {
        console.error(error);
      }
    };
    fetchData();
  }, [semestre]);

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

  return (
    <div className="w-full h-[400px]">
      {chartData ? (
        <Line data={chartData} options={lineOptions} />
      ) : (
        <LineChartSkeleton />
      )}
    </div>
  );
}
