import { Bar } from "react-chartjs-2";
import { useState, useEffect } from "react";
import { fetchMesaDeAyudaByEstado } from "@/app/services/mesaAyudaServices";
import { ChartData } from "@/app/types";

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
import { commonOptions } from "@/app/constants/graficos";
import { BarChartSkeleton } from "@/app/components/skeletons/estadisticas/SkeletonsCharts";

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
              backgroundColor: ["#36A2EB", "#FFCE56", "#FF6384", "#4BC0C0"],
              hoverBackgroundColor: [
                "#36A2EB",
                "#FFCE56",
                "#FF6384",
                "#4BC0C0",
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
