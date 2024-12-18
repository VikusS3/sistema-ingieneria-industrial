import { Bar } from "react-chartjs-2";
import { useState, useEffect } from "react";
import { fetchMesaDeAyudaByEstado } from "@/src/app/services/mesaAyudaServices";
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

export default function MesaDeAyudaEstadoChart() {
  const [chartData, setChartData] = useState<ChartData | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await fetchMesaDeAyudaByEstado();
        const labels = data.map((item: { estado: string }) => item.estado);
        const dataValues = data.map((item: { total: number }) => item.total);
        setChartData({
          labels: labels,
          datasets: [
            {
              label: "Cantidad de Solicitudes",
              data: dataValues,
              backgroundColor: ["#FF5733", "#33FF57", "#3357FF", "#FF33A1"],
              hoverBackgroundColor: [
                "#FF5733",
                "#33FF57",
                "#3357FF",
                "#FF33A1",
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

  if (!chartData) return <BarChartSkeleton />;

  const barOptions = {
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
      <Bar data={chartData} options={barOptions} />
    </div>
  );
}
