import { Pie } from "react-chartjs-2";
import { fetchDocentePorContratoChart } from "@/src/app/services/docenteService";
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
  Legend
);

export const DocentePorContratoChart = () => {
  const [chartData, setChartData] = useState<ChartData<"pie"> | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await fetchDocentePorContratoChart();

        const labels = data.map((item: { contrato: string }) => item.contrato);
        const dataValues = data.map((item: { total: number }) => item.total);

        setChartData({
          labels: labels,
          datasets: [
            {
              label: "Docentes por Contrato",
              data: dataValues,
              backgroundColor: [
                "#FF6384",
                "#36A2EB",
                "#FFCE56",
                "#4BC0C0",
                "#9966FF",
                "#FF9F40",
                "#FF6633",
                "#FF33FF",
                "#33FF33",
                "#33CCFF",
              ],

              borderWidth: 1,
            },
          ],
        });
      } catch (error) {
        console.error("Failed to fetch docente por contrato chart:", error);
      }
    };

    fetchData();
  }, []);

  const pieOptions = {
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
        <Pie data={chartData} options={pieOptions} />
      ) : (
        <PieChartSkeleton />
      )}
    </div>
  );
};
