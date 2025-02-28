import { Pie } from "react-chartjs-2";
import { useState, useEffect } from "react";
import { fetchCantidadAlumnosInscritosBySexoSemestre } from "@/src/app/services/alumnosServices";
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

export default function PostulantesSexoChartSemestre({
  semestre,
}: {
  semestre: string;
}) {
  const [chartData, setChartData] = useState<ChartData | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await fetchCantidadAlumnosInscritosBySexoSemestre(
          semestre
        );
        const labels = data.map((item: { sexo: string }) => item.sexo);
        const dataValues = data.map(
          (item: { cantidad: number }) => item.cantidad
        );
        setChartData({
          labels: labels,
          datasets: [
            {
              label: "Cantidad de Postulantes",
              data: dataValues,
              backgroundColor: ["#36A2EB", "#FFCE56"],
              hoverBackgroundColor: ["#36A2EB", "#FFCE56"],
            },
          ],
        });
      } catch (error) {
        console.error(error);
      }
    };
    fetchData();
  }, [semestre]);

  const pieOptions = {
    ...commonOptions,
    plugins: {
      legend: {
        display: true,
        position: "top" as const,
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
