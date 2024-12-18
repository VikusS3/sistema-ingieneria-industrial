"use client";
import { Bar } from "react-chartjs-2";
import { useEffect, useState } from "react";
import { fetchSustentacionesByAnio } from "@/src/app/services/sustentacionesServices";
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
export default function SustentacionesAnioChart() {
  const [chartData, setChartData] = useState<ChartData | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await fetchSustentacionesByAnio();
        const labels = data.map((item: { anio: number }) =>
          item.anio.toString()
        );
        const dataValues = data.map((item: { total: number }) => item.total);
        setChartData({
          labels: labels,
          datasets: [
            {
              label: "Sustentaciones por Año",
              data: dataValues,
              backgroundColor: ["#36A2EB"],
              hoverBackgroundColor: ["#36A2EB"],
            },
          ],
        });
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, []);

  const barOptions = {
    ...commonOptions,
  };

  return (
    <div className="h-48">
      {chartData ? (
        <Bar data={chartData} options={barOptions} />
      ) : (
        <BarChartSkeleton />
      )}
    </div>
  );
}
