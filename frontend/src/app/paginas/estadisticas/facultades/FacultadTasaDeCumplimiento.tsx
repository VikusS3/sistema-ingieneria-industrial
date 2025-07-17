/* eslint-disable @typescript-eslint/no-explicit-any */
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
  ChartData,
} from "chart.js";
import { useQuery } from "@tanstack/react-query";
import { Chart } from "react-chartjs-2";
import { fetchTasaCumplimientoVacantes } from "@/src/app/services/facultadesServices";
import { BarChartSkeleton } from "@/src/app/components/skeletons/estadisticas/SkeletonsCharts";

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

export default function FacultadTasaDeCumplimiento() {
  const { data, isLoading, error } = useQuery({
    queryKey: ["facultades-cumplimiento"],
    queryFn: fetchTasaCumplimientoVacantes,
  });

  if (isLoading) return <BarChartSkeleton />;
  if (error) return <p>Error al cargar los datos</p>;

  const labels = data?.map((item: any) => item.unidad_posgrado);
  const postulantes = data?.map((item: any) => item.postulantes_posgrado);
  const vacantes = data?.map((item: any) => item.vacantes_posgrado);
  const cumplimiento = data?.map((item: any) =>
    parseFloat(String(item.porcentaje_cumplimiento).replace("%", ""))
  );

  const chartData: ChartData<"bar" | "line"> = {
    labels: labels || [],
    datasets: [
      {
        label: "Postulantes",
        data: postulantes || [],
        backgroundColor: "rgba(54, 162, 235, 0.5)",
        borderColor: "rgba(54, 162, 235, 1)",
        borderWidth: 1,
        yAxisID: "y",
      },
      {
        label: "Vacantes",
        data: vacantes || [],
        backgroundColor: "rgba(255, 99, 132, 0.5)",
        borderColor: "rgba(255, 99, 132, 1)",
        borderWidth: 1,
        yAxisID: "y",
      },
      {
        label: "Cumplimiento (%)",
        data: cumplimiento || [],
        type: "line",
        borderColor: "rgba(75, 192, 192, 1)",
        backgroundColor: "rgba(75, 192, 192, 0.2)",
        borderWidth: 2,
        yAxisID: "y1",
      },
    ],
  };

  const options = {
    responsive: true,
    scales: {
      y: {
        beginAtZero: true,
        title: { display: true, text: "Cantidad" },
      },
      y1: {
        beginAtZero: true,
        position: "right" as const,
        title: { display: true, text: "Cumplimiento (%)" },
        grid: { drawOnChartArea: false },
      },
    },
    plugins: {
      legend: { position: "top" as const },
    },
  };

  return (
    <div className="w-full h-[400px] flex justify-center">
      <Chart type="bar" data={chartData} options={options} className="w-full" />
    </div>
  );
}
