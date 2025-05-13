import { Bar } from "react-chartjs-2";
import { useEffect, useState } from "react";
import { fetchCargaHorariaDocente } from "@/src/app/services/horarioServices";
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

export default function CargaHorarioDocenteChart() {
  const [chartData, setChartData] = useState<ChartData<"bar"> | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await fetchCargaHorariaDocente();

        const labels = data.map((item: { docente: string }) => item.docente);
        const dataValues = data.map(
          (item: { total_horas: number }) => item.total_horas
        );

        setChartData({
          labels: labels,
          datasets: [
            {
              label: "Carga Horaria Docente",
              data: dataValues,
              backgroundColor: [
                "rgba(66, 165, 245, 0.2)",
                "rgba(219, 68, 55, 0.2)",
                "rgba(244, 180, 0, 0.2)",
                "rgba(15, 157, 88, 0.2)",
                "rgba(171, 71, 188, 0.2)",
              ],
              borderColor: [
                "rgba(66, 165, 245, 1)",
                "rgba(219, 68, 55, 1)",
                "rgba(244, 180, 0, 1)",
                "rgba(15, 157, 88, 1)",
                "rgba(171, 71, 188, 1)",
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
    scales: {
      x: {
        title: {
          display: true,
          text: "Docentes",
        },
      },
      y: {
        title: {
          display: true,
          text: "Cantidad de Horas",
        },
      },
    },
  };

  return (
    <div className="w-full h-full">
      {chartData ? (
        <Bar data={chartData} options={barOptions} />
      ) : (
        <BarChartSkeleton />
      )}
    </div>
  );
}
