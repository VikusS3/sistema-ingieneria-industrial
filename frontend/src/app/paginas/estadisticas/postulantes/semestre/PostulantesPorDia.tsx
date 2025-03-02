import { Line } from "react-chartjs-2";
import { useState, useEffect } from "react";
import { fetchCantidadAlumnosInscritosByDiaSemestre } from "@/src/app/services/alumnosServices";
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
  TimeScale, // ✅ Se agrega escala de tiempo
  plugins,
} from "chart.js";
import "chartjs-adapter-luxon"; // ✅ Se importa el adaptador de fechas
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
  TimeScale, // ✅ Se registra la escala de tiempo
  plugins
);

export default function PostulantesPorDia({ semestre }: { semestre: string }) {
  const [chartData, setChartData] = useState<ChartData<"line"> | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await fetchCantidadAlumnosInscritosByDiaSemestre(semestre);
        const labels = data.map((item: { fecha: string }) => item.fecha);
        const dataValues = data.map(
          (item: { cantidad: number }) => item.cantidad
        );
        setChartData({
          labels: labels,
          datasets: [
            {
              label: "Cantidad de Postulantes",
              data: dataValues,
              borderColor: "#42A5F5",
              backgroundColor: "rgba(66, 165, 245, 0.2)",
              pointBackgroundColor: "#42A5F5",
              pointBorderColor: "#42A5F5",
              pointHoverBackgroundColor: "#42A5F5",
              pointHoverBorderColor: "#42A5F5",
            },
          ],
        });
      } catch (error) {
        console.error(error);
      }
    };
    fetchData();
  }, [semestre]);

  const lineOptions = {
    ...commonOptions,
    scales: {
      x: {
        type: "time" as const, // ✅ Se indica que el eje X es de tipo tiempo
        time: {
          unit: "month" as const, // ✅ Agrupar por mes
          tooltipFormat: "dd LLL", // ✅ Formato en el tooltip ("10 Ene")
          displayFormats: {
            month: "MMM yyyy", // ✅ Formato en el eje ("Ene 2025")
            day: "dd MMM", // ✅ Formato si se muestran días individuales ("10 Ene")
          },
        },
        ticks: {
          autoSkip: true,
          maxTicksLimit: 6, // ✅ Limitar la cantidad de etiquetas en el eje X
        },
        title: {
          display: true,
          text: "Fecha",
        },
      },
      y: {
        title: {
          display: true,
          text: "Cantidad de Postulantes",
        },
      },
    },
    plugins: {
      legend: { display: true },
      tooltip: { enabled: true },
    },
  };

  return (
    <div className="w-full h-[400px]">
      {chartData ? (
        <Line data={chartData} options={lineOptions} />
      ) : (
        <LineChartSkeleton />
      )}
    </div>
  );
}
