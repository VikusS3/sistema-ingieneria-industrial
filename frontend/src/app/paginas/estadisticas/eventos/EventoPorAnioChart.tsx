import { Bar } from "react-chartjs-2";
import { getEventoByAnioChart } from "@/src/app/services/eventoServices";
import { useState, useEffect } from "react";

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

export const EventoPorAnioChart = () => {
  const [chartData, setChartData] = useState<ChartData<"bar"> | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getEventoByAnioChart();

        const labels = data.map((item: { anio: number }) => item.anio);
        const dataValues = data.map((item: { total: number }) => item.total);

        setChartData({
          labels: labels,
          datasets: [
            {
              label: "Eventos por Año",
              data: dataValues,
              backgroundColor: [
                "#FF6384",
                "#36A2EB",
                "#FFCE56",
                "#cc65fe",
                "#ff9f40",
                "#ffcd56",
                "#ff6384",
                "#36a2eb",
                "#ffce56",
                "#cc65fe",
                "#ff9f40",
                "#ffcd56",
              ],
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
    scales: {
      x: {
        stacked: true,
      },
      y: {
        stacked: true,
      },
    },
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
};
