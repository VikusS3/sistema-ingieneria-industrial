import { Pie } from "react-chartjs-2";
import { useEffect, useState } from "react";
import { fetchSustentacionesByGradoChart } from "@/src/app/services/sustentacionesServices";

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

const GradoSustentacionesChart = () => {
  const [chartData, setChartData] = useState<ChartData<"pie"> | null>(null); // Estado para guardar los datos del gráfico

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Realiza la llamada a la API para obtener las estadísticas
        const data = await fetchSustentacionesByGradoChart();

        // Extrae las etiquetas y valores de los datos de la respuesta
        const labels = data.map(
          (item: { grado_sustentar: string }) => item.grado_sustentar
        );
        const dataValues = data.map((item: { total: number }) => item.total);

        // Configura los datos para el gráfico
        setChartData({
          labels: labels,
          datasets: [
            {
              label: "Sustentaciones por Grado", // Etiqueta que aparece en la leyenda
              data: dataValues, // Valores de los datos
              backgroundColor: ["#36A2EB", "#FF6384"], // Colores para cada segmento
              hoverBackgroundColor: ["#36A2EB", "#FF6384"], // Colores al pasar el mouse
            },
          ],
        });
      } catch (error) {
        console.error("Error al cargar los datos del gráfico", error);
      }
    };

    fetchData(); // Llama a la función de datos al cargar el componente
  }, []);

  const pieOptions = {
    ...commonOptions,
    plugins: {
      ...commonOptions.plugins,
      legend: {
        display: true,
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

export default GradoSustentacionesChart;
