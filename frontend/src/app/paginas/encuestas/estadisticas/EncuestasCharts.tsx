/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  Radar,
  Pie,
  Bar,
  Doughnut,
  PolarArea,
  Scatter,
  Line,
  Bubble,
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
            Bubble,
          ];
          const ChartComponent = chartTypes[index % chartTypes.length];

          return (
            <div
              key={pregunta}
              className="bg-white p-6 rounded-lg shadow-md h-auto"
            >
              <h3 className="text-lg font-semibold mb-4 text-center">
                {pregunta}
              </h3>
              <div className="relative w-full  overflow-auto h-96">
                <ChartComponent
                  data={{
                    labels: Object.keys(opciones),
                    datasets: [
                      {
                        label: "Cantidad",
                        data: Object.values(opciones),
                        backgroundColor:
                          ChartComponent === Line
                            ? "rgba(75,192,192,0.4)"
                            : ChartComponent === Bar
                            ? "rgba(153, 102, 255, 0.6)"
                            : ChartComponent === Radar
                            ? "rgba(255, 99, 132, 0.2)"
                            : [
                                "#FF6384",
                                "#36A2EB",
                                "#FFCE56",
                                "#4BC0C0",
                                "#9966FF",
                                "#FF9F40",
                              ],
                        borderColor:
                          ChartComponent === Line
                            ? "rgba(75,192,192,1)"
                            : ChartComponent === Bar
                            ? "rgba(153, 102, 255, 1)"
                            : ChartComponent === Radar
                            ? "rgba(255, 99, 132, 1)"
                            : undefined,
                        borderWidth:
                          ChartComponent === Line || ChartComponent === Bar
                            ? 2
                            : ChartComponent === Radar
                            ? 2
                            : undefined,
                        pointBackgroundColor:
                          ChartComponent === Line || ChartComponent === Radar
                            ? [
                                "#FF6384",
                                "#36A2EB",
                                "#FFCE56",
                                "#4BC0C0",
                                "#9966FF",
                                "#FF9F40",
                              ]
                            : undefined,
                        pointBorderColor:
                          ChartComponent === Radar
                            ? "rgba(255, 99, 132, 1)"
                            : undefined,
                        pointBorderWidth:
                          ChartComponent === Radar ? 2 : undefined,
                      },
                    ],
                  }}
                  options={{
                    responsive: true,
                    maintainAspectRatio: false, // Evitar altura infinita
                    scales:
                      ChartComponent === Bar
                        ? {
                            x: {
                              beginAtZero: true,
                            },
                            y: {
                              beginAtZero: true,
                            },
                          }
                        : undefined,
                    plugins:
                      ChartComponent === Pie || ChartComponent === Doughnut
                        ? {
                            legend: {
                              position: "top",
                            },
                            tooltip: {
                              callbacks: {
                                label: function (context: any) {
                                  let label = context.label || "";
                                  if (label) {
                                    label += ": ";
                                  }
                                  label += context.raw;
                                  return label;
                                },
                              },
                            },
                          }
                        : undefined,
                    elements:
                      ChartComponent === Radar
                        ? {
                            line: {
                              tension: 0.4,
                            },
                          }
                        : undefined,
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
