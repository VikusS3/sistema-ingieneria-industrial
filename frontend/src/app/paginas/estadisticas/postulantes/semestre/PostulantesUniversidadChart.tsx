import { ChartData } from "chart.js";
import { useState, useEffect } from "react";
import { fetchAlumnosUniversidadSemestre } from "@/src/app/services/alumnosServices";
import { BarChartSkeleton } from "@/src/app/components/skeletons/estadisticas/SkeletonsCharts";
import { Bar } from "react-chartjs-2";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend
);

import { commonOptions } from "@/src/app/constants/graficos";

export default function PostulantesUniversidadChartSemestre({
  semestre,
}: {
  semestre: string;
}) {
  const [chartData, setChartData] = useState<ChartData<"bar"> | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await fetchAlumnosUniversidadSemestre(semestre);
        const labels = data.map(
          (item: { universidad_bachiller: string }) =>
            item.universidad_bachiller
        );
        const postulantes = data.map(
          (item: { cantidad: number }) => item.cantidad
        );

        setChartData({
          labels,
          datasets: [
            {
              label: "Postulantes",
              data: postulantes,
              backgroundColor: "#FF6384",
              borderColor: "#FF6384",
              borderWidth: 1,
            },
          ],
        });
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, [semestre]);

  return (
    <div className="w-full h-96">
      {chartData ? (
        <Bar data={chartData} options={commonOptions} />
      ) : (
        <BarChartSkeleton />
      )}
    </div>
  );
}
