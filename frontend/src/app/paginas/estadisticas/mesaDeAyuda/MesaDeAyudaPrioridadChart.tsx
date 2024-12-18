import { Pie } from "react-chartjs-2";
import { useState, useEffect } from "react";
import { fetchMesaDeAyudaByPrioridad } from "@/src/app/services/mesaAyudaServices";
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

export default function MesaDeAyudaPrioridadChart() {
  const [chartData, setChartData] = useState<ChartData | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await fetchMesaDeAyudaByPrioridad();
        const labels = data.map(
          (item: { prioridad: string }) => item.prioridad
        );
        const dataValues = data.map((item: { total: number }) => item.total);
        setChartData({
          labels: labels,
          datasets: [
            {
              label: "Cantidad de Solicitudes",
              data: dataValues,
              backgroundColor: [
                "#FF6384",
                "#36A2EB",
                "#FFCE56",
                "#4BC0C0",
                "#9966FF",
                "#FF9F40",
              ],
              hoverBackgroundColor: [
                "#FF6384",
                "#36A2EB",
                "#FFCE56",
                "#4BC0C0",
                "#9966FF",
                "#FF9F40",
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

  const pieOptions = {
    ...commonOptions,
    responsive: true,
    maintainAspectRatio: false,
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
        <BarChartSkeleton />
      )}
    </div>
  );
}
