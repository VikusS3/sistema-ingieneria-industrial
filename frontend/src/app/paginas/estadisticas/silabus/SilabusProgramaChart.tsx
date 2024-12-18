import { Pie } from "react-chartjs-2";
import { useEffect, useState } from "react";
import { fetchSilabusPrograma } from "@/src/app/services/silabusServices";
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
import { PieChartSkeleton } from "@/src/app/components/skeletons/estadisticas/SkeletonsCharts";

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

export default function SilabusProgramaChart() {
  const [chartData, setChartData] = useState<ChartData<"pie"> | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await fetchSilabusPrograma();

        const labels = data.map((item: { programa: string }) => item.programa);
        const dataValues = data.map(
          (item: { cantidad: number }) => item.cantidad
        );

        setChartData({
          labels: labels,
          datasets: [
            {
              label: "Silabus por Programa",
              data: dataValues,
              borderColor: "#42A5F5",
              backgroundColor: [
                "#42A5F5",
                "#FFA726",
                "#66BB6A",
                "#EF5350",
                "#AB47BC",
                "#29B6F6",
                "#FF7043",
                "#8D6E63",
                "#26A69A",
                "#FFEE58",
                "#FF8A65",
                "#FFD54F",
                "#FF8A80",
                "#FF80AB",
                "#EA80FC",
                "#B388FF",
                "#8C9EFF",
                "#82B1FF",
                "#80D8FF",
                "#84FFFF",
                "#A7FFEB",
                "#B9F6CA",
                "#CCFF90",
                "#F4FF81",
                "#FFD180",
                "#FF9E80",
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

  const barOptions = {
    ...commonOptions,
    plugins: {
      legend: {
        position: "bottom" as const,
      },
    },
  };

  return (
    <div className="h-48">
      {chartData ? (
        <Pie data={chartData} options={barOptions} />
      ) : (
        <PieChartSkeleton />
      )}
    </div>
  );
}
