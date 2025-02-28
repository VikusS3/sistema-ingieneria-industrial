import { Bar } from "react-chartjs-2";
import { useState, useEffect } from "react";
import { fetchCantidadAlumnosInscritosByDistribucionEdadSemestre } from "@/src/app/services/alumnosServices";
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

export default function PostulantesDistribucionEdadChartSemestre({
  semestre,
}: {
  semestre: string;
}) {
  const [chartData, setChartData] = useState<ChartData<"bar"> | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data =
          await fetchCantidadAlumnosInscritosByDistribucionEdadSemestre(
            semestre
          );
        const labels = data.map(
          (item: { rango_edad: string }) => item.rango_edad
        );
        const dataValues = data.map((item: { total: number }) => item.total);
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
        console.log(error);
      }
    };
    fetchData();
  }, [semestre]);

  const barOptions = {
    ...commonOptions,
    indexAxis: "y" as const,
    scales: {
      x: {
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
