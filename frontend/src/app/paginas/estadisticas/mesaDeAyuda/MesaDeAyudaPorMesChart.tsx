"use client";
//Desabilitar ESLint para los valores any
/* eslint-disable @typescript-eslint/no-explicit-any */
import { Line } from "react-chartjs-2";
import { useEffect, useState } from "react";
import { fetchMesaDeAyudaPorMes } from "@/src/app/services/mesaAyudaServices";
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
  plugins
);

export default function MesaDeAyudaPorMesChart() {
  const [chartData, setChartData] = useState<ChartData<"line"> | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await fetchMesaDeAyudaPorMes();

        const monthNames = [
          "Enero",
          "Febrero",
          "Marzo",
          "Abril",
          "Mayo",
          "Junio",
          "Julio",
          "Agosto",
          "Septiembre",
          "Octubre",
          "Noviembre",
          "Diciembre",
        ];

        const labels = data.map((item: { mes: string }) => {
          const monthIndex = parseInt(item.mes, 10) - 1;
          return monthNames[monthIndex] || item.mes;
        });
        const dataValues = data.map((item: { total: number }) => item.total);

        setChartData({
          labels: labels,
          datasets: [
            {
              label: "Mesa de Ayuda por Mes",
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
      } catch (error: any) {
        console.error(error);
      }
    };

    fetchData();
  }, []);

  if (!chartData) {
    return <LineChartSkeleton />;
  }

  const lineOptions = {
    ...commonOptions,
    scales: {
      x: {
        title: {
          display: true,
          text: "Mes",
        },
      },
      y: {
        title: {
          display: true,
          text: "Cantidad de solicitudes",
        },
      },
    },
  };

  return (
    <div className="h-48">
      <Line data={chartData} options={lineOptions} />
    </div>
  );
}
