import { Pie } from "react-chartjs-2";
import { useEffect, useState } from "react";
import { fetchSustentacionesByMencion } from "@/src/app/services/sustentacionesServices";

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
  Filler
);

export const MencionSustentacionesChart = () => {
  const [chartData, setChartData] = useState<ChartData<"pie"> | null>(null); // Estado para guardar los datos del gráfico

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Realiza la llamada a la API para obtener las estadísticas
        const data = await fetchSustentacionesByMencion();

        // Extrae las etiquetas y valores de los datos de la respuesta
        const labels = data.map((item: { mencion: string }) => item.mencion);
        const dataValues = data.map((item: { total: number }) => item.total);

        // Configura los datos para el gráfico
        setChartData({
          labels: labels,
          datasets: [
            {
              label: "Sustentaciones por Mención", // Etiqueta que aparece en la leyenda
              data: dataValues, // Valores de los datos
              backgroundColor: ["#36A2EB", "#FF6384"], // Colores para cada segmento
              hoverBackgroundColor: ["#36A2EB", "#FF6384"], // Colores al pasar el mouse
            },
          ],
        });
      } catch (error: unknown) {
        console.error(error);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="h-48">
      {chartData ? (
        <Pie data={chartData} options={commonOptions} />
      ) : (
        <PieChartSkeleton />
      )}
    </div>
  );
};
