import { Line } from "react-chartjs-2";
import { getEventoByMonthChart } from "@/src/app/services/eventoServices";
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

export const EventoPorMesChart = () => {
  const [chartData, setChartData] = useState<ChartData<"line"> | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getEventoByMonthChart();

        const labels = data.map(
          (item: { mes_nombre: string }) => item.mes_nombre
        );
        const dataValues = data.map((item: { total: number }) => item.total);

        setChartData({
          labels: labels,
          datasets: [
            {
              label: "Eventos por Mes",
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
              borderColor: "#00FF00", // Green border color
              borderWidth: 1,
            },
          ],
        });
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="w-full h-full">
      {chartData ? (
        <Line data={chartData} options={commonOptions} />
      ) : (
        <LineChartSkeleton />
      )}
    </div>
  );
};
