import { Pie } from "react-chartjs-2";
import { getEventosByTipoChart } from "@/src/app/services/eventoServices";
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
import { PieChartSkeleton } from "@/src/app/components/skeletons/estadisticas/SkeletonsCharts";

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

export const EventoPorTipoChart = () => {
  const [chartData, setChartData] = useState<ChartData<"pie"> | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getEventosByTipoChart();

        const labels = data.map((item: { tipo: string }) => item.tipo);
        const dataValues = data.map((item: { total: number }) => item.total);

        setChartData({
          labels: labels,
          datasets: [
            {
              label: "Eventos por Tipo",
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
              hoverOffset: 4,
            },
          ],
        });
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, []);

  const pieOptions = {
    ...commonOptions,
    plugins: {
      legend: {
        position: "bottom" as const,
      },
    },
  };

  return (
    <div className="h-48">
      {chartData ? (
        <Pie data={chartData} options={pieOptions} />
      ) : (
        <PieChartSkeleton />
      )}
    </div>
  );
};
