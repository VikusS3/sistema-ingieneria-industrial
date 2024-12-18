"use client";
import { Line } from "react-chartjs-2";
import { useEffect, useState } from "react";
import { fetchDelegadoPorSemestre } from "@/src/app/services/delegadoServices";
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
  plugins,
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
  plugins
);

export default function DelegadoSemestreChart() {
  const [chartData, setChartData] = useState<ChartData<"line"> | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await fetchDelegadoPorSemestre();

        const labels = data.map((item: { semestre: string }) => item.semestre);
        const dataValues = data.map(
          (item: { cantidad: number }) => item.cantidad
        );

        setChartData({
          labels: labels,
          datasets: [
            {
              label: "Delegados por Semestre",
              data: dataValues,
              borderColor: "#42A5F5",
              backgroundColor: "rgba(66, 165, 245, 0.2)",
              pointBackgroundColor: "#42A5F5",
              pointBorderColor: "#64B5F6",

              fill: true,
            },
          ],
        });
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, []);

  const lineOptions = {
    ...commonOptions,
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          stepSize: 1,
        },
      },
    },
  };

  return (
    <div className="h-48">
      {chartData ? (
        <Line data={chartData} options={lineOptions} />
      ) : (
        <LineChartSkeleton />
      )}
    </div>
  );
}
