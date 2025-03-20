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
import { useState, useEffect } from "react";
import { fetchCantidadAlumnosInscritosByTasaVacantesSemestre } from "@/src/app/services/alumnosServices";

import { BarChartSkeleton } from "@/src/app/components/skeletons/estadisticas/SkeletonsCharts";
import { Chart } from "react-chartjs-2";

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

export default function PostulantesVacantesCumplimientoChartSemestre({
  semestre,
}: {
  semestre: string;
}) {
  const [chartData, setChartData] = useState<ChartData<"bar" | "line"> | null>(
    null
  );
  const getInitials = (programa: string) => {
    return programa
      .split(" ") // Dividimos en palabras
      .filter(
        (word) =>
          word.length > 2 && !["en", "de", "y"].includes(word.toLowerCase())
      ) // Filtramos preposiciones
      .map((word) => word[0]) // Tomamos la primera letra de cada palabra
      .join(""); // Unimos las iniciales
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await fetchCantidadAlumnosInscritosByTasaVacantesSemestre(
          semestre
        );
        const labels = data.map((item: { programa: string }) =>
          getInitials(item.programa)
        );
        const postulantes = data.map(
          (item: { total_postulantes: number }) => item.total_postulantes
        );
        const vacantes = data.map((d) => d.vacantes);
        const cumplimiento = data.map((d) =>
          parseFloat(d.porcentaje_cumplimiento)
        );
        setChartData({
          labels: labels,
          datasets: [
            {
              label: "Postulantes",
              data: postulantes,
              backgroundColor: ["rgba(54, 162, 235, 0.5)"],
              hoverBackgroundColor: ["rgba(54, 162, 235, 1)"],
              borderColor: ["rgba(54, 162, 235, 1)"],
              yAxisID: "y",
            },
            {
              label: "Vacantes",
              data: vacantes,
              backgroundColor: ["rgba(255, 99, 132, 0.5)"],
              borderColor: ["rgba(255, 99, 132, 1)"],
              borderWidth: 1,
              yAxisID: "y",
            },
            {
              label: "Cumplimiento (%)",
              data: cumplimiento,
              type: "line" as const,
              borderColor: ["rgba(75, 192, 192, 1)"],
              backgroundColor: ["rgba(75, 192, 192, 0.2)"],
              borderWidth: 2,
              yAxisID: "y1",
            },
          ],
        });
      } catch (error) {
        console.error(error);
      }
    };
    fetchData();
  }, [semestre]);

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
      {chartData ? (
        <Chart
          type="bar"
          data={chartData}
          options={options}
          className="w-full"
        />
      ) : (
        <BarChartSkeleton />
      )}
    </div>
  );
}
