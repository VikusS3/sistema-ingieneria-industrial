import { Line } from "react-chartjs-2";
import { useEffect, useState } from "react";
import { fetchSilabusSemestre } from "@/src/app/services/silabusServices";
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
  plugins
);

export default function SilabusSemestreChart() {
  const [chartData, setChartData] = useState<ChartData<"line"> | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await fetchSilabusSemestre();

        const labels = data.map((item: { semestre: string }) => item.semestre);
        const dataValues = data.map(
          (item: { cantidad: number }) => item.cantidad
        );

        setChartData({
          labels: labels,
          datasets: [
            {
              label: "Silabus por Semestre",
              data: dataValues,
              borderColor: "#42A5F5",
              backgroundColor: "rgba(66, 165, 245, 0.2)",
              pointBackgroundColor: "#42A5F5",
              pointBorderColor: "#42A5F5",
              pointHoverBackgroundColor: "#42A5F5",
              pointHoverBorderColor: "#42A5F5",
              fill: true,
            },
          ],
        });
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, []);

  const lineaOptions = {
    ...commonOptions,
    scales: {
      x: {
        title: {
          display: true,
          text: "Semestre",
        },
      },
      y: {
        title: {
          display: true,
          text: "Cantidad",
        },
      },
    },
  };

  return (
    <div className="h-48">
      {chartData ? (
        <Line data={chartData} options={lineaOptions} />
      ) : (
        <LineChartSkeleton />
      )}
    </div>
  );
}
