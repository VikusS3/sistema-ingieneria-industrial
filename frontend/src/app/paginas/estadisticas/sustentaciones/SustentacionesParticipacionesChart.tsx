import { Bar } from "react-chartjs-2";
import { useEffect, useState } from "react";
import { fetchParticipacionDocentes } from "@/src/app/services/sustentacionesServices";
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

export default function SustentacionesParticipacionesChart() {
  const [chartData, setChartData] = useState<ChartData<"bar"> | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await fetchParticipacionDocentes();
        const labels = data.map(
          (item: { docente_id: string }) => item.docente_id
        );
        const presidenteData = data.map(
          (item: { presidente: number }) => item.presidente
        );
        const examinador1Data = data.map(
          (item: { examinador_1: number }) => item.examinador_1
        );
        const examinador2Data = data.map(
          (item: { examinador_2: number }) => item.examinador_2
        );
        const asesorData = data.map((item: { asesor: number }) => item.asesor);

        setChartData({
          labels: labels,
          datasets: [
            {
              label: "Presidente",
              data: presidenteData,
              backgroundColor: "rgba(0, 123, 255, 0.8)", // Color más vivo para Presidente
              borderColor: "rgba(0, 123, 255, 1)", // Color más vivo para Presidente
            },
            {
              label: "Examinador 1",
              data: examinador1Data,
              backgroundColor: "rgba(255, 193, 7, 0.8)", // Color más vivo para Examinador 1
              borderColor: "rgba(255, 193, 7, 1)", // Color más vivo para Examinador 1
            },
            {
              label: "Examinador 2",
              data: examinador2Data,
              backgroundColor: "rgba(40, 167, 69, 0.8)", // Color más vivo para Examinador 2
              borderColor: "rgba(40, 167, 69, 1)", // Color más vivo para Examinador 2
            },
            {
              label: "Asesor",
              data: asesorData,
              backgroundColor: "rgba(220, 53, 69, 0.8)", // Color más vivo para Asesor
              borderColor: "rgba(220, 53, 69, 1)", // Color más vivo para Asesor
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
    responsive: true,
    plugins: {
      legend: {
        position: "top" as const,
      },
      tooltip: {
        mode: "index" as const,
        intersect: false,
      },
    },
    scales: {
      x: {
        stacked: true, // Habilitar apilamiento en el eje X
      },
      y: {
        stacked: true, // Habilitar apilamiento en el eje Y
      },
    },
  };
  return (
    <div className="h-full">
      {chartData ? (
        <Bar data={chartData} options={barOptions} />
      ) : (
        <BarChartSkeleton />
      )}
    </div>
  );
}
