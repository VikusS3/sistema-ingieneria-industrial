import { Bar } from "react-chartjs-2";
import { useState, useEffect } from "react";
import { fetchCantidadAlumnosInscritosByEstadoSemestre } from "@/src/app/services/alumnosServices";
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

export default function PostulantesEstadoChartSemestre({
  semestre,
}: {
  semestre: string;
}) {
  const [chartData, setChartData] = useState<ChartData | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await fetchCantidadAlumnosInscritosByEstadoSemestre(
          semestre
        );
        const labels = data.map((item: { estado_civil: string }) => {
          switch (item.estado_civil) {
            case "C":
              return "Casado";
            case "D":
              return "Divorciado";
            case "S":
              return "Soltero";
            default:
              return item.estado_civil;
          }
        });
        const dataValues = data.map(
          (item: { cantidad: number }) => item.cantidad
        );
        setChartData({
          labels: labels,
          datasets: [
            {
              label: "Cantidad de Postulantes",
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
  }, [semestre]);

  const barOptions = {
    ...commonOptions,
    scales: {
      y: {
        beginAtZero: true,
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
}
