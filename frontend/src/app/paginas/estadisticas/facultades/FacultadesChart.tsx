/* eslint-disable @typescript-eslint/no-explicit-any */
import { Doughnut } from "react-chartjs-2";
import { useQuery } from "@tanstack/react-query";
import { fetchFacultades } from "@/src/app/services/facultadesServices";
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
import { PieChartSkeleton } from "@/src/app/components/skeletons/estadisticas/SkeletonsCharts";
import { commonOptions } from "@/src/app/constants/graficos";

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

export default function FacultadesChart() {
  const { data, isLoading, error } = useQuery({
    queryKey: ["facultades"],
    queryFn: fetchFacultades,
  });

  if (isLoading) {
    return <PieChartSkeleton />;
  }

  if (error) {
    return <p>Error al cargar los datos</p>;
  }

  const limpiarNombreFacultad = (nombre: string) => {
    const nombreOriginal = nombre.toUpperCase();

    if (
      nombreOriginal.includes(
        "INGENIERIA GEOLOGICA, MINERA, METALURGICA Y GEOGRAFICA"
      )
    ) {
      return "ING. GEOLOGICA MINERA";
    }

    const nombreLimpio = nombreOriginal
      .replace(/^FACULTAD\s+(DE|EN)\s+(CIENCIAS\s+)?/i, "")
      .replace(/[()]/g, "")
      .replace(/INGENIERIA/g, "ING.");

    return nombreLimpio.trim();
  };

  const labels =
    data?.map((item) => limpiarNombreFacultad(item.unidad_posgrado)) || [];

  const porcentaje =
    data?.map(
      (item) => (item.postulantes_posgrado / item.vacantes_posgrado) * 100
    ) || [];

  const dataChart: ChartData<"doughnut"> = {
    labels,
    datasets: [
      {
        data: porcentaje,

        backgroundColor: [
          "#FF6384",
          "#36A2EB",
          "#FFCE56",
          "#4BC0C0",
          "#9966FF",
          "#FF9F40",
          "#C9CBCF",
          "#00A676",
          "#845EC2",
          "#FFC75F",
          "#F9F871",
          "#F24C00",
        ],
        hoverBackgroundColor: [
          "#FF6384",
          "#36A2EB",
          "#FFCE56",
          "#4BC0C0",
          "#9966FF",
          "#FF9F40",
          "#C9CBCF",
          "#00A676",
          "#845EC2",
          "#FFC75F",
          "#F9F871",
          "#F24C00",
        ],
      },
    ],
  };

  const chartOptions = {
    ...commonOptions,
    responsive: true,
    plugins: {
      legend: {
        position: "bottom" as const,
      },
      tooltip: {
        callbacks: {
          label: function (tooltipItem: any) {
            return `${tooltipItem.formattedValue}%`;
          },
        },
      },
    },
  };

  return (
    <div className="w-full h-[400px]">
      <Doughnut data={dataChart} options={chartOptions} />
    </div>
  );
}
