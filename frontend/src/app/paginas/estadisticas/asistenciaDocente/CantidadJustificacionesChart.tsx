import { Pie } from "react-chartjs-2";
import { getCantidadJustificaciones } from "@/src/app/services/registroHorarioServices";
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
import { RegistroJustificacionesStats } from "@/src/app/types";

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

export const CantidadJustificacionesChart = () => {
  const [chartData, setChartData] = useState<ChartData<"pie"> | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data: RegistroJustificacionesStats =
          await getCantidadJustificaciones();

        const registrosConJustificacion = data.horarios_con_justificacion;
        const registrosSinJustificacion = data.horarios_sin_justificacion;
        console.log(data);
        setChartData({
          labels: ["Con justificación", "Sin justificación"],
          datasets: [
            {
              label: "Cantidad de Justificaciones",
              data: [registrosConJustificacion, registrosSinJustificacion],
              backgroundColor: [
                "#FF6384",
                "#36A2EB",
                "#FFCE56",
                "#4BC0C0",
                "#9966FF",
                "#FF9F40",
                "#FF6633",
                "#FF33FF",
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
