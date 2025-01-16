/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  Radar,
  Pie,
  Bar,
  Doughnut,
  PolarArea,
  Scatter,
  Line,
} from "react-chartjs-2";
export default function EncuestasCharts({
  respuestasPorOpcion,
}: {
  respuestasPorOpcion: any;
}) {
  return (
    <div className="grid gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 ">
      {/* Gráficos de Barras Horizontales - Respuestas por Opción */}
      {Object.entries(respuestasPorOpcion || []).map(
        ([pregunta, opciones]: any, index) => {
          const chartTypes = [
            Pie,
            Bar,
            Doughnut,
            PolarArea,
            Line,
            Scatter,
            Radar,
          ];
          const ChartComponent = chartTypes[index % chartTypes.length];

          return (
            <div key={pregunta} className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-lg font-semibold mb-4 text-center">
                {pregunta}
              </h3>
              <div className="relative w-full h-64">
                <ChartComponent
                  data={{
                    labels: Object.keys(opciones),
                    datasets: [
                      {
                        label: "Cantidad",
                        data: Object.values(opciones),
                        backgroundColor: [
                          "#FF6384",
                          "#36A2EB",
                          "#FFCE56",
                          "#4BC0C0",
                          "#9966FF",
                          "#FF9F40",
                        ],
                      },
                    ],
                  }}
                  options={{
                    responsive: true,
                    maintainAspectRatio: false, // Evitar altura infinita
                  }}
                />
              </div>
            </div>
          );
        }
      )}
    </div>
  );
}
