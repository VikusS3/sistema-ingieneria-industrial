import { Line } from "react-chartjs-2";
import { fetchCantidadAlumnosInscritosBySemestre } from "@/src/app/services/alumnosServices";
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

export const PostulantesSemestreChart = () => {
  const [chartData, setChartData] = useState<ChartData<"line"> | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await fetchCantidadAlumnosInscritosBySemestre();

        const labels = data.map((item: { nombre: string }) => item.nombre);
        const dataValues = data.map(
          (item: { cantidad_registros: number }) => item.cantidad_registros
        );

        setChartData({
          labels: labels,
          datasets: [
            {
              label: "Postulantes por Semestre",
              data: dataValues,
              backgroundColor: [
                "#FF6384",
                "#36A2EB",
                "#FFCE56",
                "#FF6384",
                "#36A2EB",
                "#FFCE56",
              ],
              borderColor: [
                "#FF6384",
                "#36A2EB",
                "#FFCE56",
                "#FF6384",
                "#36A2EB",
                "#FFCE56",
              ],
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

  const lineOptions = {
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
        <Line data={chartData} options={lineOptions} />
      ) : (
        <LineChartSkeleton />
      )}
    </div>
  );
};
